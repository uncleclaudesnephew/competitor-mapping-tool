/* Strategic Group Finder: statistics engine.
 * Plain JavaScript, no dependencies. Runs in the browser and in Node (for tests).
 * Everything the map shows is computed here, live, from the attribute table.
 */
(function (root) {
  'use strict';

  // ---------- helpers ----------
  const sum = a => a.reduce((s, v) => s + v, 0);
  const mean = a => sum(a) / a.length;
  const median = a => { const s = a.slice().sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const sd = a => { const m = mean(a); return Math.sqrt(sum(a.map(v => (v - m) ** 2)) / Math.max(1, a.length - 1)); };
  const sqDist = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += (a[i] - b[i]) ** 2; return s; };
  const dist = (a, b) => Math.sqrt(sqDist(a, b));

  // Deterministic PRNG (mulberry32) so every visitor sees the same groups.
  function rng(seed) {
    let t = seed >>> 0;
    return function () {
      t += 0x6D2B79F5; let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Sample skewness, used to recommend a log transform.
  function skewness(a) {
    const m = mean(a), s = sd(a), n = a.length;
    if (!s || n < 3) return 0;
    return (n / ((n - 1) * (n - 2))) * sum(a.map(v => ((v - m) / s) ** 3));
  }

  // ---------- preprocessing ----------
  // rows: array of objects with .values[key]; attrs: [{key, log}]
  // Missing values (null/undefined/NaN) are imputed with the attribute median
  // (on the transformed scale) and reported.
  function prepare(rows, attrs) {
    const raw = rows.map(r => attrs.map(a => {
      const v = r.values[a.key];
      return (v === null || v === undefined || v === '' || !isFinite(+v)) ? null : +v;
    }));
    // Log transform for skewed attributes: log10(v) when every value is positive,
    // otherwise log10(v + 1) so zeros stay finite.
    const offsets = attrs.map((a, j) => {
      if (!a.log) return null;
      const col = raw.map(x => x[j]).filter(v => v !== null);
      return col.length && Math.min(...col) > 0 ? 0 : 1;
    });
    const transformed = raw.map(x => x.map((v, j) => v === null ? null : (attrs[j].log ? Math.log10(Math.max(v, 0) + offsets[j]) : v)));
    const imputed = [];
    const p = attrs.length;
    const means = [], sds = [], medians = [];
    for (let j = 0; j < p; j++) {
      const col = transformed.map(x => x[j]).filter(v => v !== null);
      const med = col.length ? median(col) : 0;
      medians.push(med);
      for (let i = 0; i < transformed.length; i++) if (transformed[i][j] === null) { transformed[i][j] = med; imputed.push([i, j]); }
      const full = transformed.map(x => x[j]);
      means.push(mean(full)); sds.push(sd(full) || 1);
    }
    const Z = transformed.map(x => x.map((v, j) => (v - means[j]) / sds[j]));
    const constant = attrs.map((a, j) => sd(transformed.map(x => x[j])) === 0);
    return { raw, transformed, Z, means, sds, medians, imputed, constant, offsets };
  }

  // ---------- PCA ----------
  function jacobiEigen(A) {
    const n = A.length, a = A.map(r => r.slice()), V = a.map((r, i) => r.map((_, j) => (i === j ? 1 : 0)));
    for (let sweep = 0; sweep < 200; sweep++) {
      let off = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) off += a[i][j] ** 2;
      if (off < 1e-20) break;
      for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
        if (Math.abs(a[p][q]) < 1e-18) continue;
        const th = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1), s = t * c;
        for (let k = 0; k < n; k++) { const akp = a[k][p], akq = a[k][q]; a[k][p] = c * akp - s * akq; a[k][q] = s * akp + c * akq; }
        for (let k = 0; k < n; k++) { const apk = a[p][k], aqk = a[q][k]; a[p][k] = c * apk - s * aqk; a[q][k] = s * apk + c * aqk; }
        for (let k = 0; k < n; k++) { const vkp = V[k][p], vkq = V[k][q]; V[k][p] = c * vkp - s * vkq; V[k][q] = s * vkp + c * vkq; }
      }
    }
    const idx = [...Array(n).keys()].sort((i, j) => a[j][j] - a[i][i]);
    return { values: idx.map(i => Math.max(0, a[i][i])), vectors: idx.map(i => V.map(r => r[i])) };
  }

  // PCA on standardized data (= correlation-matrix PCA).
  function pca(Z) {
    const n = Z.length, p = Z[0].length;
    const C = Array.from({ length: p }, () => Array(p).fill(0));
    for (const z of Z) for (let i = 0; i < p; i++) for (let j = 0; j < p; j++) C[i][j] += z[i] * z[j] / (n - 1);
    const { values, vectors } = jacobiEigen(C);
    // Sign convention: the largest-magnitude loading of each component is positive.
    vectors.forEach(v => { let m = 0; v.forEach(x => { if (Math.abs(x) > Math.abs(m)) m = x; }); if (m < 0) v.forEach((x, i) => (v[i] = -x)); });
    const total = sum(values) || 1;
    const scores = Z.map(z => vectors.map(v => v.reduce((s, w, i) => s + w * z[i], 0)));
    // correlation of each attribute with each PC ("structure loadings")
    const corr = vectors.map((v, k) => v.map(w => w * Math.sqrt(values[k])));
    return { values, explained: values.map(v => v / total), loadings: vectors, corr, scores, cov: C };
  }

  // ---------- k-means (k-means++ init, many restarts) ----------
  function kmeans(X, k, opts = {}) {
    const restarts = opts.restarts || 100, rand = rng(opts.seed || 20261206);
    const n = X.length, p = X[0].length;
    let best = null;
    for (let r = 0; r < restarts; r++) {
      const cents = [X[Math.floor(rand() * n)].slice()];
      while (cents.length < k) {
        const D = X.map(x => Math.min(...cents.map(c => sqDist(x, c))));
        const tot = sum(D);
        if (tot === 0) { cents.push(X[Math.floor(rand() * n)].slice()); continue; }
        let u = rand() * tot, i = 0;
        while (u > D[i] && i < n - 1) { u -= D[i]; i++; }
        cents.push(X[i].slice());
      }
      let labels = Array(n).fill(-1);
      for (let it = 0; it < 300; it++) {
        const nl = X.map(x => { let bi = 0, bd = Infinity; cents.forEach((c, ci) => { const d = sqDist(x, c); if (d < bd) { bd = d; bi = ci; } }); return bi; });
        const changed = nl.some((l, i) => l !== labels[i]);
        labels = nl;
        for (let c = 0; c < k; c++) {
          const members = X.filter((_, i) => labels[i] === c);
          if (members.length) for (let j = 0; j < p; j++) cents[c][j] = mean(members.map(m => m[j]));
          else { // empty cluster: re-seed at the point farthest from its centroid
            let fi = 0, fd = -1; X.forEach((x, i) => { const d = sqDist(x, cents[labels[i]]); if (d > fd) { fd = d; fi = i; } });
            cents[c] = X[fi].slice(); labels[fi] = c;
          }
        }
        if (!changed) break;
      }
      const sse = sum(X.map((x, i) => sqDist(x, cents[labels[i]])));
      if (new Set(labels).size === k && (!best || sse < best.sse - 1e-12)) best = { labels: labels.slice(), centroids: cents.map(c => c.slice()), sse };
    }
    return canonical(best || { labels: Array(n).fill(0), centroids: [X[0]], sse: 0 }, X);
  }

  // Renumber groups so group 1 is the largest (ties: lowest first index).
  function canonical(res, X) {
    const k = res.centroids.length;
    const counts = Array(k).fill(0); res.labels.forEach(l => counts[l]++);
    const first = Array(k).fill(Infinity); res.labels.forEach((l, i) => { if (i < first[l]) first[l] = i; });
    const order = [...Array(k).keys()].sort((a, b) => counts[b] - counts[a] || first[a] - first[b]);
    const map = {}; order.forEach((old, nw) => (map[old] = nw));
    return { labels: res.labels.map(l => map[l]), centroids: order.map(o => res.centroids[o]), sse: res.sse };
  }

  // ---------- silhouette ----------
  function silhouette(X, labels) {
    const n = X.length, k = Math.max(...labels) + 1;
    const D = X.map(a => X.map(b => dist(a, b)));
    const s = X.map((_, i) => {
      const own = labels[i];
      const sizeOwn = labels.filter(l => l === own).length;
      if (sizeOwn <= 1) return 0;
      const a = sum(D[i].filter((_, j) => j !== i && labels[j] === own)) / (sizeOwn - 1);
      let b = Infinity;
      for (let c = 0; c < k; c++) if (c !== own) {
        const idx = labels.map((l, j) => (l === c ? j : -1)).filter(j => j >= 0);
        if (idx.length) b = Math.min(b, mean(idx.map(j => D[i][j])));
      }
      return (b - a) / Math.max(a, b);
    });
    return { values: s, mean: mean(s) };
  }

  // ---------- Ward hierarchical clustering (cross-check) ----------
  function ward(X) {
    const n = X.length;
    let clusters = X.map((_, i) => ({ id: i, members: [i], size: 1 }));
    // Lance–Williams on squared Euclidean distances (Ward.D2)
    const D = new Map();
    const key = (a, b) => (a < b ? a + ',' + b : b + ',' + a);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) D.set(key(i, j), sqDist(X[i], X[j]));
    const merges = []; let next = n;
    while (clusters.length > 1) {
      let bi = 0, bj = 1, bd = Infinity;
      for (let i = 0; i < clusters.length; i++) for (let j = i + 1; j < clusters.length; j++) {
        const d = D.get(key(clusters[i].id, clusters[j].id));
        if (d < bd) { bd = d; bi = i; bj = j; }
      }
      const A = clusters[bi], B = clusters[bj];
      const M = { id: next++, members: A.members.concat(B.members), size: A.size + B.size };
      for (const C of clusters) {
        if (C === A || C === B) continue;
        const dac = D.get(key(A.id, C.id)), dbc = D.get(key(B.id, C.id)), dab = bd;
        const t = A.size + B.size + C.size;
        D.set(key(M.id, C.id), ((A.size + C.size) * dac + (B.size + C.size) * dbc - C.size * dab) / t);
      }
      merges.push({ a: A, b: B, height: Math.sqrt(bd), merged: M });
      clusters = clusters.filter(c => c !== A && c !== B); clusters.push(M);
    }
    return merges;
  }
  function cutWard(merges, n, k) {
    // replay merges until n - k merges done
    const labelOf = Array.from({ length: n }, (_, i) => i);
    const groups = new Map(); for (let i = 0; i < n; i++) groups.set(i, [i]);
    for (let m = 0; m < n - k; m++) {
      const { a, b, merged } = merges[m];
      groups.set(merged.id, groups.get(a.id).concat(groups.get(b.id)));
      groups.delete(a.id); groups.delete(b.id);
    }
    let g = 0; for (const members of groups.values()) { members.forEach(i => (labelOf[i] = g)); g++; }
    return labelOf;
  }

  // ---------- Adjusted Rand Index ----------
  function ari(a, b) {
    const n = a.length, choose2 = x => (x * (x - 1)) / 2;
    const ka = Math.max(...a) + 1, kb = Math.max(...b) + 1;
    const M = Array.from({ length: ka }, () => Array(kb).fill(0));
    a.forEach((x, i) => M[x][b[i]]++);
    const sumComb = sum(M.flat().map(choose2));
    const rowsC = sum(M.map(r => choose2(sum(r))));
    const colsC = sum([...Array(kb).keys()].map(j => choose2(sum(M.map(r => r[j])))));
    const expected = (rowsC * colsC) / choose2(n);
    const maxI = (rowsC + colsC) / 2;
    return maxI === expected ? 1 : (sumComb - expected) / (maxI - expected);
  }

  // ---------- full analysis ----------
  // rows: [{name, values}], attrs: [{key, label, log}], opts: {k: 'auto'|number}
  function analyze(rows, attrs, opts = {}) {
    const n = rows.length, p = attrs.length;
    if (n < 4) throw new Error('Need at least 4 competitors to find groups.');
    if (p < 2) throw new Error('Need at least 2 attributes.');
    const prep = prepare(rows, attrs);
    const Z = prep.Z;
    const pc = pca(Z);
    const kMax = Math.max(2, Math.min(8, Math.floor(n / 2)));
    const byK = [];
    for (let k = 2; k <= kMax; k++) {
      const km = kmeans(Z, k, { restarts: opts.restarts || 100 });
      const sil = silhouette(Z, km.labels);
      byK.push({ k, sse: km.sse, silhouette: sil.mean, km, sil });
    }
    const bestK = byK.reduce((b, r) => (r.silhouette > b.silhouette + 1e-9 ? r : b), byK[0]).k;
    const k = opts.k && opts.k !== 'auto' ? Math.min(Math.max(2, +opts.k), kMax) : bestK;
    const chosen = byK.find(r => r.k === k);
    const labels = chosen.km.labels;

    // Cross-checks
    const merges = ward(Z);
    const wardLabels = cutWard(merges, n, k);
    const wardARI = ari(labels, wardLabels);
    const pcOnly = kmeans(pc.scores.map(s => s.slice(0, 2)), k, { restarts: 60 });
    const pcOnlyARI = ari(labels, pcOnly.labels);

    // Leave-one-attribute-out: how much does each attribute drive the grouping?
    const dropOne = p > 2 ? attrs.map((a, j) => {
      const Zj = Z.map(z => z.filter((_, jj) => jj !== j));
      const kmj = kmeans(Zj, k, { restarts: 40 });
      return { key: a.key, label: a.label, ari: ari(labels, kmj.labels) };
    }) : [];

    // Bootstrap co-assignment: resample competitors 200x, recluster, record how
    // often each pair lands in the same group when both are drawn.
    const B = opts.bootstrap ?? 200, rand = rng(7);
    const together = Array.from({ length: n }, () => Array(n).fill(0));
    const drawn = Array.from({ length: n }, () => Array(n).fill(0));
    for (let b = 0; b < B; b++) {
      const idx = Array.from({ length: n }, () => Math.floor(rand() * n));
      const uniq = [...new Set(idx)];
      if (uniq.length <= k) continue;
      const kmb = kmeans(uniq.map(i => Z[i]), k, { restarts: 10, seed: 1000 + b });
      for (let x = 0; x < uniq.length; x++) for (let y = 0; y < uniq.length; y++) {
        drawn[uniq[x]][uniq[y]]++;
        if (kmb.labels[x] === kmb.labels[y]) together[uniq[x]][uniq[y]]++;
      }
    }
    const coAssign = together.map((r, i) => r.map((t, j) => (drawn[i][j] ? t / drawn[i][j] : null)));
    // Stability of each competitor: mean co-assignment with its own group mates
    const stability = rows.map((_, i) => {
      const mates = labels.map((l, j) => (l === labels[i] && j !== i ? j : -1)).filter(j => j >= 0);
      const vals = mates.map(j => coAssign[i][j]).filter(v => v !== null);
      return vals.length ? mean(vals) : null;
    });
    // Group stability: mean pairwise co-assignment inside each group
    const groupStability = [...Array(k).keys()].map(g => {
      const m = labels.map((l, i) => (l === g ? i : -1)).filter(i => i >= 0);
      const vals = [];
      for (let a = 0; a < m.length; a++) for (let b2 = a + 1; b2 < m.length; b2++) if (coAssign[m[a]][m[b2]] !== null) vals.push(coAssign[m[a]][m[b2]]);
      return vals.length ? mean(vals) : null;
    });

    // Group profiles in z-units (centroids) and raw medians
    const profiles = [...Array(k).keys()].map(g => {
      const members = labels.map((l, i) => (l === g ? i : -1)).filter(i => i >= 0);
      const zMeans = attrs.map((_, j) => mean(members.map(i => Z[i][j])));
      const rawMedians = attrs.map((_, j) => { const v = members.map(i => prep.raw[i][j]).filter(x => x !== null); return v.length ? median(v) : null; });
      return { group: g, members, zMeans, rawMedians };
    });

    // Nearest neighbour of each competitor in full standardized space
    const nearest = Z.map((z, i) => {
      let bi = -1, bd = Infinity; Z.forEach((w, j) => { if (j !== i) { const d = dist(z, w); if (d < bd) { bd = d; bi = j; } } });
      return { index: bi, distance: bd };
    });

    // Share of each competitor's standardized variance that the 2-D map shows
    const mapFidelity = Z.map((z, i) => {
      const tot = sum(z.map(v => v * v));
      const shown = pc.scores[i][0] ** 2 + (pc.scores[i][1] ?? 0) ** 2;
      return tot ? shown / tot : 1;
    });

    const skew = attrs.map((a, j) => skewness(prep.raw.map(x => x[j]).filter(v => v !== null)));

    return { n, p, k, bestK, kMax, byK, labels, silhouette: chosen.sil, pca: pc, prep, wardLabels, wardARI, pcOnlyARI, dropOne, coAssign, stability, groupStability, profiles, nearest, mapFidelity, skew, merges };
  }

  const api = { analyze, prepare, pca, kmeans, silhouette, ward, cutWard, ari, skewness, rng, mean, median, sd };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.CMTStats = api;
})(typeof window !== 'undefined' ? window : globalThis);
