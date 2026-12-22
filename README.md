# Smile Up Dental Clinic: Ranibarichowk, Samakhusi, Kathmandu, Nepal

The clinic's link page: the page people land on when they scan the clinic's QR code. It has one-tap buttons for WhatsApp and phone, the clinic's email, links to Facebook, Instagram and TikTok, the clinic's Google Maps location, and the latest TikTok videos.

The header follows the clinic's printed logo: the cartoon tooth, "SMILE UP" with a toothbrush for the U, "DENTAL CLINIC" and the tagline "... your smile, our concern", on a sky-blue background. The page has a light and a dark mode.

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
| Clinic details for search engines: address, phone, email, map pin, profiles | [`src/site.js`](src/site.js) |
| Page title, description and link-preview text | [`index.html`](index.html) |
| Layout, headings, the header's email and the About text | [`src/App.jsx`](src/App.jsx) |
| Logo colours, fonts and the dark-mode colours | [`src/index.css`](src/index.css) |

When the phone number, address or social profiles change, update them in `links.js`, `site.js` **and** `index.html`. The address and email also appear in the header, About text and footer in `App.jsx`.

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
  logo-tooth.png        The cartoon tooth from the clinic's logo, shown at the top of the page
  logo-brush-u.png      The toothbrush "U" from the logo, used in the "SMILE UP" heading
  og-image.jpg          Preview image for links shared on WhatsApp, Facebook, etc.
  apple-touch-icon.png  iPhone home-screen icon
  favicon.svg           Browser tab icon
  sitemap.xml           For Google Search Console
src/
  App.jsx               The page
  LatestPosts.jsx       "Latest from us" tabs (TikTok, map); load only when tapped
  ShareCard.jsx         "Share us" card: QR code, share, copy link, download
  ThemeToggle.jsx       Light/dark mode button
  index.css             Fonts, logo colours, animations, dark-mode colours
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

## Logo, fonts and colours

The header recreates the clinic's printed logo with real text, so search engines and screen readers read "Smile Up Dental Clinic":

| Part | Font | Colour (light / dark mode) |
|---|---|---|
| SMILE UP | Audiowide | pink `#c80e62` / `#ec4f95` |
| DENTAL CLINIC, section headings | Arvo | blue `#00a3e4` / `#38bdf8` |
| ... your smile, our concern | Rubik ExtraBold Italic | red `#b61213` / `#f87171` |

The fonts are close matches to the printed logo, not the original typefaces. They come from the `@fontsource` npm packages and are served with the site, not loaded from Google Fonts. The colours are the `--color-brand-*` variables in `src/index.css` and are used in classes such as `text-brand-pink`.

## Dark mode

The page starts in the visitor's device setting (light or dark). The sun/moon button at the top right switches modes, and the choice is saved in the browser (`localStorage`, key `theme`) for later visits.

- Dark mode is the `dark` class on `<html>`. Style it with Tailwind's `dark:` prefix, for example `bg-white dark:bg-slate-900`.
- A small script in the `<head>` of `index.html` applies the saved choice before the page appears, so it never flashes the wrong colours. `src/ThemeToggle.jsx` holds the button. The browser-bar colours (`#6fcbf6` light, `#0b4f74` dark) appear in both files, so change them in both.
- Visitors with JavaScript turned off always see light mode.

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
