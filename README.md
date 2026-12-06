# Rival Radar

*See who you really compete with.* (Formerly "Strategic Group Finder".)

**Live tool:** https://uncleclaudesnephew.github.io/competitor-mapping-tool/

Pick an industry from the dropdown (or paste your own), and the tool finds the strategic groups instead of assuming them:

1. Skewed attributes are log-transformed, then every attribute is standardized (z-scores).
2. **PCA** on the correlation matrix picks the two map axes (the directions of greatest variation).
3. **k-means** (k-means++ starts, 100 restarts) finds the groups using *all* attributes; k is chosen by mean silhouette unless you override it.
4. Robustness checks: Ward hierarchical clustering agreement (adjusted Rand index), 200 bootstrap resamples for group stability, leave-one-attribute-out sensitivity, and borderline members (negative silhouette).

Everything runs client-side in plain JavaScript with no dependencies and no login. Competitors and industries you add are stored only in your browser (localStorage), and you can export any industry as CSV.

## Files
- `index.html`, `css/style.css`: page
- `js/stats.js`: standardization, PCA (Jacobi eigen-decomposition), k-means, silhouette, Ward, ARI, bootstrap
- `js/app.js`: UI, map, charts, manual add, CSV import/export
- `data/*.js`: one file per preloaded industry, each value with its source URL

## Add a preloaded industry
Create `data/<id>.js` calling `CMT.register({...})` (see `data/registry.js` for the shape) and add a `<script>` tag in `index.html`.
