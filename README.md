# Sunny Kumar — Portfolio

Personal portfolio site, built with [Next.js](https://nextjs.org) (App Router), React and CSS Modules. No UI or
animation library: the only runtime dependencies are `next`, `react` and `react-dom`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in a [Web3Forms](https://web3forms.com) access key to turn on the
contact form. Without a key the contact section shows direct links only (email, LinkedIn, GitHub, résumé), so there is
never a form that can't send. The key is read at build time, so redeploy after adding it.

```bash
cp .env.local.example .env.local
```

Set the same variable in the Vercel project's Environment Variables before deploying.

Optional: set `GOOGLE_SITE_VERIFICATION` in Vercel to the token from Google Search Console (HTML tag method) to verify
ownership; it is added as a `<meta name="google-site-verification">` tag.

## Features

- Single long home page: full-screen hero, about, selected work, experience, what I do, skills and
  contact, plus standalone `/projects`, `/about`, `/skills` and `/contact` routes
- Selected work: four featured projects (BSSB, Influency, Education Connect, Bhumi Rupantaran), each with a workflow
  sketch drawn in HTML/CSS (company code and screens are private) and a prerendered case study at
  `/projects/[slug]` (problem, what I built, outcome). `/projects` adds smaller company builds and personal projects
- Navigation: desktop links to Work, Experience, Contact and the résumé. The menu button opens a full-screen
  menu on smaller screens. Section dots appear on wide screens
- **Light and fast:** every page is static HTML from Server Components, styled with CSS Modules (no CSS-in-JS runtime).
  Client JavaScript is limited to the menu and dot nav, search palette, contact form, copy button, local clock,
  back-to-top button and scroll reveals (one `IntersectionObserver`). The search palette's code loads only when it's
  first opened. Three web fonts, a system monospace font, inline SVG icons, and images served as AVIF/WebP at the size
  needed
- **⌘K / Ctrl+K command palette** to jump to any section or page, copy the email, download the résumé or open a profile
- Section links (menu, desktop links, dots and search) move keyboard focus to the section they scroll to
- The menu and search use the native `<dialog>` element (focus trapped, Escape closes, focus returns)
- Page transitions with React's `<ViewTransition>` (instant navigation in browsers without support)
- SEO: per-page title, description, canonical URL, Open Graph and Twitter tags (`src/lib/seo.ts`); a generated share
  card (`app/opengraph-image.tsx`); schema.org JSON-LD (Person, WebSite, ProfilePage, BreadcrumbList); sitemap with
  the portrait as an image entry; robots.txt; web manifest; `noindex` on the 404 page
- Accessibility: skip link, one `h1` per page with no skipped heading levels, visible focus, `prefers-reduced-motion`
  respected everywhere
- Security headers set in `next.config.ts`: a Content-Security-Policy (`base-uri`, `frame-ancestors`, `object-src`,
  and `form-action` limited to the site and Web3Forms), `nosniff`, `X-Frame-Options`, `Referrer-Policy` and
  `Permissions-Policy`

## Design

Dark midnight-navy layout inspired by [Brittany Chiang's v2 portfolio](https://v2.brittanychiang.com) (credited in the footer):
deep navy sections throughout (lifted navy cards for Selected Work, a darker navy glow behind Contact), and a night-sky gradient (teal to indigo)
for the hero, menu and case-study headers. The home page pairs serif section titles with a short teal rule,
an alternating experience timeline and a full-width résumé link. The hero's photograph is replaced by the gradient and
a drawn mountain ridge; "What I do" sits on a darkened desk photo that drifts slowly as you scroll. Colors,
fonts and shared primitives (container, buttons, bands, tags, labels, the `.sky` background) live in
`app/globals.css`; each component has its own `*.module.css`.

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0F1624` | Page background (deep navy) |
| `--bg-deep` | `#0B111C` | Darkest sections |
| `--surface` / `--surface-hover` | `#172133` / `#1D2940` | Cards, menus, dialogs |
| `--text` | `#EEF2F8` | Primary text (16.1:1) |
| `--muted` / `--subtle` | `#B6C1D3` / `#93A1B8` | Secondary text (10:1 / 6.9:1) |
| `--accent` | `#00B7C7` | Rules, outline buttons, links, focus ring (7.4:1) |
| `--accent-strong` | `#007A85` | Teal bands with white text (5.1:1) |
| `--border` / `--border-strong` | `#24324A` / `#34465F` | Dividers, card outlines |
| `--input-border` | `#7F8EA6` | Form field underlines (3:1 or better) |
| `--sky` | `#0E7D86` → `#2546A8` → `#3A22B8` | Hero, menu, case-study header |

Project sketches use four tones (green, violet, blue, clay) set in
`src/Components/Common/ProjectIllustration.module.css`. Type is DM Serif Display for names and section titles,
Montserrat for uppercase headings, labels and buttons, and Source Sans 3 for body text, all self-hosted through
`next/font`.

## Verification

Run `npm run lint`, `npm run build`, and `npx tsc --noEmit` before deployment. Test the production build at phone
and desktop widths, including section links, command search, the résumé download, and email copy. If the optional
form is enabled, verify Web3Forms delivery against the deployed hostname.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run start` — serve the production build locally
- `npm run lint` — run ESLint

> `tsconfig.json` excludes `.next/dev`: the dev server's generated validator there has unused imports that trip
> `noUnusedLocals`, so without the exclude `npm run build` fails while `npm run dev` is running.

## Project structure

- `app/` — routes (App Router): `/`, `/about`, `/projects`, `/projects/[slug]`, `/skills`, `/contact`, plus `not-found.tsx`,
  `opengraph-image.tsx` / `twitter-image.tsx`, `sitemap.ts`, `robots.ts`, `manifest.ts` and `globals.css`
- `src/data/profile.ts` — all portfolio content (intro, case studies, experience, skills, education). Every claim matches
  the résumé in `public/`; edit both together
- `src/Containers/` — the section/page content, shared between the home page and the standalone routes, plus the
  case-study template (`CaseStudyContainer`)
- `src/Components/Layout/` — Header (menu button, full-screen menu, dot nav), CommandPalette, Footer, BackToTop, RevealObserver
- `src/Components/Common/` — Section, SectionHeading, Reveal, BulletList, Logo, Icon, SocialLinks, SocialIcon, Toast,
  LocalTime, JsonLd, ProjectIllustration
- `src/theme/` — the color values JavaScript needs (share card, manifest); the site itself uses the CSS variables
- `src/config/` — `site.ts` (site URL, résumé, contact email, form key) and `navigation.ts` (section links and routes)
- `src/lib/` — fonts, `seo.ts` (per-page metadata), `structuredData.ts` (JSON-LD), `goToSection.ts` (in-page jumps
  that move focus) and `copyEmail.ts` (clipboard copy with a fallback message)
- `public/` — the résumé PDF, the portrait, the project screenshot, the "What I do" photo and the app icons
- `assets/fonts/` — fonts (with their SIL Open Font Licenses) used only to render the share card: DM Serif Display
  and Latin-subset Geist
