/* License to Map: UI. Reads CMT.industries, runs CMTStats.analyze, draws everything. */
(function () {
  'use strict';
  const S = window.CMTStats;
  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, html) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (html !== undefined) e.innerHTML = html; return e; };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const NS = 'http://www.w3.org/2000/svg';
  const svgEl = (tag, attrs = {}) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); return e; };

  // Group identity: color + marker shape + name (never color alone).
  // First six hues validated for all-pairs normal-vision separation; shapes carry identity for colour-blind readers.
  const COLORS = ['#257de0', '#f47230', '#00b894', '#8a3ffc', '#d12771', '#7d5800', '#4d4d4d', '#0f8a8a'];
  const SHAPES = ['circle', 'square', 'triangle', 'diamond', 'tri-down', 'cross', 'star', 'hex'];
  function shapePath(shape, r) {
    const p = [];
    const poly = pts => 'M' + pts.map(q => q[0].toFixed(2) + ',' + q[1].toFixed(2)).join('L') + 'Z';
    switch (shape) {
      case 'square': return poly([[-r * .88, -r * .88], [r * .88, -r * .88], [r * .88, r * .88], [-r * .88, r * .88]]);
      case 'triangle': return poly([[0, -r * 1.15], [r * 1.05, r * .8], [-r * 1.05, r * .8]]);
      case 'tri-down': return poly([[0, r * 1.15], [r * 1.05, -r * .8], [-r * 1.05, -r * .8]]);
      case 'diamond': return poly([[0, -r * 1.2], [r * 1.05, 0], [0, r * 1.2], [-r * 1.05, 0]]);
      case 'cross': { const a = r * .38, b = r * 1.05; return poly([[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]]); }
      case 'star': { for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * .5 : r * 1.2, t = -Math.PI / 2 + i * Math.PI / 5; p.push([rr * Math.cos(t), rr * Math.sin(t)]); } return poly(p); }
      case 'hex': { for (let i = 0; i < 6; i++) { const t = i * Math.PI / 3; p.push([r * Math.cos(t), r * Math.sin(t)]); } return poly(p); }
      default: return `M${-r},0a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;
    }
  }
  const swatch = g => `<svg width="16" height="16" viewBox="-8 -8 16 16" aria-hidden="true"><path d="${shapePath(SHAPES[g % 8], 5.5)}" fill="${COLORS[g % 8]}" stroke="#fff" stroke-width="1"/></svg>`;

  // ---------- formatting ----------
  function fmt(v, f) {
    if (v === null || v === undefined || v === '' || !isFinite(+v)) return '–';
    v = +v;
    switch (f) {
      case 'money2': return '$' + v.toFixed(2);
      case 'money0': return '$' + Math.round(v).toLocaleString('en-US');
      case 'moneyB': return '$' + (v >= 100 ? Math.round(v) : v.toFixed(1)) + 'B';
      case 'moneyM': return '$' + Math.round(v).toLocaleString('en-US') + 'M';
      case 'moneyK': return '$' + Math.round(v).toLocaleString('en-US') + 'K';
      case 'int': return Math.round(v).toLocaleString('en-US');
      case 'pct': return (Math.round(v * 10) / 10) + '%';
      case 'dec1': return v.toFixed(1);
      case 'dec2': return v.toFixed(2);
      case 'yn': return v ? 'Yes' : 'No';
      default: return Math.abs(v) >= 1000 ? Math.round(v).toLocaleString('en-US') : (Math.round(v * 100) / 100).toString();
    }
  }
  const signed = (v, d = 2) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(d);

  // ---------- persistence (this browser only) ----------
  const STORE_KEY = 'cmt.v2';
  function loadStore() {
    try { const s = JSON.parse(localStorage.getItem(STORE_KEY)); if (s && typeof s === 'object') return Object.assign({ custom: [], additions: {}, offRows: {}, offAttrs: {} }, s); } catch (e) { /* ignore */ }
    return { custom: [], additions: {}, offRows: {}, offAttrs: {} };
  }
  let store = loadStore();
  const saveStore = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* storage full or blocked */ } };

  // ---------- state ----------
  const state = { id: null, k: 'auto', axisMode: 'pca', xAttr: null, yAttr: null, arrows: false };
  let current = null; // {ind, rows, attrs, res}

  const allIndustries = () => CMT.industries.concat(store.custom);
  const findIndustry = id => allIndustries().find(i => i.id === id);

  function populateIndustrySelect() {
    const sel = $('#industry'); sel.innerHTML = '';
    const g1 = el('optgroup', { label: 'Preloaded industries (sourced data)' });
    CMT.industries.forEach(i => g1.appendChild(el('option', { value: i.id }, esc(i.name) + ' · ' + i.competitors.length)));
    sel.appendChild(g1);
    if (store.custom.length) {
      const g2 = el('optgroup', { label: 'Your industries (this browser)' });
      store.custom.forEach(i => g2.appendChild(el('option', { value: i.id }, esc(i.name) + ' · ' + i.competitors.length)));
      sel.appendChild(g2);
    }
    sel.value = state.id;
  }

  function buildRows(ind) {
    const adds = (store.additions[ind.id] || []).map(c => Object.assign({ user: true }, c));
    const comps = ind.competitors.concat(adds);
    const off = new Set(store.offRows[ind.id] || []);
    const offA = new Set(store.offAttrs[ind.id] || []);
    const attrsAll = ind.attributes;
    const rowsAll = comps.map(c => ({ name: c.name, values: c.v, c, on: !off.has(c.name) }));
    return { rowsAll, attrsAll, rows: rowsAll.filter(r => r.on), attrs: attrsAll.filter(a => !offA.has(a.key)), offA, off };
  }
  const isDefaultConfig = (ind, b) => !(store.additions[ind.id] || []).length && b.off.size === 0 && b.offA.size === 0 && !ind.custom;

  // ---------- main run ----------
  function run() {
    const ind = findIndustry(state.id) || CMT.industries[0];
    state.id = ind.id;
    if (location.hash.slice(1) !== ind.id) history.replaceState(null, '', '#' + ind.id);
    const b = buildRows(ind);
    $('#errorBox').classList.add('hidden');
    renderIntro(ind, b);
    let res = null;
    try {
      res = S.analyze(b.rows, b.attrs, { k: state.k });
    } catch (e) {
      current = { ind, b, res: null };
      showError(e.message);
      renderTable(ind, b, null);
      return;
    }
    current = { ind, b, res, curated: isDefaultConfig(ind, b) && state.k === 'auto' ? ind.groupNames : null };
    // k options
    const ks = $('#kSelect'); const prev = state.k; ks.innerHTML = '<option value="auto">Auto (best silhouette: k = ' + res.bestK + ')</option>';
    for (let k = 2; k <= res.kMax; k++) ks.appendChild(el('option', { value: k }, String(k) + ' groups'));
    ks.value = String(prev); if (ks.value !== String(prev)) { ks.value = 'auto'; state.k = 'auto'; }
    // attribute axis selects
    ['#xAttr', '#yAttr'].forEach((s, i) => {
      const sel = $(s); const keep = i ? state.yAttr : state.xAttr; sel.innerHTML = '';
      b.attrs.forEach(a => sel.appendChild(el('option', { value: a.key }, esc(a.label))));
      sel.value = keep && b.attrs.some(a => a.key === keep) ? keep : (b.attrs[i] || b.attrs[0]).key;
      if (i) state.yAttr = sel.value; else state.xAttr = sel.value;
    });
    renderTiles(ind, b, res);
    renderMap(ind, b, res);
    renderAxes(ind, b, res);
    renderGroups(ind, b, res);
    renderInsights(ind, b, res);
    renderHeatmap(ind, b, res);
    renderSilChart(res);
    renderElbow(res);
    renderScree(res);
    renderRobust(ind, b, res);
    renderTable(ind, b, res);
    renderMethod(ind, b, res);
    document.body.dataset.ready = '1';
  }
  function showError(msg) { const e = $('#errorBox'); e.textContent = msg + ' Re-tick some rows or columns in the table below, or add competitors.'; e.classList.remove('hidden'); }

  // ---------- intro & tiles ----------
  function renderIntro(ind, b) {
    $('#indTitle').innerHTML = esc(ind.name) + (ind.custom ? ' <span class="badge user">your industry</span> <button class="btn ghost small" id="delInd">Delete</button>' : '');
    $('#indBlurb').innerHTML = (ind.blurb ? esc(ind.blurb) : '') + (ind.collected ? ` <span style="color:#6b7280">Data: ${esc(ind.collected)}.</span>` : '');
  }
  function renderTiles(ind, b, res) {
    const ev = res.pca.explained;
    const part = b.rows.length !== b.rowsAll.length || b.attrs.length !== b.attrsAll.length;
    const chips = [
      `<b>${b.rows.length}</b> ${esc(ind.entity || 'competitors')}${part ? ' (of ' + b.rowsAll.length + ')' : ''}`,
      `<b>${b.attrs.length}</b> attributes${part && b.attrs.length !== b.attrsAll.length ? ' (of ' + b.attrsAll.length + ')' : ''}`,
      `<b>${res.k}</b> groups ${state.k === 'auto' ? 'found by the data' : 'set by you'}`,
      `map shows <b>${Math.round((ev[0] + (ev[1] || 0)) * 100)}%</b> of the variation`,
      `<b>${res.silhouette.mean >= 0.5 ? 'clear' : res.silhouette.mean >= 0.25 ? 'real but overlapping' : 'weak'}</b> groups (silhouette ${res.silhouette.mean.toFixed(2)})`
    ];
    $('#statTiles').innerHTML = chips.map(c => `<span class="chip">${c}</span>`).join('');
  }

  // ---------- axis interpretation ----------
  function axisSummary(res, attrs, pcIdx) {
    const corr = res.pca.corr[pcIdx] || [];
    const items = attrs.map((a, j) => ({ a, r: corr[j] })).sort((x, y) => Math.abs(y.r) - Math.abs(x.r));
    const strong = items.filter(i => Math.abs(i.r) >= 0.45);
    const pos = strong.filter(i => i.r > 0).slice(0, 3), neg = strong.filter(i => i.r < 0).slice(0, 3);
    const nm = i => (i.a.short || i.a.label);
    return {
      items, pos, neg,
      high: pos.length ? 'more ' + pos.map(nm).join(', ') : '',
      low: neg.length ? 'more ' + neg.map(nm).join(', ') : ''
    };
  }

  function renderAxes(ind, b, res) {
    const def = isDefaultConfig(ind, b) && ind.reading;
    const side = [], detail = [];
    [0, 1].forEach(pc => {
      const sm = axisSummary(res, b.attrs, pc);
      const pct = Math.round((res.pca.explained[pc] || 0) * 100);
      const reading = def && ind.reading['pc' + (pc + 1)];
      side.push(`<div class="axis-item"><div class="ax">${pc ? 'Up–down' : 'Left–right'} <span class="pct">· PC${pc + 1}, ${pct}% of variation</span></div>` +
        (reading ? `<p class="reading">${esc(reading)}</p>` : '') +
        `<p class="ends">${pc ? 'Top' : 'Right'}: ${sm.high ? esc(sm.high) : 'nothing loads strongly'}. ${pc ? 'Bottom' : 'Left'}: ${sm.low ? esc(sm.low) : 'nothing loads strongly'}.</p></div>`);
      detail.push(`<h3 class="${pc ? 'mt' : ''}">PC${pc + 1} · ${pct}% of variation</h3>` + loadingBars(sm.items));
    });
    if (def) side.push('<p class="note">The plain-English readings are the analyst\'s interpretation of the preloaded data. They hide when you change the rows or columns, because the axes can change; the computed descriptions stay.</p>');
    $('#axesSide').innerHTML = side.join('');
    $('#axesExplain').innerHTML = detail.join('');
  }
  function loadingBars(items) {
    const W = 320, rowH = 20, lw = 128, mid = lw + (W - lw) / 2, half = (W - lw) / 2 - 30;
    const H = items.length * rowH + 4;
    let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Loadings">`;
    s += `<line x1="${mid}" x2="${mid}" y1="0" y2="${H}" stroke="#c2c2c2"/>`;
    items.forEach((it, i) => {
      const y = i * rowH + 3, w = Math.abs(it.r) * half, x = it.r >= 0 ? mid : mid - w;
      const col = it.r >= 0 ? '#2370cd' : '#dc3c3d';
      const op = Math.abs(it.r) >= 0.45 ? 1 : 0.35;
      s += `<text x="${lw - 6}" y="${y + 12}" text-anchor="end" font-size="11.5" fill="#191919">${esc(trunc(it.a.short || it.a.label, 20))}</text>`;
      s += `<rect x="${x}" y="${y + 3}" width="${Math.max(1, w)}" height="12" rx="3" fill="${col}" opacity="${op}"/>`;
      s += `<text x="${it.r >= 0 ? mid + w + 4 : mid - w - 4}" y="${y + 13}" font-size="10.5" fill="#5c5c5c" text-anchor="${it.r >= 0 ? 'start' : 'end'}">${signed(it.r)}</text>`;
    });
    return s + '</svg>';
  }
  const trunc = (s, n) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  // ---------- map ----------
  function niceTicks(min, max, count = 6) {
    const span = max - min || 1, step0 = span / count, mag = Math.pow(10, Math.floor(Math.log10(step0)));
    const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(s => span / s <= count) || mag * 10;
    const t = []; for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) t.push(+v.toFixed(10));
    return t;
  }
  function hull(pts) {
    if (pts.length < 3) return pts.slice();
    const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lo = [], up = [];
    for (const q of p) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
    for (const q of p.slice().reverse()) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
    return lo.slice(0, -1).concat(up.slice(0, -1));
  }

  function renderMap(ind, b, res) {
    const svg = $('#map'); svg.innerHTML = '';
    const W = Math.max(520, $('#mapWrap').clientWidth || 800);
    const H = Math.round(Math.min(680, Math.max(440, W * 0.68)));
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.setAttribute('width', W); svg.setAttribute('height', H);
    const M = { t: 18, r: 22, b: 64, l: 84 };
    const pw = W - M.l - M.r, ph = H - M.t - M.b;
    const pcaMode = state.axisMode === 'pca';
    let xs, ys, xLabel, yLabel, xEnds = ['', ''], yEnds = ['', ''], xa, ya;
    if (pcaMode) {
      xs = res.pca.scores.map(s => s[0]); ys = res.pca.scores.map(s => s[1] ?? 0);
      const ev = res.pca.explained;
      xLabel = `PC1 · ${Math.round(ev[0] * 100)}% of variation`; yLabel = `PC2 · ${Math.round((ev[1] || 0) * 100)}% of variation`;
      const a0 = axisSummary(res, b.attrs, 0), a1 = axisSummary(res, b.attrs, 1);
      xEnds = [a0.low ? '← ' + a0.low : '', a0.high ? a0.high + ' →' : ''];
      yEnds = [a1.low ? '↓ ' + a1.low : '', a1.high ? '↑ ' + a1.high : ''];
    } else {
      const ji = b.attrs.findIndex(a => a.key === state.xAttr), jj = b.attrs.findIndex(a => a.key === state.yAttr);
      xa = b.attrs[ji]; ya = b.attrs[jj];
      const jit = (a, i) => (a.scale === 'ordinal' || a.fmt === 'int' && new Set(res.prep.transformed.map(t => t[b.attrs.indexOf(a)])).size <= 6) ? ((i * 0.6180339) % 1 - 0.5) * 0.36 : 0;
      xs = res.prep.transformed.map((t, i) => t[ji] + jit(xa, i)); ys = res.prep.transformed.map((t, i) => t[jj] + jit(ya, i + 3));
      const jl = a => (a.scale === 'ordinal' ? ' (coded; markers spread slightly so ties stay visible)' : '');
      xLabel = xa.label + (xa.log ? ' (log scale)' : '') + jl(xa); yLabel = ya.label + (ya.log ? ' (log scale)' : '') + jl(ya);
    }
    const pad = (a) => { const mn = Math.min(...a), mx = Math.max(...a), sp = (mx - mn) || 1; return [mn - sp * 0.08, mx + sp * 0.08]; };
    let [x0, x1] = pad(xs), [y0, y1] = pad(ys);
    if (pcaMode) { // equal scale on both axes so distances are honest
      const sx = pw / (x1 - x0), sy = ph / (y1 - y0), s = Math.min(sx, sy);
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      x0 = cx - pw / s / 2; x1 = cx + pw / s / 2; y0 = cy - ph / s / 2; y1 = cy + ph / s / 2;
    }
    const X = v => M.l + (v - x0) / (x1 - x0) * pw, Y = v => M.t + ph - (v - y0) / (y1 - y0) * ph;
    // grid
    const gGrid = svgEl('g');
    // ticks: PCA units, or real attribute units (log attributes get 1-2-5 ticks, coded scales get whole numbers)
    const attrTicks = (a, lo, hi, count) => {
      if (!a) return niceTicks(lo, hi, count).map(v => ({ pos: v, label: (+v.toFixed(2)).toString() }));
      const j = b.attrs.indexOf(a), off = res.prep.offsets[j] || 0;
      if (a.log) {
        const rawLo = Math.pow(10, lo) - off, rawHi = Math.pow(10, hi) - off, out = [];
        for (let e = -4; e <= 9; e++) for (const m of [1, 2, 5]) { const v = m * Math.pow(10, e); if (v >= Math.max(rawLo, 1e-9) && v <= rawHi) out.push(v); }
        if (off && rawLo <= 0 && rawHi >= 0) out.unshift(0);
        const thin = out.length > count * 1.6 ? out.filter(v => /^[15]/.test(v.toExponential())) : out;
        return thin.map(v => ({ pos: Math.log10(v + off), label: fmt(v, a.fmt) }));
      }
      if (a.scale === 'ordinal' || (a.fmt === 'int' && hi - lo <= 12)) {
        const out = []; for (let v = Math.ceil(lo) + 0; v <= Math.floor(hi); v++) out.push({ pos: v, label: fmt(v + 0, a.fmt) }); return out;
      }
      return niceTicks(lo, hi, count).map(v => ({ pos: v, label: fmt(v, a.fmt) }));
    };
    const xt = attrTicks(xa, x0, x1, Math.max(4, Math.round(pw / 110))), yt = attrTicks(ya, y0, y1, Math.max(4, Math.round(ph / 80)));
    xt.forEach(({ pos: v, label }) => { gGrid.appendChild(svgEl('line', { x1: X(v), x2: X(v), y1: M.t, y2: M.t + ph, stroke: Math.abs(v) < 1e-9 && pcaMode ? '#c2c2c2' : '#ececec', 'stroke-width': 1 })); const t = svgEl('text', { x: X(v), y: M.t + ph + 16, 'text-anchor': 'middle', 'font-size': 11, fill: '#5c5c5c' }); t.textContent = label; gGrid.appendChild(t); });
    yt.forEach(({ pos: v, label }) => { gGrid.appendChild(svgEl('line', { x1: M.l, x2: M.l + pw, y1: Y(v), y2: Y(v), stroke: Math.abs(v) < 1e-9 && pcaMode ? '#c2c2c2' : '#ececec', 'stroke-width': 1 })); const t = svgEl('text', { x: M.l - 8, y: Y(v) + 4, 'text-anchor': 'end', 'font-size': 11, fill: '#5c5c5c' }); t.textContent = label; gGrid.appendChild(t); });
    gGrid.appendChild(svgEl('rect', { x: M.l, y: M.t, width: pw, height: ph, fill: 'none', stroke: '#c2c2c2' }));
    svg.appendChild(gGrid);
    // axis titles and ends
    const addText = (x, y, str, o = {}) => { const t = svgEl('text', Object.assign({ x, y, 'font-size': 12, fill: '#5c5c5c' }, o)); t.textContent = str; svg.appendChild(t); return t; };
    addText(M.l + pw / 2, H - 12, xLabel, { 'text-anchor': 'middle', 'font-weight': 600, fill: '#191919' });
    addText(16, M.t + ph / 2, yLabel, { 'text-anchor': 'middle', 'font-weight': 600, fill: '#191919', transform: `rotate(-90 16 ${M.t + ph / 2})` });
    if (pcaMode) {
      addText(M.l, H - 32, trunc(xEnds[0], Math.round(pw / 14)), { 'text-anchor': 'start', 'font-size': 11.5 });
      addText(M.l + pw, H - 32, trunc(xEnds[1], Math.round(pw / 14)), { 'text-anchor': 'end', 'font-size': 11.5 });
      const yl = Math.round(ph / 2 / 6.5) - 6;
      addText(34, M.t, trunc(yEnds[1].replace('↑ ', '') + ' →', yl), { 'text-anchor': 'end', 'font-size': 11.5, transform: `rotate(-90 34 ${M.t})` });
      addText(34, M.t + ph, trunc('← ' + yEnds[0].replace('↓ ', ''), yl), { 'text-anchor': 'start', 'font-size': 11.5, transform: `rotate(-90 34 ${M.t + ph})` });
    }
    // group regions: soft blobs that follow each group's minimum spanning tree
    const pts = xs.map((x, i) => [X(x), Y(ys[i])]);
    const gH = svgEl('g');
    for (let g = 0; g < res.k; g++) {
      const idx = res.labels.map((l, i) => (l === g ? i : -1)).filter(i => i >= 0);
      const blob = svgEl('g', { opacity: 0.16 });
      const col = COLORS[g % 8];
      idx.forEach(i => blob.appendChild(svgEl('circle', { cx: pts[i][0], cy: pts[i][1], r: 20, fill: col })));
      // Prim's MST on screen coordinates
      const inTree = new Set([idx[0]]);
      while (inTree.size < idx.length) {
        let best = null;
        for (const a of inTree) for (const c of idx) if (!inTree.has(c)) {
          const d = (pts[a][0] - pts[c][0]) ** 2 + (pts[a][1] - pts[c][1]) ** 2;
          if (!best || d < best.d) best = { a, c, d };
        }
        inTree.add(best.c);
        blob.appendChild(svgEl('line', { x1: pts[best.a][0], y1: pts[best.a][1], x2: pts[best.c][0], y2: pts[best.c][1], stroke: col, 'stroke-width': 26, 'stroke-linecap': 'round' }));
      }
      gH.appendChild(blob);
    }
    svg.appendChild(gH);
    // biplot arrows
    if (pcaMode && state.arrows) {
      const g = svgEl('g');
      const c = res.pca.corr;
      const R = 0.85 * Math.min(Math.abs(x1), Math.abs(x0), Math.abs(y1), Math.abs(y0));
      b.attrs.forEach((a, j) => {
        const vx = c[0][j] * R, vy = (c[1] ? c[1][j] : 0) * R;
        g.appendChild(svgEl('line', { x1: X(0), y1: Y(0), x2: X(vx), y2: Y(vy), stroke: '#8a8a8a', 'stroke-width': 1.5, 'marker-end': 'url(#arrowhead)' }));
        const t = svgEl('text', { x: X(vx * 1.08), y: Y(vy * 1.08) + 4, 'font-size': 11, fill: '#5c5c5c', 'text-anchor': vx >= 0 ? 'start' : 'end', 'font-style': 'italic' }); t.textContent = a.short || a.label; g.appendChild(t);
      });
      const defs = svgEl('defs'); const mk = svgEl('marker', { id: 'arrowhead', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' });
      mk.appendChild(svgEl('path', { d: 'M0,0L10,5L0,10z', fill: '#8a8a8a' })); defs.appendChild(mk); svg.appendChild(defs);
      svg.appendChild(g);
    }
    // points
    const gP = svgEl('g');
    const r = 7.5;
    pts.forEach((p, i) => {
      const g = res.labels[i];
      const node = svgEl('path', { d: shapePath(SHAPES[g % 8], r), transform: `translate(${p[0].toFixed(1)},${p[1].toFixed(1)})`, fill: COLORS[g % 8], stroke: '#fff', 'stroke-width': 2 });
      gP.appendChild(node);
    });
    svg.appendChild(gP);
    // labels with greedy collision avoidance
    const placed = pts.map(p => ({ x0: p[0] - r - 2, x1: p[0] + r + 2, y0: p[1] - r - 2, y1: p[1] + r + 2 }));
    const gL = svgEl('g');
    const charW = 7.0, fs = 12.5;
    const order = pts.map((p, i) => i).sort((a, c) => pts[a][0] - pts[c][0]);
    order.forEach(i => {
      const p = pts[i], name = b.rows[i].name, w = name.length * charW, h = 13;
      const cands = [[r + 4, 4, 'start'], [-(r + 4), 4, 'end'], [0, -(r + 6), 'middle'], [0, r + 15, 'middle'], [r + 3, -(r + 2), 'start'], [r + 3, r + 12, 'start'], [-(r + 3), -(r + 2), 'end'], [-(r + 3), r + 12, 'end']];
      let best = null;
      for (const [dx, dy, anchor] of cands) {
        const bx0 = anchor === 'start' ? p[0] + dx : anchor === 'end' ? p[0] + dx - w : p[0] - w / 2;
        const box = { x0: bx0, x1: bx0 + w, y0: p[1] + dy - h + 3, y1: p[1] + dy + 3 };
        if (box.x0 < M.l || box.x1 > M.l + pw || box.y0 < M.t || box.y1 > M.t + ph) continue;
        const hits = placed.filter(q => !(box.x1 < q.x0 || box.x0 > q.x1 || box.y1 < q.y0 || box.y0 > q.y1)).length;
        if (!best || hits < best.hits) best = { dx, dy, anchor, box, hits };
        if (hits === 0) break;
      }
      if (!best) best = { dx: r + 4, dy: 4, anchor: 'start', box: { x0: p[0], x1: p[0] + w, y0: p[1] - 10, y1: p[1] + 3 }, hits: 9 };
      placed.push(best.box);
      const t = svgEl('text', { x: (p[0] + best.dx).toFixed(1), y: (p[1] + best.dy).toFixed(1), 'text-anchor': best.anchor, 'font-size': fs, 'font-weight': 500, fill: '#111827', 'paint-order': 'stroke', stroke: '#fff', 'stroke-width': 3.5, 'stroke-linejoin': 'round' });
      if (best.hits > 0) t.setAttribute('font-size', 11);
      t.textContent = name + (b.rows[i].c.user ? ' *' : '');
      gL.appendChild(t);
    });
    svg.appendChild(gL);
    // hover targets
    const tip = $('#tooltip');
    const gT = svgEl('g');
    pts.forEach((p, i) => {
      const c = svgEl('circle', { cx: p[0], cy: p[1], r: 13, fill: 'transparent', style: 'cursor:pointer' });
      c.addEventListener('mouseenter', () => showTip(i, p));
      c.addEventListener('mouseleave', () => tip.classList.add('hidden'));
      c.addEventListener('focus', () => showTip(i, p));
      gT.appendChild(c);
    });
    svg.appendChild(gT);
    function showTip(i, p) {
      const row = b.rows[i], g = res.labels[i], nn = res.nearest[i];
      let h = `<div style="display:flex;gap:6px;align-items:center">${swatch(g)}<b>${esc(row.name)}</b></div><div style="color:#5c5c5c">Group ${g + 1} · silhouette ${res.silhouette.values[i].toFixed(2)}</div><table>`;
      b.attrs.forEach((a, j) => { const v = res.prep.raw[i][j]; h += `<tr><td>${esc(a.short || a.label)}</td><td>${v === null ? '<i>imputed</i>' : fmt(v, a.fmt)}</td></tr>`; });
      h += `</table><div style="margin-top:4px;color:#5c5c5c">Most similar overall: ${esc(b.rows[nn.index].name)}</div>`;
      if (pcaMode && res.mapFidelity[i] < 0.4) h += `<div class="flag" style="display:inline-block;margin:4px 0 0">only ${Math.round(res.mapFidelity[i] * 100)}% of its profile shows on this map</div>`;
      tip.innerHTML = h; tip.classList.remove('hidden');
      const wrapW = $('#mapWrap').clientWidth, scale = wrapW / W;
      let left = p[0] * scale + 14, top = p[1] * scale + 10;
      if (left + 300 > wrapW) left = p[0] * scale - 300 - 14;
      tip.style.left = Math.max(0, left) + 'px'; tip.style.top = Math.max(0, top) + 'px';
    }
    const lowFid = res.mapFidelity.map((f, i) => [f, i]).filter(([f]) => f < 0.4).map(([, i]) => b.rows[i].name);
    $('#mapNote').innerHTML = pcaMode
      ? `Each marker is a ${esc((ind.entity || 'competitor').replace(/s$/, ''))}; colour, shape and shaded region show its group. Groups were found on all ${b.attrs.length} attributes, so a region can look stretched on this 2-D view. Hover for values.${lowFid.length ? ' Less than 40% of these profiles shows on the two axes, so read their position with care: ' + lowFid.map(esc).join(', ') + '.' : ''}`
      : 'This is the hand-drawn way: two raw attributes as axes, with the same data-derived groups. Where groups overlap here, these two axes alone would have hidden them. Switch back to "Axes from PCA" to see the data-chosen map.';
  }

  // ---------- groups ----------
  // Traits: where this group differs most from the REST of the industry (in SD units).
  function groupTraits(res, attrs, g, n = 3) {
    const k = res.k, prof = res.profiles;
    const nG = prof[g].members.length, nAll = res.labels.length;
    return attrs.map((a, j) => {
      const zg = prof[g].zMeans[j];
      const restMean = nAll > nG ? (0 - zg * nG) / (nAll - nG) : 0; // overall mean of z is 0
      return { a, z: zg, d: zg - restMean };
    }).filter(t => Math.abs(t.d) >= 0.6).sort((x, y) => Math.abs(y.d) - Math.abs(x.d)).slice(0, n);
  }
  function traitWord(t) { return (t.d > 0 ? (t.a.hi || 'high ' + (t.a.short || t.a.label)) : (t.a.lo || 'low ' + (t.a.short || t.a.label))); }
  function curatedName(res, g) {
    const c = current && current.curated;
    if (!c) return null;
    const names = res.profiles[g].members.map(i => current.b.rows[i].name).sort().join('|');
    const hit = c.find(x => x.members.slice().sort().join('|') === names);
    return hit ? hit.name : null;
  }
  function groupName(res, attrs, g) {
    const cur = curatedName(res, g);
    if (cur) return cur;
    const tr = groupTraits(res, attrs, g, 2);
    if (!tr.length) return 'Middle of the pack';
    const s = tr.map(traitWord).join(', ');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function renderGroups(ind, b, res) {
    const side = [], detail = [];
    const order = [...Array(res.k).keys()];
    order.forEach(g => {
      const pr = res.profiles[g];
      const tr = groupTraits(res, b.attrs, g, 3);
      const stab = res.groupStability[g];
      const name = groupName(res, b.attrs, g);
      const why = tr.length ? tr.map(t => traitWord(t)).join(' · ') : 'close to the industry on every attribute';
      const chips = pr.members.map(i => `<span class="member${res.silhouette.values[i] < 0 ? ' border' : ''}" title="${res.silhouette.values[i] < 0 ? 'Borderline: almost as close to another group' : ''}">${esc(b.rows[i].name)}${res.silhouette.values[i] < 0 ? ' ·?' : ''}</span>`).join('');
      side.push(`<div class="gitem"><div class="gitem-head">${swatch(g)} ${esc(name)} <span class="n">${pr.members.length} · ${stab === null ? 'single' : Math.round(stab * 100) + '% stable'}</span></div><div class="why">${esc(why.charAt(0).toUpperCase() + why.slice(1))}</div><div class="members">${chips}</div></div>`);
      detail.push(`<div class="group"><h3>${swatch(g)} Group ${g + 1}: ${esc(name)}</h3>
        <div class="traits">${tr.length ? tr.map(t => `${esc(t.a.short || t.a.label)} ${signed(t.d, 1)} SD vs. the rest`).join(' · ') : 'No attribute differs from the rest by more than 0.6 SD.'}</div>
        <ul>${pr.members.map(i => `<li>${esc(b.rows[i].name)}${b.rows[i].c.user ? ' <span class="badge user">added</span>' : ''}${res.silhouette.values[i] < 0 ? '<span class="flag">borderline</span>' : ''}</li>`).join('')}</ul>
        <div class="stab">${stab === null ? 'Single member: treat as an outlier, not a group.' : `Stayed together in ${Math.round(stab * 100)}% of 200 resamples.`}</div></div>`);
    });
    side.push('<p class="note">"% stable" is how often the members stayed together when the competitor list was resampled 200 times. A "?" marks a borderline member.</p>');
    $('#groupsSide').innerHTML = side.join('');
    $('#groups').innerHTML = detail.join('');
  }

  // ---------- quick insights ----------
  function renderInsights(ind, b, res) {
    const N = i => esc(b.rows[i].name);
    const G = g => `${swatch(g)} ${esc(groupName(res, b.attrs, g))}`;
    const cards = [];
    const card = (ico, eyebrow, head, detail, cls = '') => cards.push(`<div class="ins ${cls}"><div class="eyebrow"><span class="ico">${ico}</span>${eyebrow}</div><div class="head">${head}</div><div class="detail">${detail}</div></div>`);
    // curated surprise (default view only)
    if (current.curated && ind.surprise) card('!', 'The surprise', esc(ind.surprise.head), esc(ind.surprise.detail), 'feature');
    // biggest divide
    const ax = axisSummary(res, b.attrs, 0);
    const top = ax.items[0], opp = ax.items.find(i => Math.sign(i.r) !== Math.sign(top.r) && Math.abs(i.r) >= 0.45);
    const nm = i => esc(i.a.short || i.a.label);
    const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
    card('↔', 'Biggest divide', cap(opp ? `${nm(top)} vs. ${nm(opp)}` : nm(top)),
      `The left–right axis explains ${Math.round(res.pca.explained[0] * 100)}% of all variation. ${opp ? `Competitors high on ${nm(top)} tend to be low on ${nm(opp)} (r = ${top.r.toFixed(2)} and ${opp.r.toFixed(2)} with the axis).` : `It is mostly ${nm(top)} (r = ${top.r.toFixed(2)}).`}`);
    // closest rivals
    let pi = 0; res.nearest.forEach((n, i) => { if (n.distance < res.nearest[pi].distance) pi = i; });
    const pj = res.nearest[pi].index;
    card('⇄', 'Closest rivals', `${N(pi)} &amp; ${N(pj)}`, `The most alike pair on all ${b.attrs.length} attributes${res.labels[pi] === res.labels[pj] ? ', in the same group' : ', yet in different groups'}. If one moves, the other feels it first.`);
    // lone wolf
    let li = 0; res.nearest.forEach((n, i) => { if (n.distance > res.nearest[li].distance) li = i; });
    const lp = groupTraits(res, b.attrs, res.labels[li], 1);
    card('◎', 'Lone wolf', N(li), `Farthest from its nearest neighbour (${N(res.nearest[li].index)}). No one else plays quite its game, so its group is a loose fit${res.silhouette.values[li] < 0.1 ? ' (silhouette ' + res.silhouette.values[li].toFixed(2) + ')' : ''}.`);
    // tightest & loosest group
    const st = res.groupStability.map((s, g) => [s, g]).filter(([s]) => s !== null);
    if (st.length) {
      const hi = st.reduce((a, x) => (x[0] > a[0] ? x : a)), lo = st.reduce((a, x) => (x[0] < a[0] ? x : a));
      card('■', 'Most solid group', G(hi[1]), `Its members stayed together in ${Math.round(hi[0] * 100)}% of 200 resampled versions of the industry. This group is real.`);
      if (lo[1] !== hi[1] && lo[0] < 0.75) card('?', 'Softest group', G(lo[1]), `Stayed together in only ${Math.round(lo[0] * 100)}% of resamples. Treat its boundary as a sketch, not a wall${res.silhouette.values.some((v, i) => v < 0 && res.labels[i] === lo[1]) ? '; ' + res.silhouette.values.map((v, i) => [v, i]).filter(([v, i]) => v < 0 && res.labels[i] === lo[1]).map(([, i]) => N(i)).join(', ') + ' could belong elsewhere' : ''}.`);
    }
    // what decides the groups
    const d = res.dropOne.slice().sort((x, y) => x.ari - y.ari)[0];
    if (d) card('⚑', 'What decides the groups', esc(d.label), `Remove it and the grouping changes the most (agreement ${d.ari.toFixed(2)}, where 1 means unchanged). ${d.ari >= 0.8 ? 'Even so, the groups barely move: no single attribute runs the show.' : 'Get this attribute right before trusting a boundary.'}`);
    // hidden from the map
    let fi = 0; res.mapFidelity.forEach((f, i) => { if (f < res.mapFidelity[fi]) fi = i; });
    card('◐', 'Hidden by the map', N(fi), `Only ${Math.round(res.mapFidelity[fi] * 100)}% of its profile shows on the two axes, so its spot on the map misleads. Its group comes from all ${b.attrs.length} attributes; check the table.`);
    const feat = cards.filter(c => c.includes('ins feature')), rest = cards.filter(c => !c.includes('ins feature'));
    $('#insights').innerHTML = feat.concat(rest.slice(0, 6)).join('');
  }

  // ---------- heatmap ----------
  function divColor(z) {
    const t = Math.max(-1, Math.min(1, z / 2)); // ±2 SD saturates
    const mid = [239, 239, 239], hi = [220, 60, 61], lo = [35, 112, 205];
    const end = t >= 0 ? hi : lo, a = Math.abs(t);
    const c = mid.map((m, i) => Math.round(m + (end[i] - m) * a));
    const lum = (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
    return { bg: `rgb(${c.join(',')})`, ink: lum < 0.5 ? '#fff' : '#191919' };
  }
  function renderHeatmap(ind, b, res) {
    let h = '<table class="data heat"><thead><tr><th class="name">Group</th>' + b.attrs.map(a => `<th>${esc(a.short || a.label)}</th>`).join('') + '</tr></thead><tbody>';
    for (let g = 0; g < res.k; g++) {
      h += `<tr><td class="name" style="text-align:left;white-space:nowrap">${swatch(g)} Group ${g + 1}</td>`;
      res.profiles[g].zMeans.forEach((z, j) => {
        const c = divColor(z), med = res.profiles[g].rawMedians[j];
        h += `<td style="background:${c.bg};color:${c.ink}" title="median ${fmt(med, b.attrs[j].fmt)}">${signed(z, 1)}<br><span style="font-size:11px;opacity:.85">med ${fmt(med, b.attrs[j].fmt)}</span></td>`;
      });
      h += '</tr>';
    }
    $('#heatmap').innerHTML = h + '</tbody></table>';
  }

  // ---------- small charts ----------
  function columnChart(data, { highlight, yFmt = v => v.toFixed(2), xFmt = v => v, label }) {
    const W = 560, H = 210, M = { t: 22, r: 10, b: 32, l: 40 };
    const pw = W - M.l - M.r, ph = H - M.t - M.b;
    const maxV = Math.max(0.05, ...data.map(d => d.v)), minV = Math.min(0, ...data.map(d => d.v));
    const ticks = niceTicks(minV, maxV, 4);
    const top = Math.max(maxV, ticks[ticks.length - 1]), bot = Math.min(minV, ticks[0]);
    const Y = v => M.t + ph - (v - bot) / (top - bot) * ph;
    const band = pw / data.length, bw = Math.min(24, band * 0.6);
    let s = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(label)}">`;
    ticks.forEach(t => { s += `<line x1="${M.l}" x2="${W - M.r}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t === 0 ? '#c2c2c2' : '#ececec'}"/><text x="${M.l - 6}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="#5c5c5c">${yFmt(t)}</text>`; });
    data.forEach((d, i) => {
      const cx = M.l + band * i + band / 2, y = Y(Math.max(0, d.v)), y0 = Y(Math.min(0, d.v)), hh = Math.max(1, y0 - y);
      const hl = highlight(d);
      const col = hl ? '#1757ac' : '#9dc8f7';
      // 4px rounded data-end, square at baseline
      const rr = Math.min(4, hh);
      s += `<path d="M${cx - bw / 2},${y0}V${y + rr}Q${cx - bw / 2},${y} ${cx - bw / 2 + rr},${y}H${cx + bw / 2 - rr}Q${cx + bw / 2},${y} ${cx + bw / 2},${y + rr}V${y0}Z" fill="${col}"><title>${esc(xFmt(d.x))}: ${yFmt(d.v)}</title></path>`;
      if (hl) s += `<text x="${cx}" y="${y - 5}" text-anchor="middle" font-size="11" font-weight="600" fill="#191919">${yFmt(d.v)}</text>`;
      s += `<text x="${cx}" y="${H - M.b + 16}" text-anchor="middle" font-size="11" fill="#5c5c5c">${esc(xFmt(d.x))}</text>`;
    });
    return s + '</svg>';
  }
  function renderSilChart(res) {
    $('#silChart').innerHTML = columnChart(res.byK.map(r => ({ x: r.k, v: r.silhouette })), { highlight: d => d.x === res.k, xFmt: x => 'k=' + x, label: 'Silhouette by k' }) +
      `<p class="note">Dark bar = the k used (${res.k}). Best by silhouette: k = ${res.bestK} (${res.byK.find(r => r.k === res.bestK).silhouette.toFixed(2)}). Rough guide: above 0.5 strong structure, 0.25 to 0.5 real but overlapping groups, below 0.25 weak.</p>`;
  }
  // Elbow: share of variation explained by the grouping, and where the gain from one more group drops most sharply.
  function elbowInfo(res) {
    const Z = res.prep.Z, tss = Z.reduce((t, r) => t + r.reduce((u, v) => u + v * v, 0), 0);
    const rows = res.byK.map(r => ({ k: r.k, share: 1 - r.sse / tss }));
    const gains = rows.map((r, i) => (i ? r.share - rows[i - 1].share : null));
    let elbowK = null, best = Infinity;
    for (let i = 1; i < rows.length - 1; i++) {
      const ratio = gains[i + 1] / gains[i];
      if (gains[i] > 0 && ratio < best) { best = ratio; elbowK = rows[i].k; }
    }
    return { rows, gains, elbowK, tss };
  }
  function renderElbow(res) {
    const e = elbowInfo(res);
    const g = k => { const i = e.rows.findIndex(r => r.k === k); return i > 0 ? Math.round(e.gains[i] * 100) : null; };
    const agree = e.elbowK === res.bestK;
    $('#elbowChart').innerHTML = columnChart(e.rows.map(r => ({ x: r.k, v: r.share * 100 })), { highlight: d => d.x === res.k, yFmt: v => Math.round(v) + '%', xFmt: x => 'k=' + x, label: 'Variation explained by k groups' }) +
      `<p class="note">Gain from each extra group: ${e.rows.slice(1).map((r, i) => `${r.k - 1}→${r.k} +${Math.round(e.gains[i + 1] * 100)} pts`).join(', ')}. The gain shrinks most sharply after k = ${e.elbowK}${e.elbowK ? ` (${g(e.elbowK)} pts to get there, ${g(e.elbowK + 1)} for the next group)` : ''}. ${agree ? 'This agrees with the silhouette choice.' : `The silhouette prefers k = ${res.bestK}; the elbow is a softer guide, so the silhouette makes the call.`}</p>`;
  }
  function renderScree(res) {
    const ev = res.pca.explained;
    let cum = 0;
    $('#screeChart').innerHTML = columnChart(ev.map((v, i) => ({ x: i + 1, v: v * 100 })), { highlight: d => d.x <= 2, yFmt: v => Math.round(v) + '%', xFmt: x => 'PC' + x, label: 'Variance explained' }) +
      `<p class="note">Cumulative: ${ev.slice(0, 4).map((v, i) => { cum += v; return 'PC1' + (i ? '–' + (i + 1) : '') + ' ' + Math.round(cum * 100) + '%'; }).join(', ')}. Eigenvalues: ${res.pca.values.slice(0, 4).map(v => v.toFixed(2)).join(', ')} (components above 1.0 carry more than one attribute's worth of variation).</p>`;
  }

  // ---------- robustness ----------
  const ariWord = a => (a >= 0.8 ? 'strong agreement' : a >= 0.5 ? 'moderate agreement' : a >= 0.2 ? 'weak agreement' : 'little agreement');
  function renderRobust(ind, b, res) {
    const neg = res.silhouette.values.map((s, i) => [s, i]).filter(([s]) => s < 0).map(([s, i]) => `${esc(b.rows[i].name)} (${s.toFixed(2)})`);
    const drops = res.dropOne.slice().sort((x, y) => x.ari - y.ari);
    const wardGroups = [...new Set(res.wardLabels)].map(w => res.wardLabels.map((l, i) => (l === w ? b.rows[i].name : null)).filter(Boolean));
    let h = '<div class="robust-grid">';
    h += `<div><h3>1. A different clustering method</h3><p>Ward hierarchical clustering, a different algorithm, cut at the same ${res.k} groups, gives an adjusted Rand index of <b>${res.wardARI.toFixed(2)}</b> against k-means (${ariWord(res.wardARI)}; 1 = identical groupings, 0 = chance).</p>${res.wardARI < 0.999 ? `<p class="note">Ward's groups: ${wardGroups.map(g => '[' + g.map(esc).join(', ') + ']').join(' ')}</p>` : ''}</div>`;
    h += `<div><h3>2. Resampling the competitors</h3><p>The competitor list was resampled with replacement 200 times and re-clustered. Group stability: ${res.groupStability.map((s, g) => `G${g + 1} ${s === null ? 'n/a' : Math.round(s * 100) + '%'}`).join(', ')}. Above about 75% means the group holds up even when the sample changes.</p></div>`;
    h += `<div><h3>3. Borderline members</h3><p>${neg.length ? 'These have a negative silhouette, so they sit closer to another group on average than to their own: ' + neg.join(', ') + '.' : 'No competitor has a negative silhouette, so every one is closer to its own group than to any other on average.'}</p></div>`;
    h += `<div><h3>4. Do the two map axes decide the groups?</h3><p>Clustering on only PC1 and PC2 instead of all ${b.attrs.length} attributes gives an adjusted Rand index of <b>${res.pcOnlyARI.toFixed(2)}</b> against the full solution. ${res.pcOnlyARI >= 0.8 ? 'The map tells nearly the whole story.' : 'The groups use information the 2-D map cannot show, which is why some hulls overlap on the map.'}</p></div>`;
    h += '</div>';
    if (drops.length) {
      h += `<h3 style="margin-top:14px">5. Which attributes drive the grouping?</h3><p class="sub">Each attribute dropped in turn, then re-clustered with the same k. A low score means the grouping depends heavily on that attribute.</p>`;
      h += '<table class="data" style="max-width:640px"><thead><tr><th class="name">Attribute dropped</th><th>Agreement with full solution (ARI)</th><th class="name">Reading</th></tr></thead><tbody>' +
        drops.map(d => `<tr><td class="name">${esc(d.label)}</td><td>${d.ari.toFixed(2)}</td><td class="name">${d.ari >= 0.8 ? 'groups barely change' : d.ari >= 0.5 ? 'some members move' : 'grouping depends on it'}</td></tr>`).join('') + '</tbody></table>';
    }
    $('#robust').innerHTML = h;
  }

  // ---------- table ----------
  function cellSource(c, a) {
    let s = c.s && c.s[a.key];
    if (!s && c.src) s = c.src; // user-added: one URL for all
    if (!s && a.source) s = [a.source.url, a.source.name];
    if (!s) return null;
    if (typeof s === 'string') return { url: s, note: '' };
    return { url: s[0], note: s[1] || '' };
  }
  function renderTable(ind, b, res) {
    const imputed = new Set(res ? res.prep.imputed.map(([i, j]) => b.rows[i].name + '|' + b.attrs[j].key) : []);
    const groupOf = {}; if (res) b.rows.forEach((r, i) => (groupOf[r.name] = res.labels[i]));
    let h = '<table class="data"><thead><tr><th class="name">Use</th><th class="name">Competitor</th><th class="name">Group</th>';
    b.attrsAll.forEach(a => {
      const on = !b.offA.has(a.key);
      h += `<th class="${on ? '' : 'off'}" title="${esc(a.definition || '')}"><input type="checkbox" class="colchk" data-key="${esc(a.key)}" ${on ? 'checked' : ''} aria-label="Use ${esc(a.label)}">${esc(a.label)}${a.unit ? `<span class="dim">${esc(a.unit)}${a.log ? ', log scale' : ''}</span>` : ''}${a.dimension ? `<span class="dim">${esc(a.dimension)}</span>` : ''}</th>`;
    });
    h += '<th class="name"></th></tr></thead><tbody>';
    b.rowsAll.forEach(r => {
      const g = groupOf[r.name];
      h += `<tr class="${r.on ? '' : 'off'}"><td><input type="checkbox" class="rowchk" data-name="${esc(r.name)}" ${r.on ? 'checked' : ''} aria-label="Use ${esc(r.name)}"></td>`;
      h += `<td class="name">${r.c.url ? `<a href="${esc(r.c.url)}" target="_blank" rel="noopener">${esc(r.name)}</a>` : esc(r.name)}${r.c.user ? '<span class="badge user">added</span>' : ''}</td>`;
      h += `<td class="name" style="white-space:nowrap">${g === undefined ? '–' : swatch(g) + ' ' + (g + 1)}</td>`;
      b.attrsAll.forEach(a => {
        const v = r.c.v[a.key];
        const src = cellSource(r.c, a);
        const imp = imputed.has(r.name + '|' + a.key);
        const est = src && /^est/i.test(src.note);
        h += `<td class="${imp ? 'imputed' : ''}" ${imp ? 'title="Missing: filled with the median for the analysis"' : ''}>${fmt(v, a.fmt)}${est ? '<span class="badge est" title="Estimate">est</span>' : ''}${src && src.url ? `<a class="src" href="${esc(src.url)}" target="_blank" rel="noopener" title="${esc(src.note || src.url)}">↗</a>` : ''}</td>`;
      });
      h += `<td class="name">${r.c.user ? `<button class="btn ghost small del" data-name="${esc(r.name)}">Remove</button>` : ''}</td></tr>`;
    });
    h += '</tbody></table>';
    $('#table').innerHTML = h;
    // definitions & sources
    let d = '<h3 class="mt">Attribute definitions</h3><div class="attr-defs">';
    b.attrsAll.forEach(a => { d += `<div><b>${esc(a.label)}${a.dimension ? ' · ' + esc(a.dimension) : ''}</b><span>${esc(a.definition || '')}${a.source ? ` Source: ${a.source.url ? `<a href="${esc(a.source.url)}" target="_blank" rel="noopener">${esc(a.source.name)}</a>` : esc(a.source.name)}.` : ' Source: linked per value.'}</span></div>`; });
    d += '</div>';
    if (ind.caveats && ind.caveats.length) d += '<div class="warnbox"><b>Data caveats.</b> ' + ind.caveats.map(esc).join(' ') + '</div>';
    $('#attrDefs').innerHTML = d;
    // events
    $('#table').querySelectorAll('.rowchk').forEach(cb => cb.addEventListener('change', () => {
      const s = new Set(store.offRows[ind.id] || []); cb.checked ? s.delete(cb.dataset.name) : s.add(cb.dataset.name);
      store.offRows[ind.id] = [...s]; saveStore(); run();
    }));
    $('#table').querySelectorAll('.colchk').forEach(cb => cb.addEventListener('change', () => {
      const s = new Set(store.offAttrs[ind.id] || []); cb.checked ? s.delete(cb.dataset.key) : s.add(cb.dataset.key);
      store.offAttrs[ind.id] = [...s]; saveStore(); run();
    }));
    $('#table').querySelectorAll('.del').forEach(btn => btn.addEventListener('click', () => {
      store.additions[ind.id] = (store.additions[ind.id] || []).filter(c => c.name !== btn.dataset.name); saveStore(); run();
    }));
  }

  // ---------- method ----------
  function renderMethod(ind, b, res) {
    const S = window.CMTStats;
    const logs = b.attrs.filter(a => a.log).map(a => a.short || a.label);
    const ordinal = b.attrs.filter(a => a.scale === 'ordinal' || a.fmt === 'yn').map(a => a.short || a.label);
    const imp = res.prep.imputed.length;
    const pct = v => Math.round(v * 100) + '%';
    const ex = res.pca.explained, shown = ex[0] + (ex[1] || 0);
    // evidence: skew before/after log
    const skewRows = b.attrs.map((a, j) => {
      const before = res.skew[j];
      const after = S.skewness(res.prep.transformed.map(r => r[j]).filter(v => v !== null && isFinite(v)));
      return { a, before, after };
    });
    const logEv = skewRows.filter(r => r.a.log).map(r => `${esc(r.a.short || r.a.label)} ${r.before.toFixed(1)} → ${r.after.toFixed(1)}`);
    // does the grouping hinge on the log transforms? re-cluster with none, same k
    let noLogARI = null;
    if (logs.length) {
      const prepNL = S.prepare(b.rows, b.attrs.map(a => Object.assign({}, a, { log: false })));
      noLogARI = S.ari(res.labels, S.kmeans(prepNL.Z, res.k, { restarts: 50 }).labels);
    }
    // evidence: unit spread before standardizing
    const sds = b.attrs.map((a, j) => ({ a, sd: res.prep.sds[j] }));
    const sdMax = sds.reduce((m, x) => (x.sd > m.sd ? x : m)), sdMin = sds.reduce((m, x) => (x.sd < m.sd ? x : m));
    // evidence: correlations between attributes
    const Z = res.prep.Z, n = Z.length, pairs = [];
    for (let i = 0; i < b.attrs.length; i++) for (let j = i + 1; j < b.attrs.length; j++) {
      let s = 0; for (let r = 0; r < n; r++) s += Z[r][i] * Z[r][j];
      pairs.push({ a: b.attrs[i], b: b.attrs[j], r: s / (n - 1) });
    }
    pairs.sort((x, y) => Math.abs(y.r) - Math.abs(x.r));
    const top = pairs[0];
    const dims = {}; b.attrs.forEach(a => { if (a.dimension) (dims[a.dimension] = dims[a.dimension] || []).push(a.short || a.label); });
    const dimList = Object.entries(dims);
    const repeated = dimList.filter(([, v]) => v.length > 1);
    const drops = res.dropOne.slice().sort((x, y) => x.ari - y.ari);
    const e = elbowInfo(res);
    const lowFid = res.mapFidelity.map((f, i) => [f, i]).filter(([f]) => f < 0.5).sort((x, y) => x[0] - y[0]).map(([f, i]) => `${esc(b.rows[i].name)} (${pct(f)})`);
    const estCount = b.rows.reduce((t, r) => t + b.attrs.filter(a => { const s = cellSource(r.c, a); return s && /^est/i.test(s.note); }).length, 0);
    const cells = b.rows.length * b.attrs.length;
    $('#method').innerHTML = `<div class="method">
<h3>What the tool does, step by step</h3>
<ol>
<li><b>Transform.</b> Skewed attributes (${logs.length ? esc(logs.join(', ')) : 'none here'}) are log-transformed, so one giant does not stretch the scale and squash everyone else together.</li>
<li><b>Standardize.</b> Each attribute is converted to z-scores (mean 0, SD 1).${imp ? ` ${imp} missing value${imp > 1 ? 's were' : ' was'} filled with the attribute median (shaded in the table).` : ''}</li>
<li><b>PCA picks the axes.</b> Principal component analysis on the correlation matrix finds the direction of greatest variation (PC1) and the next one at right angles to it (PC2). Nobody chooses the axes.</li>
<li><b>k-means finds the groups.</b> k-means (k-means++ starts, 100 restarts, fixed seed so results repeat) runs on <i>all</i> ${b.attrs.length} standardized attributes, not just the two map axes, so the 2-D picture cannot decide the groups.</li>
<li><b>Check the groups.</b> Ward hierarchical clustering cross-checks k-means, 200 bootstrap resamples measure stability, and dropping each attribute in turn shows what drives the result.</li>
</ol>
<h3>Each choice, and the evidence for it</h3>
<table class="data evidence"><thead><tr><th class="name">Choice</th><th class="name">Why</th><th class="name">Evidence from this data</th></tr></thead><tbody>
<tr><td class="name"><b>Attributes</b></td><td class="name">One or more measurable attributes for each strategic dimension, read from public sources so anyone can check them.</td><td class="name">${dimList.length ? dimList.map(([d, v]) => `${esc(d)}: ${esc(v.join(', '))}`).join('; ') : b.attrs.map(a => esc(a.short || a.label)).join(', ')}.</td></tr>
<tr><td class="name"><b>Log transform</b></td><td class="name">A few very large values would otherwise set the scale for everyone, and gaps in size, price or age are proportional: twice as big is the same step at any level.</td><td class="name">${logEv.length ? 'Skewness before → after log: ' + logEv.join('; ') + ' (0 = symmetric; beyond ±1 = strongly skewed). Re-clustering with no log transforms at the same k gives ARI ' + noLogARI.toFixed(2) + (noLogARI >= 0.8 ? ', so the groups do not hinge on this choice.' : ', so this choice matters: compare both before relying on a boundary.') : 'No attribute is flagged for log here.'}</td></tr>
<tr><td class="name"><b>Standardize (z-scores)</b></td><td class="name">Distances should not depend on units.</td><td class="name">Before standardizing, ${esc(sdMax.a.short || sdMax.a.label)} has a standard deviation ${(sdMax.sd / sdMin.sd).toFixed(0)}× that of ${esc(sdMin.a.short || sdMin.a.label)} (in the units the analysis uses, after any log), so it alone would decide most distances.</td></tr>
<tr><td class="name"><b>Equal weights</b></td><td class="name">No attribute is assumed more important in advance; after z-scores each gets the same say.</td><td class="name">Strongest correlation between two attributes: ${esc(top.a.short || top.a.label)} and ${esc(top.b.short || top.b.label)}, r = ${top.r.toFixed(2)}. ${Math.abs(top.r) >= 0.9 ? 'That is high enough to count as one attribute twice; consider dropping one.' : 'No pair is above 0.9, so none is a duplicate'}${repeated.length ? `, but ${repeated.map(([d, v]) => `${esc(d.toLowerCase())} is measured ${v.length === 2 ? 'twice' : v.length + ' times'} (${esc(v.join(' and '))})`).join('; ')}, so ${repeated.length > 1 ? 'each of those dimensions carries' : 'it carries'} about ${repeated.length > 1 || repeated[0][1].length === 2 ? 'double' : 'extra'} weight` : ''}. Dropping each attribute in turn (How sure are we? tab) moves the groups most when ${esc(drops[0].label.toLowerCase())} is removed (ARI ${drops[0].ari.toFixed(2)}).</td></tr>
<tr><td class="name"><b>PCA for the axes</b></td><td class="name">The attributes are correlated, so any two raw attributes repeat information. PCA builds two uncorrelated axes that hold as much of the variation as possible.</td><td class="name">PC1 explains ${pct(ex[0])} and PC2 ${pct(ex[1] || 0)}: ${pct(shown)} of all variation on one flat map. Eigenvalues ${res.pca.values.slice(0, 3).map(v => v.toFixed(2)).join(', ')}; only components above 1.0 carry more than one attribute's worth.</td></tr>
<tr><td class="name"><b>k-means for the groups</b></td><td class="name">It minimizes within-group spread, a clear objective, and works well at this size. Ward clustering, which builds groups a different way, is the check.</td><td class="name">Ward agrees with k-means at ARI ${res.wardARI.toFixed(2)} (1 = identical). Bootstrap stability by group: ${res.groupStability.map((s, g) => `G${g + 1} ${s === null ? 'n/a' : pct(s)}`).join(', ')}.</td></tr>
<tr><td class="name"><b>Number of groups, k = ${res.k}</b></td><td class="name">Two independent checks rather than a guess.</td><td class="name">Silhouette is highest at k = ${res.bestK} (${res.byK.find(r => r.k === res.bestK).silhouette.toFixed(2)}; next best ${res.byK.filter(r => r.k !== res.bestK).sort((x, y) => y.silhouette - x.silhouette)[0].k} at ${res.byK.filter(r => r.k !== res.bestK).sort((x, y) => y.silhouette - x.silhouette)[0].silhouette.toFixed(2)}). The elbow bends most at k = ${e.elbowK}, where ${pct(e.rows.find(r => r.k === e.elbowK).share)} of the variation is between groups. ${e.elbowK === res.bestK ? 'Both checks agree.' : 'The checks disagree, so treat the boundary as soft.'}</td></tr>
</tbody></table>
<h3>Limits, stated plainly</h3>
<ul>
<li><b>Small sample.</b> ${b.rows.length} competitors. One added or removed brand can move a boundary; ${res.groupStability.some(s => s !== null && s < 0.75) ? `group${res.groupStability.filter(s => s !== null && s < 0.75).length > 1 ? 's' : ''} ${res.groupStability.map((s, g) => (s !== null && s < 0.75 ? 'G' + (g + 1) : null)).filter(Boolean).join(', ')} held together in under 75% of resamples, so read ${res.groupStability.filter(s => s !== null && s < 0.75).length > 1 ? 'them' : 'it'} as a loose cluster` : 'every group held together in at least 75% of resamples'}.</li>
<li><b>Estimates.</b> ${estCount ? `${estCount} of ${cells} values could not be read from any source and ${estCount > 1 ? 'are estimates' : 'is an estimate'} (marked est; the note says how it was set).` : `All ${cells} values come from a linked source.`} Some sourced values are dated or sampled; the source note says so.</li>
${ordinal.length ? `<li><b>Coded scales.</b> ${esc(ordinal.join(', '))} ${ordinal.length > 1 ? 'are' : 'is a'} judgement-coded score${ordinal.length > 1 ? 's' : ''} treated as evenly spaced numbers. The rules are in the attribute definitions, but a different coder could score some brands one step differently.</li>` : ''}
<li><b>PCA is linear.</b> It only finds straight-line combinations of attributes. A curved or threshold relationship (e.g. price mattering only above a certain level) is flattened.</li>
<li><b>k-means assumes round groups.</b> It looks for compact groups of similar spread and forces every competitor into one, even a true outlier. ${res.silhouette.values.some(v => v < 0) ? 'Negative silhouette (sits nearer another group): ' + res.silhouette.values.map((v, i) => [v, i]).filter(([v]) => v < 0).map(([v, i]) => esc(b.rows[i].name)).join(', ') + '.' : 'No competitor has a negative silhouette here.'}</li>
<li><b>The map loses ${pct(1 - shown)} of the variation.</b> ${lowFid.length ? 'Poorly represented on the 2-D map (share of their profile shown): ' + lowFid.join(', ') + '. Their true neighbours are in the Data and Group profiles tabs.' : 'Every competitor has at least half of its profile on the map.'}</li>
<li><b>Snapshot in time.</b> ${esc(ind.collected ? 'Data collected ' + ind.collected + '.' : 'Values are from the dates of the linked sources.')} The values will change, and one map cannot show where a competitor is heading.</li>
<li><b>What is not measured.</b> ${esc(ind.unmeasured || 'Anything not in the table, such as marketing spend or margins')} ${ind.unmeasured ? 'are' : 'is'} not in the data, so groups that differ only on those cannot appear.</li>
<li><b>Which competitors.</b> The list of competitors is a choice. ${esc(ind.selection || 'Leaving out a whole segment changes what "average" means for every z-score.')}</li>
</ul></div>`;
  }

  // ---------- dialogs: add competitor ----------
  function openAdd() {
    const ind = current.ind;
    $('#addIndName').textContent = ind.name;
    $('#addFields').innerHTML = ind.attributes.map(a => `<label class="field">${esc(a.label)}${a.unit ? ' (' + esc(a.unit) + ')' : ''}<input name="v_${esc(a.key)}" type="number" step="any" title="${esc(a.definition || '')}"></label>`).join('');
    $('#formAdd').reset();
    $('#dlgAdd').showModal();
  }
  function submitAdd() {
    const f = $('#formAdd'), ind = current.ind;
    const name = f.name.value.trim(); if (!name) return;
    const v = {}; ind.attributes.forEach(a => { const x = f['v_' + a.key].value; v[a.key] = x === '' ? null : +x; });
    const url = f.url.value.trim(), note = f.note.value.trim();
    const comp = { name: dedupeName(name, ind), v, src: url ? [url, note || 'added by user'] : null, note, url: url || undefined };
    store.additions[ind.id] = (store.additions[ind.id] || []).concat([comp]); saveStore(); run();
  }
  function dedupeName(name, ind) {
    const names = new Set(buildRows(ind).rowsAll.map(r => r.name)); let n = name, i = 2;
    while (names.has(n)) n = name + ' (' + i++ + ')';
    return n;
  }

  // ---------- dialogs: new industry (CSV/TSV) ----------
  function parseDelimited(text) {
    const lines = text.replace(/\r/g, '').split('\n').filter(l => l.trim());
    if (!lines.length) return [];
    const delim = lines[0].includes('\t') ? '\t' : ',';
    return lines.map(line => {
      const out = []; let cur = '', q = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
        else if (ch === '"') q = true; else if (ch === delim) { out.push(cur); cur = ''; } else cur += ch;
      }
      out.push(cur); return out.map(s => s.trim());
    });
  }
  const toNum = s => { if (s === undefined || s === null) return null; const t = String(s).replace(/[$,%\s]/g, ''); if (t === '' || t === '-' || /^n\/?a$/i.test(t)) return null; const v = +t; return isFinite(v) ? v : NaN; };
  function buildIndustryFromTable(name, rows) {
    if (rows.length < 2) throw new Error('Paste a header row plus at least 4 competitor rows.');
    const head = rows[0];
    const lower = head.map(h => h.toLowerCase());
    const nameCol = lower.indexOf('name') >= 0 ? lower.indexOf('name') : 0;
    const srcCol = lower.findIndex(h => h === 'source' || h === 'url' || h === 'source url');
    const noteCol = lower.indexOf('note');
    const attrs = [];
    head.forEach((h, j) => {
      if (j === nameCol || j === srcCol || j === noteCol || lower[j] === 'group') return;
      let label = h, log = false;
      if (/^log:/i.test(label)) { log = true; label = label.slice(4).trim(); }
      if (!label) return;
      attrs.push({ col: j, key: 'a' + j, label, short: label.length > 22 ? label.slice(0, 21) + '…' : label, log, fmt: '' });
    });
    const comps = rows.slice(1).filter(r => (r[nameCol] || '').trim()).map(r => {
      const v = {}; const bad = [];
      attrs.forEach(a => { const x = toNum(r[a.col]); if (Number.isNaN(x)) bad.push(a.label); v[a.key] = Number.isNaN(x) ? null : x; });
      const url = srcCol >= 0 ? r[srcCol] : '';
      return { name: r[nameCol].trim(), v, src: url ? [url, noteCol >= 0 ? r[noteCol] : 'user source'] : null, url: url || undefined, bad };
    });
    // drop non-numeric columns entirely
    const numericAttrs = attrs.filter(a => comps.filter(c => c.v[a.key] !== null).length >= Math.max(2, comps.length / 2));
    if (comps.length < 4) throw new Error('Need at least 4 competitors (rows).');
    if (numericAttrs.length < 2) throw new Error('Need at least 2 numeric attribute columns. Check that numbers are plain (e.g. 12.5, $3, 40%).');
    numericAttrs.forEach(a => { delete a.col; });
    comps.forEach(c => delete c.bad);
    return { id: 'custom-' + Date.now().toString(36), name, custom: true, entity: 'competitors', blurb: 'Your own data, entered in this browser.', collected: new Date().toLocaleDateString(), attributes: numericAttrs, competitors: comps, caveats: ['Values and sources were entered by the user of this browser.'] };
  }
  const TEMPLATE = `name,log:Locations,Avg drink price ($),Menu items,Google rating,log:Instagram followers,Drive-thru share (%),source
Example Coffee A,120,5.25,48,4.4,52000,80,https://example.com/a
Example Coffee B,8,6.10,22,4.7,9100,0,https://example.com/b
Example Coffee C,2400,4.35,95,4.0,880000,95,https://example.com/c
Example Coffee D,35,5.80,30,4.6,41000,20,https://example.com/d
Example Coffee E,15,6.50,18,4.8,15000,0,https://example.com/e
Example Coffee F,640,4.80,70,4.2,210000,90,https://example.com/f`;

  // ---------- export ----------
  function exportCSV() {
    const { ind, b, res } = current;
    const q = s => { s = String(s ?? ''); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const head = ['name'].concat(b.attrsAll.map(a => (a.log ? 'log:' : '') + a.label), ['group', 'source']);
    const groupOf = {}; if (res) b.rows.forEach((r, i) => (groupOf[r.name] = res.labels[i] + 1));
    const lines = [head.map(q).join(',')].concat(b.rowsAll.map(r => [r.name].concat(b.attrsAll.map(a => r.c.v[a.key] ?? ''), [groupOf[r.name] ?? '', r.c.url || '']).map(q).join(',')));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ind.id + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

  // ---------- wiring ----------
  function init() {
    const hashId = location.hash.slice(1);
    state.id = findIndustry(hashId) ? hashId : (CMT.industries[0] && CMT.industries[0].id);
    populateIndustrySelect();
    $('#industry').addEventListener('change', e => { state.id = e.target.value; state.k = 'auto'; run(); });
    $('#kSelect').addEventListener('change', e => { state.k = e.target.value; run(); });
    document.querySelectorAll('.seg button').forEach(btn => btn.addEventListener('click', () => {
      state.axisMode = btn.dataset.mode;
      document.querySelectorAll('.seg button').forEach(x => x.classList.toggle('on', x === btn));
      $('#attrAxes').classList.toggle('hidden', state.axisMode !== 'attrs');
      $('#showArrows').parentElement.classList.toggle('hidden', state.axisMode !== 'pca');
      renderMap(current.ind, current.b, current.res);
    }));
    document.querySelectorAll('.tabs button').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === btn));
      document.querySelectorAll('.tabpanel').forEach(p => p.classList.toggle('on', p.id === 'tab-' + btn.dataset.tab));
    }));
    $('#xAttr').addEventListener('change', e => { state.xAttr = e.target.value; renderMap(current.ind, current.b, current.res); });
    $('#yAttr').addEventListener('change', e => { state.yAttr = e.target.value; renderMap(current.ind, current.b, current.res); });
    $('#showArrows').addEventListener('change', e => { state.arrows = e.target.checked; renderMap(current.ind, current.b, current.res); });
    $('#btnAdd').addEventListener('click', openAdd);
    $('#formAdd').addEventListener('submit', e => { if (e.submitter && e.submitter.value === 'ok') submitAdd(); });
    $('#btnNewInd').addEventListener('click', () => { $('#newErr').classList.add('hidden'); $('#dlgNew').showModal(); });
    $('#btnTemplate').addEventListener('click', () => { const f = $('#formNew'); f.csv.value = TEMPLATE; if (!f.indName.value) f.indName.value = 'Example: regional coffee chains (made-up data)'; });
    $('#formNew').addEventListener('submit', e => {
      if (!e.submitter || e.submitter.value !== 'ok') return;
      const f = $('#formNew');
      try {
        const ind = buildIndustryFromTable(f.indName.value.trim() || 'My industry', parseDelimited(f.csv.value));
        store.custom.push(ind); saveStore(); state.id = ind.id; state.k = 'auto'; populateIndustrySelect(); run();
      } catch (err) { e.preventDefault(); const p = $('#newErr'); p.textContent = err.message; p.classList.remove('hidden'); }
    });
    $('#btnExport').addEventListener('click', exportCSV);
    $('#btnPrint').addEventListener('click', () => window.print());
    window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (findIndustry(id) && id !== state.id) { state.id = id; state.k = 'auto'; populateIndustrySelect(); run(); } });
    let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => current && current.res && renderMap(current.ind, current.b, current.res), 150); });
    run();
    // custom industries can be deleted from the intro
    document.addEventListener('click', e => {
      if (e.target && e.target.id === 'delInd') {
        store.custom = store.custom.filter(i => i.id !== state.id); delete store.additions[state.id]; saveStore();
        state.id = CMT.industries[0].id; populateIndustrySelect(); run();
      }
    });
  }
  window.CMTApp = { state, run, get current() { return current; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
