# Logo vector pipeline

Rebuilds every Betterway logo file in `public/brand` and the favicons in `public/` as
true vectors, traced from the master brand artwork.

1. `build_icon.py` traces the mark's silhouette and gold disc and writes `shapes.json`
   (the house is drawn from measured geometry).
2. `build_word.py` outlines the wordmark from Lato Black and Lato Bold.
3. `gen.py out` writes all SVGs (horizontal, stacked, icon, app icon, maskable, pinned tab).
4. `node raster.cjs` renders the PNG/WebP/ICO sizes listed in `jobs.json` with Playwright.

Needs Python with `potracer`, `fontTools`, `numpy` and `Pillow`, plus the master images.
