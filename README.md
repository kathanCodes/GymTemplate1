# FORGE · Gym & Athletic Club Website Template

> **This template has moved.** It is now the [`gym-forge`](https://github.com/kathanCodes/UI_templates-/tree/main/gym-forge) folder of [UI Templates](https://github.com/kathanCodes/UI_templates-), with its full history. The live demo is at https://kathan-forge-gym.vercel.app, and the old demo address redirects there. This repository is kept for reference and is no longer updated.

[![CI](https://github.com/kathanCodes/GymTemplate1/actions/workflows/ci.yml/badge.svg)](https://github.com/kathanCodes/GymTemplate1/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-vercel-black?logo=vercel)](https://template-2-nu-snowy.vercel.app)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)
![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-1d6b3a)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A loud, high-energy single-page website template for a gym or athletic club. It has a "caution tape" intro, a video hero framed by scrolling coloured tapes, a photo collage, a rolling weight plate, facilities, a class carousel, membership pricing with a monthly/annual switch, club locations and a "book a free trial" form.

> **Fictional content.** FORGE Athletic Club, its clubs, prices and figures are invented to demonstrate the template. Replace them in `src/content.js` before using the site for a real business.

**Live demo:** https://template-2-nu-snowy.vercel.app

## Features

- **Video hero:** five short, silent, self-hosted clips (2.5 MB in total) that rotate every eight seconds between two coloured marquee tapes. A pause button stops the video and the tapes (WCAG 2.2.2). Rotation stops when the hero is off-screen or the tab is hidden.
- **Motion that respects people:** the intro plays once per session and never for reduced motion. With reduced motion, the video, particles, glitch effect and rolling plate are all off.
- **Navigation:** a fixed header with section links, a "Free trial" call to action, and a full-screen mobile menu built as a modal dialog (focus trap, Escape, focus return). Deep links such as `/#memberships` work on first load.
- **Memberships:** a monthly/annual switch (`aria-pressed`) with correctly formatted prices and the annual saving. Each plan's button pre-selects that plan in the trial form.
- **Free-trial form:** labelled fields, inline errors linked with `aria-describedby`, focus moves to the first error, and a status message for screen readers. It posts to a form service such as Formspree when `VITE_CONTACT_ENDPOINT` is set; otherwise it opens a pre-filled e-mail.
- **Classes carousel:** native horizontal scrolling with snap points (swipe, trackpad or keyboard) plus previous/next buttons.
- **Club locations:** real buttons, so you can switch clubs with a keyboard, a click or a hover.
- **Accessible:** WCAG 2.2 AA verified with axe, skip link, visible focus, one `h1`, labelled sections, alt text, and no hover-only content.
- **Secure and fast:** strict Content-Security-Policy and security headers, no third-party requests, and long-lived caching for hashed assets and media.

## Tech stack

| Layer   | Choice                                                       |
| ------- | ------------------------------------------------------------ |
| UI      | React 19 · Tailwind CSS 4 · Framer Motion 12 · lucide-react  |
| Build   | Vite 8                                                       |
| Quality | ESLint 10 · Prettier 3 · Node test runner · Playwright · axe |
| CI / CD | GitHub Actions · Vercel (Hobby, free)                        |

## Architecture

```mermaid
flowchart TB
  C[src/content.js<br/>all copy and media paths] --> App
  App[App: intro once per session, reduced motion, deep links, selected plan] --> P[Preloader]
  App --> HD[Header + mobile menu dialog] --> UD[hooks/useDialog]
  App --> H[Hero] & S[Senses] & CC[ClubCollage] & E[Ethos] & FA[Facilities] & CL[Classes] & M[Memberships] & CB[Clubs] & J[Join form] & F[Footer]
  App --> FP[FloatingPlate]
  H --> IV[hooks/useInView<br/>pause off-screen]
  M --> PR[lib/pricing.js]
  J --> JF[lib/joinForm.js<br/>validation, mailto]
  M -- plan id --> J
```

## Quick start

```bash
npm install
npm run dev          # http://localhost:5173
```

[SETUP.md](SETUP.md) has the full instructions: requirements, environment variables, tests, re-branding and deployment.

## Project structure

```
├── public/
│   ├── media/           hero clips + posters, photos (MP4 / WebP)
│   ├── favicon.svg, og-image.jpg, robots.txt, sitemap.xml
├── src/
│   ├── components/      one component per section
│   ├── hooks/           useDialog, useInView, useReducedMotion, useHashScroll
│   ├── lib/             pricing.js, joinForm.js (pure, unit-tested)
│   ├── content.js       all copy
│   └── App.jsx
├── tests/
│   ├── unit/            node:test tests for pricing, the form and content integrity
│   └── e2e/             Playwright: behaviour, layout, motion, forms, axe
├── prototypes/          earlier experiments, not part of the site (see its README)
├── docs/REPORT.md       audit and engineering report
└── vercel.json          caching and security headers
```

## Testing

```bash
npm run check        # lint + format check + unit tests + build
npm run test:e2e     # Playwright on desktop Chrome and Pixel 7
```

## Deployment

The site deploys to Vercel's free Hobby plan as a static build. Pushes to `main` go to production at https://template-2-nu-snowy.vercel.app. Details are in [SETUP.md](SETUP.md#deployment).

## Roadmap

- Pre-render the page for crawlers.
- A class timetable with filtering by day and intensity.
- Self-host a display typeface to replace the system font stack.

## Documentation

- [SETUP.md](SETUP.md): how to run, configure, test and deploy.
- [docs/REPORT.md](docs/REPORT.md): features, issues found and fixed, industry expectations, test results.

## Credits and license

Code is MIT-licensed (see [LICENSE](LICENSE)). Media are re-encoded copies used under their free licences:

- Hero video: Mixkit clips 100546, 100549, 100551, 52317 and 52112 (Mixkit Stock Video Free License), trimmed to 8 s, 720p, without audio.
- Photographs: Unsplash images `photo-1534438327276-14e5300c3a48`, `photo-1571902943202-507ec2618e8f`, `photo-1540555700478-4be289fbecef`, `photo-1555597673-b21d5c935865`, `photo-1540497077202-7c8a3999166f`, `photo-1554344728-77cf90d9ed26`, `photo-1541534741688-6078c6bfb5c5` and `photo-1581009146145-b5ef050c2e1e` (Unsplash License).
- The class images and the athlete cut-out (`class-*.webp`, `athlete-curl.webp`) came with the original project and their source is not recorded. Confirm you have the rights before using them commercially, or replace them.

The people pictured are models, not members of a real club.

## Author

Kathan Zula · GitHub [@kathanCodes](https://github.com/kathanCodes)
