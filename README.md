# Sunny Kumar — Portfolio

Personal portfolio of Sunny Kumar, Frontend Developer (SDE-I). Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Motion.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 (use `npm run dev -- -p 3101` if 3000 is taken)
npm run build && npm start
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (all pages prerendered) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generates route types, then `tsc --noEmit` |
| `npm run schematics` | Re-renders `public/schematics/*.svg` from `src/components/work/ProjectVisual.tsx` |

## Where things live

- `src/content/` — **all copy**: `site.ts` (identity, links, domain), `projects.ts` (five case studies), `profile.ts` (experience, expertise, about). Edit content here, not in components.
- `src/components/sections/` — homepage sections (Hero, Work, Experience, Expertise, About, Contact)
- `src/components/layout/` — Header (sticky nav, active section, accessible mobile menu), Footer
- `src/components/work/` — project schematics and their stage
- `src/app/work/[slug]/` — case-study route and its share image
- `src/app/{sitemap,robots,manifest,opengraph-image}.ts(x)` — SEO
- `qa/` — screenshots and Lighthouse reports from the last QA pass

## Content rules

- Claims are checked against the résumé and, for Influency and Education Connect, the codebases. Don't add metrics the résumé doesn't state.
- Client apps are confidential: project visuals are **labelled schematics**, never presented as screenshots. If you get permission to use real, anonymised screenshots, add them to `public/` and swap them into `VisualStage`.
- Production domain is set in `src/content/site.ts` (`https://sunnykdev.vercel.app`).
