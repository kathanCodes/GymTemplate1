# A Gym and Athletic-Club Website Template: Audit, Brand Safety, Performance and Accessibility Engineering

**Project report** · Kathan Zula · December 2026
Repository: `kathanCodes/GymTemplate1` · Live demo: https://template-2-nu-snowy.vercel.app

---

## Abstract

This report documents a React, Vite and Tailwind CSS single-page website template for a gym, and a structured audit of its first version against professional front-end standards. The audit found twenty-seven defects in five groups:

- **Brand safety:** the template used the name and club locations of a real gym chain.
- **Performance:** the hero hot-linked 235 MB of 1080p video from a stock-media CDN.
- **Functional:** the site had no navigation, every call to action was inert, and a sports-car photograph was labelled "Cardio Studio".
- **Accessibility:** the carousel and the location tabs needed a mouse, and facility names appeared only on hover. Auto-rotating video could not be paused and nothing respected reduced-motion preferences.
- **Engineering hygiene:** lint failed with 30 errors, there were 15 vulnerable dependencies, and the repository held a stale full copy of the project.

All defects were fixed and the visual design was kept. The club is now a clearly fictional brand. Media fell from about 241 MB to 3.6 MB, all self-hosted. Pricing and form logic became pure, unit-tested modules. The project now has 21 unit tests and 18 browser tests per device, including WCAG 2.2 AA checks with axe. It has zero known vulnerabilities, a strict Content-Security-Policy and continuous integration.

## 1. Introduction

### 1.1 Background

Gym websites are sales pages: their job is to make a visitor book a trial or buy a membership. The style this template follows has loud colour, kinetic type and full-bleed video. It is effective, but it carries three typical risks. Heavy media slows the page on mobile networks. Motion can exclude or harm people with vestibular disorders. And a template based on a well-known site can end up copying that business's identity.

### 1.2 Objectives

1. Keep the high-energy identity: caution-tape intro, coloured marquee tapes, glitch headings, collage and rolling plate.
2. Make every element work: navigation, pricing, club selection and a real conversion path (the free-trial form).
3. Be accessible, motion-safe and responsive from 320 px upwards.
4. Meet the quality bar of production front-end work: security, maintainability and automated verification.

### 1.3 Scope

The audit covers the whole repository. Two experiments unrelated to the site (`journey-tracker.html` and `create_glb.py`) were moved to `prototypes/` rather than deleted.

## 2. System Overview

### 2.1 Architecture

Each section is a React component styled with Tailwind utilities. Shared effects such as the tapes, outlines and the noise texture are named classes in `index.css`, so the strict CSP needs no inline styles. All copy and media paths live in `content.js`.

Two pure modules hold the logic:

- `lib/pricing.js`: annual price = 10 × monthly, the annual saving, and euro formatting.
- `lib/joinForm.js`: field validation against the offered plan and club ids, and building the request summary and `mailto:` link.

`App` owns two pieces of state. One is whether the intro has played this session. The other is the plan selected in Memberships, which pre-fills the form.

Four hooks provide shared behaviour:

- `useDialog`: modal focus management.
- `useInView`: pauses work off-screen and in background tabs.
- `useReducedMotion`
- `useHashScroll`: deep links.

Framer Motion's `MotionConfig reducedMotion="user"` turns off transform animations globally when the OS requests reduced motion. The components also remove decorative layers in that case.

### 2.2 Technology

React 19, Tailwind CSS 4 (PostCSS), Framer Motion 12, lucide-react icons and Vite 8. Quality tooling: ESLint 10 (flat config with the React Hooks rules), Prettier 3, the Node.js test runner, Playwright 1.66 and axe-core. The site is hosted on Vercel's free Hobby plan.

## 3. Features and Current Status

| Feature                   | Before                                                | Now                                                                                          |
| ------------------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Branding                  | Real gym chain's name and clubs                       | Fictional "FORGE Athletic Club", labelled as fictional in the form intro and footer          |
| Intro (caution tapes)     | ≈ 3 s on every load, blocks scrolling, always plays   | Plays once per session, never for reduced motion or automated browsers                       |
| Header and navigation     | None                                                  | Fixed header, section links, "Free trial" CTA, mobile menu dialog                            |
| Video hero                | 5 hot-linked 1080p clips (235 MB), no pause           | 5 self-hosted 720p clips (2.5 MB) with posters; pause button; stops off-screen               |
| Collage and rolling plate | Plate covered text on phones and desktop              | Collage photos with alt text; plate on large screens only, fades out before Ethos            |
| Ethos                     | Re-rendered every frame; random layout on each render | Static unless animating; deterministic particles; correct accessible text                    |
| Facilities                | Names hover-only; car photo; link-like arrow          | Names always visible; correct photo; no false link affordance                                |
| Classes carousel          | Mouse/touch drag only                                 | Native scroll-snap (swipe, trackpad, keyboard) plus previous/next buttons                    |
| Memberships               | Toggle without state semantics; CTAs inert            | `aria-pressed` toggle, formatted prices, annual saving; CTAs pre-select the plan in the form |
| Club locations            | `div`s with mouse handlers                            | Buttons with `aria-pressed`, keyboard, click and hover; captioned photo                      |
| Free-trial form           | Unlabelled newsletter input with an inert button      | Labelled, validated form; posts to a form service or opens a pre-filled e-mail               |
| Footer                    | 10 `href="#"` links; overlapping text; two `h1`s      | Working section links, contact details, decorative wordmark hidden from assistive technology |
| Metadata                  | Title "template-2", Vite favicon                      | Title, description, Open Graph image, favicon, canonical URL, robots, sitemap                |

## 4. Issues Identified and Resolutions

| #   | Issue                                                                                                                                                                             | Severity | Resolution                                                                                                  |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| 1   | Used the trading name and three real locations of an existing gym chain, presented as the site's own business                                                                     | Critical | Re-branded to a fictional club with fictional locations; fictional notice in the form intro and footer      |
| 2   | Hero hot-linked five 1080p videos (26–66 MB each, 235 MB) from a third-party CDN                                                                                                  | Critical | Trimmed to 8 s, 720p, no audio, H.264 fast-start (0.3–0.7 MB each); self-hosted with WebP posters           |
| 3   | Nine photographs hot-linked from Unsplash; class images were 0.7–1.6 MB PNGs                                                                                                      | High     | Self-hosted WebP at display size (14–180 KB); total images 1.1 MB                                           |
| 4   | A sports-car photograph labelled "Cardio Studio" and used in the gym collage                                                                                                      | High     | Replaced with gym photographs                                                                               |
| 5   | No header or navigation; no way to reach sections or a call to action                                                                                                             | High     | Fixed header with section links and a CTA; mobile menu as a modal dialog                                    |
| 6   | Every call to action was inert: three "Join" buttons, newsletter "Submit", ten `href="#"` links                                                                                   | High     | Plan CTAs link to the trial form with the plan selected; footer links go to sections or contact details     |
| 7   | Lint failed with 30 errors (unused imports and variables, `Math.random()` during render)                                                                                          | Medium   | Components rewritten; lint clean and enforced in CI                                                         |
| 8   | Ethos ran a `requestAnimationFrame` loop that set state about 60 times a second for a value that was never used                                                                   | High     | Loop removed; the section renders only when its content changes                                             |
| 9   | Particle positions came from `Math.random()` during render, so they jumped on every re-render                                                                                     | Low      | Precomputed once from a seeded generator                                                                    |
| 10  | `GlitchText` never cleared its inner timeout, so timers leaked and updated state after unmount                                                                                    | Medium   | A single self-rescheduling timer that is cleared on unmount                                                 |
| 11  | Classes carousel was drag-only (no keyboard, no buttons); its drag width was measured once                                                                                        | High     | Native scroll-snap region (focusable) with previous/next buttons that disable at the ends                   |
| 12  | Club location "tabs" were `div`s with mouse handlers, unreachable by keyboard                                                                                                     | High     | Buttons with `aria-pressed` and `aria-controls`; the photo has a caption                                    |
| 13  | Facility names appeared only on hover, so touch and keyboard users never saw them; an arrow implied a link                                                                        | Medium   | Names always visible; arrow removed                                                                         |
| 14  | The rolling plate covered the Ethos text on phones and the Ethos heading on desktop                                                                                               | Medium   | Shown on large screens only; fades out based on the Ethos section's position                                |
| 15  | Auto-rotating video and marquees could not be paused (WCAG 2.2.2); no reduced-motion support                                                                                      | High     | Pause button; rotation stops off-screen; reduced motion stops video, particles, glitch and plate            |
| 16  | Intro blocked the page for about 3 s on every visit                                                                                                                               | Medium   | Once per session; skipped for reduced motion; hidden from assistive technology                              |
| 17  | Heading structure: three `h1`s (two were the decorative footer wordmark), a decorative `h2`, and "Find out more" as the `h1`                                                      | Medium   | One `h1` (the club name); "Find out more" is a link to the Ethos section; wordmarks are `aria-hidden`       |
| 18  | Word-reveal headings put `aria-label` on a plain `span` (not allowed by ARIA)                                                                                                     | Medium   | Visually hidden full text plus `aria-hidden` animated words                                                 |
| 19  | Low-contrast text (`white/30` on black, about 2.5:1) for inactive club names, footer metadata and ticker labels                                                                   | Medium   | Raised to at least 4.5:1; verified with axe                                                                 |
| 20  | Footer metadata was absolutely positioned and overlapped the wordmark; footer forced to a full screen of height                                                                   | Low      | Normal document flow                                                                                        |
| 21  | Unverifiable claims ("5★ rated") presented as fact                                                                                                                                | Medium   | Replaced; figures marked as placeholders in `content.js`                                                    |
| 22  | Annual prices shown without digit grouping, and the "/ mo" suffix read literally by screen readers                                                                                | Low      | `Intl.NumberFormat` (€1,490); hidden "per month / per year" text                                            |
| 23  | Deep links such as `/#clubs` did not scroll on first load (single-page app)                                                                                                       | Low      | `useHashScroll` scrolls once rendered (instantly, because a smooth scroll during first layout is cancelled) |
| 24  | Metadata: title "template-2", default Vite favicon, no description or social image                                                                                                | Medium   | Full metadata, favicon, Open Graph image, canonical URL, robots and sitemap                                 |
| 25  | Repository hygiene: a stale full copy of the first commit in `Template_2/`, unused Vite boilerplate, three.js packages never imported, prototypes at the root, boilerplate README | Medium   | Removed or moved to `prototypes/`; three.js removed                                                         |
| 26  | 15 known vulnerabilities in dependencies (2 critical)                                                                                                                             | High     | Dependencies updated and unused ones removed: 0 vulnerabilities                                             |
| 27  | No tests, CI, security headers, licence or `.env.example`                                                                                                                         | Medium   | Added (§5, §6)                                                                                              |

## 5. Industry Expectations and Improvements Implemented

| Expectation                                   | Implementation                                                                                          |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Original or properly licensed brand and media | Fictional brand; media sources and licences listed in the README                                        |
| A clear conversion path                       | Plan → pre-filled free-trial form → form service or e-mail; status messages for every outcome           |
| Performance budget for media                  | ≤ 0.75 MB per hero clip, WebP photos at display size, lazy loading below the fold, 30-day media caching |
| Accessibility (WCAG 2.2 AA)                   | Keyboard access everywhere, focus management, pause control, reduced motion, contrast; axe in CI        |
| Security headers                              | CSP without `unsafe-inline`, HSTS, `X-Frame-Options`, `nosniff`, Referrer- and Permissions-Policy       |
| Separation of content and code                | `content.js` holds all copy, so re-branding needs no component changes                                  |
| Testable business logic                       | Pricing and validation are pure functions with unit tests                                               |
| Automated quality gates                       | GitHub Actions: lint, format, unit tests, build, audit, then Playwright and axe on two devices          |
| Configuration through the environment         | `VITE_SITE_URL` and `VITE_CONTACT_ENDPOINT`, documented in `.env.example` and SETUP.md                  |
| Search and sharing                            | Description, canonical link, Open Graph and Twitter card, sitemap and robots                            |

## 6. Testing and Evaluation

### 6.1 Method

The unit tests use the Node.js test runner on the pure modules and on `content.js`. Content integrity covers four rules: every media file exists, there are no third-party URLs, informative images have alt text, and ids are unique.

Browser tests run Playwright against the production build, which `vite preview` serves with the same headers as `vercel.json`. They run in desktop Chrome and on a Pixel 7 profile. An automatic fixture fails a test on any console error or CSP violation. Accessibility is checked with axe-core against the WCAG 2.0–2.2 A/AA rules after scrolling the whole page, with the form showing errors, and with the mobile menu open.

### 6.2 Coverage

| Area          | What is verified                                                                                                 |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Page          | Title, one `h1`, landmarks, fictional notice; no console errors or CSP violations; no third-party media requests |
| Links         | Every in-page link has a target; no `href="#"`; deep links scroll on load                                        |
| Motion        | Hero video plays, pauses with the button; reduced motion: video not loaded or played, no pause button needed     |
| Navigation    | Desktop links scroll to sections; mobile dialog focus, Escape, focus return, closes on navigation; skip link     |
| Memberships   | Toggle state and prices (€149 → €1,490), annual saving, plan CTA pre-fills the form                              |
| Form          | Errors, focus on the first invalid field, `aria-invalid`, status message, e-mail fallback                        |
| Interaction   | Club buttons with the keyboard; carousel buttons scroll and disable at the start                                 |
| Layout        | No horizontal scroll on desktop or Pixel 7                                                                       |
| Accessibility | axe on the full page, the form with errors and the open mobile menu                                              |

### 6.3 Results

| Check                 | Result                                                       |
| --------------------- | ------------------------------------------------------------ |
| ESLint                | 0 problems (30 errors before)                                |
| Unit tests            | 21 passed                                                    |
| Playwright            | 33 passed, 3 skipped (device-specific tests)                 |
| axe WCAG 2.2 AA       | 0 violations                                                 |
| `npm audit`           | 0 vulnerabilities (15 before, 2 critical)                    |
| Production JavaScript | 370 KB (117 KB gzip)                                         |
| Media                 | 3.6 MB self-hosted (about 241 MB, mostly hot-linked, before) |

The JavaScript size is about the same as before (365 KB). Most of it is Framer Motion, which the design relies on throughout.

## 7. Deployment

The site is a static build on Vercel's free Hobby plan. The existing project `template-2` is linked to the repository: `main` deploys to production at `template-2-nu-snowy.vercel.app`. Other branches get preview deployments that Vercel Authentication restricts to the owner. `vercel.json` sets the security headers, immutable caching for hashed assets and 30-day caching for media. The optional form endpoint can use Formspree's free tier. No paid services are used.

## 8. Limitations and Future Work

- **Client-side rendering:** crawlers that don't run JavaScript see an empty page. Pre-rendering would fix this.
- **Bundle size:** Framer Motion is most of the JavaScript. Its `LazyMotion` feature loading, or CSS scroll-driven animations, could cut it.
- **Image provenance:** the class images and athlete cut-out came with the project and have no recorded source. A real club should use its own photography.
- **Form handling:** without a form service the request goes by e-mail. A production site would add spam protection and a privacy notice.

## References

1. W3C. _Web Content Accessibility Guidelines (WCAG) 2.2_, 2023, especially SC 2.2.2 Pause, Stop, Hide and SC 2.3.3 Animation from Interactions. https://www.w3.org/TR/WCAG22/
2. W3C WAI. _ARIA Authoring Practices Guide: Dialog (Modal) and Carousel patterns._ https://www.w3.org/WAI/ARIA/apg/patterns/
3. W3C. _ARIA in HTML: allowed roles and attributes._ https://www.w3.org/TR/html-aria/
4. Deque Systems. _axe-core Rules._ https://dequeuniversity.com/rules/axe/
5. MDN. _prefers-reduced-motion._ https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion
6. MDN. _CSS scroll snap._ https://developer.mozilla.org/docs/Web/CSS/CSS_scroll_snap
7. MDN. _Content Security Policy (CSP)._ https://developer.mozilla.org/docs/Web/HTTP/CSP
8. web.dev. _Replace animated GIFs with video_ and _Fast load times._ https://web.dev/
