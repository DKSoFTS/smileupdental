# Smile Up Dental Clinic: Ranibari Chowk, Samakhusi, Kathmandu, Nepal

The clinic's link page: the page people land on when they scan the clinic's QR code. It has one-tap buttons for WhatsApp and phone, links to Facebook, Instagram and TikTok, the clinic's Google Maps location, and the latest TikTok videos.

| | |
|---|---|
| **Live site** | https://dksofts.github.io/smileupdental/ |
| **Short link** | https://dpk.li/aRv1rQ (redirects to the live site) |
| **QR code** | https://dksofts.github.io/smileupdental/qr-code.png (full size, for printing) |

<p align="center">
  <a href="https://dksofts.github.io/smileupdental/qr-code.png">
    <img src="public/qr-code-small.png" alt="QR code for the Smile Up Dental Clinic page" width="220" />
  </a>
</p>

The QR code contains the short link `https://dpk.li/aRv1rQ`, which redirects to the live site. The site's address must stay `dksofts.github.io/smileupdental/` (or the short link must be updated) so printed codes keep working.

The same QR code appears at the bottom of the page, under **Share us**. There, visitors can open their phone's share sheet, copy the link, or download the QR code.

## Editing the page

Most changes need only these files:

| To change | Edit |
|---|---|
| Buttons and links: WhatsApp, phone, social profiles, map card | [`src/links.js`](src/links.js) |
| The "Latest from us" tabs: TikTok username, map search, Facebook Page | `embeds` in [`src/links.js`](src/links.js) |
| Clinic details for search engines: address, phone, map pin, profiles | [`src/site.js`](src/site.js) |
| Page title, description and link-preview text | [`index.html`](index.html) |
| Layout, headings and the About text | [`src/App.jsx`](src/App.jsx) |

When the phone number, address or social profiles change, update them in `links.js`, `site.js` **and** `index.html`.

## Development

Built with React 19, Vite and Tailwind CSS 4. Needs Node.js 22 or newer.

```sh
npm install
npm run dev        # dev server at http://localhost:5173/smileupdental/
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

To try it on a phone, run `npx vite --host` and open the "Network" address it prints on a phone that's on the same Wi-Fi.

### Project layout

```
index.html              Page shell: title, meta tags, link previews
public/                 Copied as-is into the build
  qr-code.png           Full-size black QR code for printing (linked from print materials; keep this path)
  qr-code-color.png     QR code in the site's colours (1200 px), offered by the page's download button
  qr-code-small.png     Small coloured copy shown on the page
  og-image.jpg          Preview image for links shared on WhatsApp, Facebook, etc.
  apple-touch-icon.png  iPhone home-screen icon
  favicon.svg           Browser tab icon
  sitemap.xml           For Google Search Console
src/
  App.jsx               The page
  LatestPosts.jsx       "Latest from us" tabs (TikTok, map); load only when tapped
  ShareCard.jsx         "Share us" card: QR code, share, copy link, download
  links.js              All buttons and links
  site.js               Clinic details and schema.org structured data
  entry-server.jsx      Renders the page to HTML at build time
  main.jsx              Browser entry point
scripts/prerender.mjs   Writes the rendered HTML into dist/index.html
```

## How the build works

`npm run build` runs three steps:

1. `vite build` builds the site into `dist/`.
2. `vite build --ssr src/entry-server.jsx --outDir dist-ssr` builds a Node version of the page.
3. `node scripts/prerender.mjs` renders the page to HTML and writes it, along with the structured data, into `dist/index.html`.

The published HTML already contains the whole page, so search engines and link previews see it without running JavaScript. In the browser, React then attaches to that HTML (`hydrateRoot` in `src/main.jsx`) to make the buttons and tabs work.

Code that only works in a browser (`window`, `navigator`, screen sizes) must run inside `useEffect` or an event handler, never while a component renders.

## Deployment

Every push to `main` builds and deploys through GitHub Actions ([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)). You can also run it from the **Actions** tab with **Run workflow**.

In the repo's **Settings → Pages**, **Source** must be **GitHub Actions**. If it's set to "Deploy from a branch", GitHub publishes the raw source files and the live site breaks.

## SEO

- The page is pre-rendered (see above) and includes schema.org `Dentist` structured data from `src/site.js`.
- `index.html` has the title, description, canonical URL, location tags and link-preview tags.
- To get the site indexed faster: add `https://dksofts.github.io/smileupdental/` as a URL-prefix property in [Google Search Console](https://search.google.com/search-console), verify it with the HTML-tag method (paste the tag into `index.html` and deploy), then submit `sitemap.xml`.
- The clinic's Google business listing matters most for local searches. Keep it up to date, with its website set to this site.

## Known limitations

- **Facebook feed:** turned off. Facebook's Page Plugin showed only the Page header, not its posts, when tested in December 2026. To try it again, set `facebookPageUrl` in `src/links.js`.
- **Google search page:** the `share.google` link can't be shown inside the page because Google blocks embedding. The map tab uses a Google Maps embed instead.
- **TikTok:** the tab loads TikTok's profile embed page (`tiktok.com/embed/@username`) directly, because TikTok's `embed.js` loader failed on some networks. If TikTok changes that address, the tab needs updating.
