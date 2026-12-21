# Smile Up Dental, Ranibari, Samakhusi, Kathmandu, Nepal

Link-in-bio page for Smile Up Dental Clinic — the landing page for the clinic's QR code.

- Live: https://dksofts.github.io/smileupdental/
- Short link: https://dpk.li/aRv1rQ
- QR code: https://dksofts.github.io/smileupdental/qr-code.png

## Development

Built with React, Vite and Tailwind CSS.

```sh
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Links live in [`src/links.js`](src/links.js) — edit that list to add, remove or reorder buttons.

## Deployment

Every push to `main` builds and deploys via GitHub Actions (`.github/workflows/deploy.yml`).
In the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.

## SEO

- `npm run build` pre-renders the page into `dist/index.html` (`scripts/prerender.mjs`), so crawlers and link previews see the full content without JavaScript.
- Structured data (schema.org `Dentist`: address, phone, map pin, social profiles) is generated from [`src/site.js`](src/site.js). Keep it, the meta tags in `index.html`, and [`src/links.js`](src/links.js) in step.
- Share preview image: `public/og-image.jpg` (1200×630). Sitemap: `public/sitemap.xml`.

To get indexed: add `https://dksofts.github.io/smileupdental/` as a URL-prefix property in [Google Search Console](https://search.google.com/search-console), verify with the HTML-tag method (paste the tag into `index.html` and deploy), then submit `sitemap.xml`.
