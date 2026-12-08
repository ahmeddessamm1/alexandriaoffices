# alexandriaoffices.com

Independent bilingual (English / Egyptian Arabic) guide to offices, serviced and virtual offices, leases and company setup in Alexandria, Egypt.

- **Stack:** [Astro](https://astro.build) static site → Cloudflare Pages
- **Content:** `src/content/guides/{en,ar}/*.md` — each guide has an EN and AR version sharing the same `key`

- **Settings:** `src/site.config.ts` (Google Analytics ID, form key, contact email)

## Commands

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Local dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |

## Deploy (Cloudflare Pages)

Build command `npm run build`, output directory `dist`, Node 22.

## Editorial rules

Every factual claim must link to a source in the guide's `sources` frontmatter. Prefer official sources (GAFI, Official Gazette), then established law firms and news outlets. When sources disagree, say so and give the range. Guides are general information, not legal advice.

## Brand assets

`node scripts/make-brand-assets.mjs` regenerates `favicon.svg`, the PNG icons, `og-default.png` and the manifest.
The share image text uses IBM Plex Sans Arabic, so install it as a system font first (convert the Fontsource woff2
files to TTF with fontTools and copy them to `~/.fonts`). Brand colours: harbour blue `#1f4f8f`, ink `#111418`,
concrete plane `#e8e8e3`, rules `#d6d6d0`.
