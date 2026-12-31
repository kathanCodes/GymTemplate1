# Setup

How to run, configure, test and deploy the FORGE gym website template.

## Requirements

| Tool    | Version                                             |
| ------- | --------------------------------------------------- |
| Node.js | 20.19 or newer (CI uses 24)                         |
| npm     | 10 or newer                                         |
| Browser | Chromium for the end-to-end tests (installed below) |

## Install

```bash
git clone https://github.com/kathanCodes/GymTemplate1.git
cd GymTemplate1
npm install
```

## Environment variables (optional)

| Variable                | Purpose                                                                                       | Default                                  |
| ----------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `VITE_SITE_URL`         | Public URL, used for the canonical link and Open Graph tags                                   | `https://template-2-nu-snowy.vercel.app` |
| `VITE_CONTACT_ENDPOINT` | Form endpoint for the free-trial form (for example a free Formspree form). Receives JSON POST | none: the form opens an e-mail instead   |

Copy `.env.example` to `.env.local` to set them locally. On Vercel, add them under **Project → Settings → Environment Variables** and redeploy. If your form service is not Formspree, add its origin to `connect-src` in `vercel.json`.

## Run

```bash
npm run dev        # development server on http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve dist/ on http://localhost:4173 with the production security headers
```

## Scripts

| Script                 | What it does                                          |
| ---------------------- | ----------------------------------------------------- |
| `npm run dev`          | Vite development server                               |
| `npm run build`        | Production build                                      |
| `npm run preview`      | Serve the build with the headers from `vercel.json`   |
| `npm run lint`         | ESLint                                                |
| `npm run format`       | Prettier (write)                                      |
| `npm run format:check` | Prettier (check only)                                 |
| `npm test`             | Unit tests for `src/lib` and `src/content.js`         |
| `npm run test:e2e`     | Playwright browser tests (builds and serves the site) |
| `npm run check`        | Lint, format check, unit tests and build              |

## Tests

```bash
npm test                              # unit tests, under a second
npx playwright install chromium       # first time only
npm run test:e2e                      # desktop Chrome + Pixel 7
npx playwright show-report            # after a failure
```

The browser tests need no network. A test fails if the page requests images or video from another host, logs a console error or breaks the Content-Security-Policy.

## Re-branding

- **Copy:** edit `src/content.js`: club name and notice, navigation, hero scenes, classes, plans and prices, clubs, contact details.
- **Colours:** the accent `#DFFF00` and the tape colours are in `src/content.js` and `src/index.css`.
- **Video:** keep clips short, silent and around 720p, for example:
  `ffmpeg -ss 2 -t 8 -i in.mp4 -an -vf "scale=1280:-2,fps=25" -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart scene-1.mp4`
  Also export a poster frame as WebP with the same name.
- **Photos:** WebP, about 1400 px wide for large cards and 640 px for the collage.
- **Metadata:** title, description and Open Graph tags are in `index.html`, and the social image is `public/og-image.jpg`. Update the URLs in `public/robots.txt` and `public/sitemap.xml` too.

## Deployment

The Vercel project `template-2` (free Hobby plan) is linked to this repository:

- Pushes to `main` deploy to production at https://template-2-nu-snowy.vercel.app.
- Other branches get preview deployments, which are visible only to the logged-in owner.

The build works on any static host; copy the headers from `vercel.json` into that host's configuration.

## Troubleshooting

| Problem                                            | Fix                                                                                 |
| -------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `Executable doesn't exist … chrome-headless-shell` | `npx playwright install chromium`                                                   |
| `Found another Vite preview process`               | Stop the other `vite preview` for this folder; outside CI the tests reuse port 4173 |
| The tape intro doesn't play                        | It plays once per tab session, and never when the OS asks for reduced motion.       |
| The hero video is still                            | It stops off-screen, in background tabs, when paused and for reduced motion.        |
| The form opens my e-mail app                       | That is the fallback; set `VITE_CONTACT_ENDPOINT` to post to a form service.        |
