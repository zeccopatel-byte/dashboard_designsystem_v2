# Avistar Dashboard Design System v2

Static site — no build step. Open `index.html` through any web server.

```
npx serve .
```

## Structure
- `index.html` — design system documentation app
- `support.js` — page runtime
- `ds/` — library: tokens, components, patterns, cards, charts runtime (`av-charts.js`)
- `orb.js` — orb renderer
- `react/` — React + TypeScript component library generated from `ds/` (see react/README.md)
- `react-showcase/` — built component showcase (served at /react-showcase/)
- `assets/` — logo mark, wordmark, provider logos, icons, mascots, illustrations, patterns

## Deploy (Vercel)
Import this repo in Vercel → Framework preset **Other**, no build command, output directory `.`. Every push to `main` redeploys.
