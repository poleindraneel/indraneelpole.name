# indraneelpole.name — personal site

Portfolio for **Indraneel Pole** — Software Solutions Architect (daenet), Visiting
Lecturer in Machine Learning (Frankfurt UAS), and PhD candidate in AI & ML
(University of Plymouth). Also home to his writing in English (AI / engineering)
and Marathi (अनुदिनी — culture, politics, philosophy, technology).

It's a **static site** — plain HTML, CSS and a little vanilla JavaScript. No build
step, no framework, no dependencies. It deploys anywhere.

## Structure

```
index.html          Main page
404.html            Not-found page
css/styles.css      All styles + design tokens (:root)
js/data.js          ← ALL content lives here (edit this to update the site)
js/main.js          Renders data.js into the page + interactions
img/                Portrait + favicon art
media/              Talk / conference photos
tools/fetch-feeds.mjs   Optional: refresh the Writing lists from RSS
```

## Run locally

Any static file server works. For example:

```bash
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then open <http://localhost:8000>.

## Editing content

Everything the page shows comes from **`js/data.js`** — profile, experience,
research, education, skills, talks and the writing lists. Edit that one file and
refresh; there is nothing to compile.

### Auto-refresh the Writing section

`js/data.js` ships with a hand-curated list of posts. To pull the latest instead:

```bash
node tools/fetch-feeds.mjs
```

It fetches Medium, developers.de and Substack RSS and rewrites only the
`writing:` block in `data.js`. Requires Node 18+ (built-in `fetch`), no installs.

> Fetching RSS in the browser is blocked by CORS, which is why this runs at
> author-time (or in CI) rather than on page load.

To keep it fresh automatically, run it on a schedule in CI (e.g. a GitHub Action
or Azure DevOps pipeline on a weekly `cron`) and commit the changed `data.js`.

## Deploy

Push the folder as-is to any static host:

- **Azure Static Web Apps** — app location `/`, no build command, output `/`.
- **GitHub Pages** — serve from the repo root (or `/docs`).
- **Netlify / Vercel / Cloudflare Pages** — no build command; publish directory `.`.

Point the `indraneelpole.name` domain at whichever host you choose.

## Design notes

- **Palette** — deep indigo ink with a dual accent: **saffron** for the cultural /
  Marathi side, **teal** for the technical / AI side. The Writing tabs switch the
  live accent so colour signals which world you're reading.
- **Type** — Fraunces (display), Inter (body), JetBrains Mono (labels/data),
  Tiro Devanagari Marathi (मराठी), loaded from Google Fonts.
- Responsive to mobile, keyboard-navigable, honours `prefers-reduced-motion`.
```
