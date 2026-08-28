# MEDAD Café — Website

A one-page marketing site for MEDAD Café, built with React, TypeScript, Vite and Tailwind CSS.

## Sections

- **Hero** — full-bleed storefront photo, name, tagline, CTAs
- **About** — story blurb with two interior photos
- **Menu** — tabbed placeholder menu (`src/data/menu.ts`) — swap in your real items, descriptions and prices
- **Gallery** — grid of café photos
- **Visit** — address, hours, contact info and an embedded map
- **Header / Footer**

## Getting started

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check and build for production into dist/
npm run preview   # preview the production build locally
npm run lint       # run oxlint
```

## Customizing

- **Menu items & prices** — edit `src/data/menu.ts`. Prices were left out since none were provided; add a `price` field to `MenuItem` and render it in `src/components/Menu.tsx` if you'd like to show them.
- **Photos** — replace the files in `src/assets/` (keep the same filenames, or update the `import` paths in the component files under `src/components/`).
- **Contact info / hours / map** — edit `src/components/Visit.tsx`. The map is a Google Maps embed searching "Al Olaisha, Riyadh, Saudi Arabia" — replace the `src` URL with your exact address or coordinates for a precise pin.
- **Colors & fonts** — the palette (`espresso`, `pine`, `sand`) and fonts (Cormorant Garamond / Jost) are defined in `tailwind.config.js`.
- **Social links** — update the `href="#"` placeholders in `src/components/Visit.tsx`.

## Deploying

The build output in `dist/` after `npm run build` is a static site — it can be deployed to Vercel, Netlify, GitHub Pages, or any static host.
