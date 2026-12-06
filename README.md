# Seasoning Strategic Group Finder

Live tool: https://blagodaryamnogo.github.io/competitor-mapping-tool/

Finds strategic groups among 16 US salt and seasoning brands. Instead of drawing price-vs-quality axes by hand, it uses PCA to pick the two axes that explain the most variance and k-means (k chosen by silhouette) to find groups. Everything runs client-side in plain JavaScript.

- `data.js`: attributes for each brand, with a source URL and note for every value
- `analysis.js`: standardization, PCA (Jacobi eigen-decomposition), k-means++ and silhouette
- `app.js` / `index.html`: interactive map, groups, loadings and sourced attribute table
