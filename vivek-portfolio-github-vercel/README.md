# Vivek Ghode, Product Designer portfolio

Live at https://vivekdesign.vercel.app. Plain static HTML, CSS and JS, no build step.
Vercel serves the `dist` folder. Every push to `main` deploys.

- `dist/index.html`: home
- `dist/redsling.html`, `dist/crickeroo.html`: case studies
- `dist/prototype/`: the live RedSling Builder prototype (`logic.js` holds its state and copy, `react.js` is React 18.3.1, MIT licence)
- `dist/site.css`: shared styles, with colour, type and spacing tokens at the top
- `dist/site.js`: shared behaviour
- `dist/assets/`: images. Add `avatar.jpg` to replace the VG monogram

Run locally: `npx serve dist`
