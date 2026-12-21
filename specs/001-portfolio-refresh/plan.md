# Implementation Plan: Portfolio Refresh (Content, Design, Hosting)

**Branch**: `001-portfolio-refresh` (planned; work is currently on `master`) | **Date**: 2026-12-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-portfolio-refresh/spec.md`

## Summary

Bring the 2023 portfolio up to date in three moves:
1. Move all content into one data module per section, and rewrite it from the anonymised scandiweb CV, with PMAI as a private case study and Orbit marked in progress.
2. Upgrade the framework, fix theme and motion bugs, and add restrained modern design touches.
3. Ship it as a static export on Vercel Hobby at a free is-a.dev subdomain, with the `*.vercel.app` address as fallback.

Decisions and sources are in [research.md](./research.md).

## Technical Context

**Language/Version**: JavaScript (ES2022), Node.js 20.9+

**Primary Dependencies**: Next.js (current stable, Pages Router, `output: 'export'`), React 19, framer-motion (latest), Tailwind CSS 3.4. `sharp` is removed: it isn't needed with a static export.

**Storage**: Static content modules in `src/data/`, and images in `public/`

**Testing**: no unit-test suite; the site has no logic worth unit testing. The proof is the build, lint, link check, confidentiality grep and Lighthouse audits in [quickstart.md](./quickstart.md).

**Target Platform**: static hosting on Vercel Hobby, portable to any static host

**Project Type**: static web site (3 pages)

**Performance Goals**: Lighthouse ≥ 90 in all categories on mobile; main content visible in under 2.5 s (SC-005)

**Constraints**: $0 hosting and domain; no confidential content (FR-008); WCAG 2.2 AA; usable from 360 to 1920 px

**Scale/Scope**: 3 pages, about 20 content entries, about 2,000 lines of existing code

**Open input (not blocking)**: the agency role's name, title and dates. LinkedIn wasn't readable, so the owner supplies these. The entry ships `hidden: true` until filled.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

`.specify/memory/constitution.md` is still the unfilled template, so it defines no project gates. The following general gates were applied instead:

| Gate | Status |
|---|---|
| Simplest design that meets the spec (no CMS, no App Router/TypeScript/Tailwind 4 rewrite, no new runtime dependencies) | PASS |
| Content has a single owner: one data module per section (FR-010) | PASS |
| Security and confidentiality: FR-008 exclusion list enforced by the scan in quickstart V2; live PMAI never accessed | PASS |
| Accessibility and reduced motion kept (FR-016, FR-017) | PASS |
| Reversible: the old Netlify site stays until the new one is verified, and the static export can move hosts | PASS |

**Re-check after Phase 1**: PASS. The design adds only `src/data/` modules and edits existing components, and needs no complexity justification.

## Project Structure

### Documentation (this feature)

```text
specs/001-portfolio-refresh/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/content-schema.md
├── checklists/requirements.md
└── tasks.md            # next: /speckit-tasks
```

### Source Code (repository root)

```text
src/
├── data/                 # NEW: single source of content (FR-010)
│   ├── profile.js  experience.js  projects.js
│   └── skills.js   certifications.js  education.js  recommendations.js
├── components/           # existing; changed to render from src/data
│   ├── Experience.js  Education.js  Certification.js  Skills.js
│   ├── ProjectCard.js    # NEW: bento card and featured case study (pulled out of pages/projects.js)
│   ├── StatusBadge.js    # NEW
│   ├── Recommendations.js  # NEW: quote cards on About (FR-021)
│   ├── NavBar.js  Footer.js  HireMe.js  TransitionEffect.js  AnimatedText.js
│   └── hooks/useThemeSwitcher.js   # fix the prefers-color-scheme bug
├── pages/
│   ├── _app.js           # MotionConfig reducedMotion="user"
│   ├── _document.js      # lang, inline no-flash theme script
│   ├── index.js  about.js  projects.js
│   └── api/hello.js      # DELETE: starter leftover, not supported by static export
└── styles/globals.css    # focus rings, fluid type
public/
├── images/               # prune unused; WebP covers; og-*.png per page
└── Resume.pdf            # REMOVE from links (outdated); new CV dropped in later
next.config.js            # output: 'export', images.unoptimized
netlify.toml              # DELETE after cut-over to Vercel
README.md                 # replace the starter README with the owner's own
```

**Structure Decision**: a single Next.js project, as today. Only `src/data/` and two small components are new. Everything else edits existing files.

## Delivery order (maps to user stories)

1. **Foundation**: upgrade Next/React/framer-motion, switch to static export, delete starter leftovers. Gate: `npm run build` passes.
2. **US1 and US2 content (P1)**: create `src/data/*`, rewire the components to read from it, write the scandiweb, PMAI and Orbit content and the recommendation quotes, and pick 4 archived projects. Gate: quickstart V1–V3.
3. **US3 hosting (P2)**: create a Vercel project from GitHub and verify the `*.vercel.app` deploy. The owner opens the is-a.dev PR (the maintainers reject AI-written PRs). Then point the old Netlify site to the new address, or retire it. Gate: V10–V12.
4. **US4 design (P3)**: fix the theme and reduced-motion bugs, add the bento cards, case study, badges, fluid type and focus styles. The owner approves Home and Projects before the rest. Gate: V4–V7 and V9.
5. **US5 contact (P3)**: prune social links, hide the résumé button until a CV exists. Gate: V8.

## Complexity Tracking

No gate violations; this section is intentionally empty.
