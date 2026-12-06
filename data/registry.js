/* Industry registry. Each data/*.js file calls CMT.register({...}).
 *
 * Industry shape:
 * {
 *   id, name, entity: 'brands' | 'chains' | ...,
 *   blurb: one-paragraph scope statement,
 *   collected: when the data was gathered,
 *   attributes: [{ key, label, short, unit, fmt, log, dimension, definition, source: {name, url} }],
 *   competitors: [{ name, url, v: {key: value}, s: {key: url | [url, note]}, note }],
 *   caveats: [strings]
 * }
 * fmt: 'money2' | 'money0' | 'int' | 'pct' | 'dec1' | 'dec2' | 'bin' | 'yn'
 * A cell's source is c.s[key] if given, else the attribute's source.
 */
(function () {
  const list = [];
  window.CMT = {
    industries: list,
    register(ind) { list.push(ind); }
  };
})();
