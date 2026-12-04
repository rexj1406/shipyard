# ShipYard

A product-catalog storefront built with Next.js (App Router) and TypeScript.

- Live site: https://rexj1406.github.io/shipyard/
- Lighthouse Performance: 97 (mobile, Lighthouse 13.7.0, live home page, 2026-12-04)

![Lighthouse report for the live home page](docs/lighthouse.png)

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000/shipyard/.

`npm run build` writes the static site to `out/`.

## What it does

Browse a product grid and open a detail page for each product.

- `next/image`, `next/font`, a lazy-loaded reviews panel (sample data) and per-page metadata.
- Loading, error and not-found states.
- Deployed to GitHub Pages by `.github/workflows/deploy.yml`.
