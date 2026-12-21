---
description: "Task list for the portfolio refresh"
---

# Tasks: Portfolio Refresh (Content, Design, Hosting)

**Input**: Design documents from `specs/001-portfolio-refresh/`

**Prerequisites**: [plan.md](./plan.md), [spec.md](./spec.md), [research.md](./research.md), [data-model.md](./data-model.md), [contracts/content-schema.md](./contracts/content-schema.md), [quickstart.md](./quickstart.md)

**Tests**: no automated test suite was requested. Each phase ends with the manual or CLI checks named in [quickstart.md](./quickstart.md) (V1–V12).

**Sources** for content tasks (read-only; never copy into `public/`):
- `/home/abdelwahab/Backup from scandiweb/01 - My Work at scandiweb (Career Record)/CV & LinkedIn - Ready to Use.md`: the ONLY source of public scandiweb and PMAI wording
- `/home/abdelwahab/Projects/Orbit/CLAUDE.md` and `docs/`: Orbit description
- Recommendation letters: the text quoted in FR-021 and the two PDFs the owner provided (`~/.claude/uploads/.../Recommendation Letter - Abdelwahab Amgad.pdf` and `.../Abdelwahab Amged _ Recommendation letter.pdf`)
- **Never** open `pmai.scandiweb.com` or copy anything from the PMAI repo (FR-008)

**Cost note**: use a cheaper-model subagent for doc reading, web checks and browser work, as the owner asked.

## Format: `[ID] [P?] [Story] Description`

---

## Phase 1: Setup

**Purpose**: upgrade the toolchain and switch to a portable static build.

- [X] T001 Create branch `001-portfolio-refresh` from `master` (git); keep `master` deployable on Netlify until T037
- [X] T002 Upgrade dependencies in `package.json`: `next` and `eslint-config-next` to the current stable major, `react` and `react-dom` to 19, `framer-motion` to the latest major, `tailwindcss` to the latest 3.4.x, `eslint` to the version `eslint-config-next` needs. Remove `sharp`, then run `npm install` to refresh `package-lock.json`.
- [X] T003 Set `output: 'export'`, `images: { unoptimized: true }` and `trailingSlash: false` in `next.config.js` (research R1, R4)
- [X] T004 Delete starter leftovers: `src/pages/api/hello.js`, `src/styles/Home.module.css` (if unused), and the `public/next.svg`, `public/vercel.svg` and `public/thirteen.svg` files
- [X] T005 Fix any breaking changes from the upgrade (for example `next/link` children, `next/image` imports, ESLint config) in `src/**`, until `npm run lint` and `npm run build` both pass and produce `out/`

**Checkpoint**: `npm run build` produces `out/`, and `npx serve out` shows the current site unchanged.

---

## Phase 2: Foundational (blocks all stories)

**Purpose**: create the single content source (FR-010) that every story renders from. The shapes are in [contracts/content-schema.md](./contracts/content-schema.md).

- [X] T006 [P] Create `src/data/profile.js` exporting `profile` with `name`, `headline`, `intro`, `location`, `email`, `links[]` (`{ label, href, icon }`), `resumeUrl: null`, `stats[]` (`{ value, suffix, label }`) and `meta` (`{ home, about, projects }`, each `{ title, description, ogImage }`). Fill in placeholders for now; the content is written in US1.
- [X] T007 [P] Create `src/data/experience.js` exporting `experience[]` with fields `company, companyUrl?, title, previousTitle?, start ("YYYY-MM"), end ("YYYY-MM" | "present"), location, summary, highlights[], hidden?`. Move the two existing entries (Kalbonyan Almarsos internship 2022-04 → 2022-10, Upwork freelance 2022-10 → 2023-04) out of `src/components/Experience.js`.
- [X] T008 [P] Create `src/data/education.js` exporting `education[]` (`{ title, school, period, summary }`). Move the two existing entries out of `src/components/Education.js`.
- [X] T009 [P] Create `src/data/certifications.js` exporting `certifications[]` (`{ name, issuer, year, verifyUrl? }`). Move the existing entries out of `src/components/Certification.js`.
- [X] T010 [P] Create `src/data/skills.js` exporting `skillGroups[]` (`{ area, skills[] }`). Move the existing skills out of `src/components/Skills.js`.
- [X] T011 [P] Create `src/data/projects.js` exporting `projects[]` with fields `slug, title, status ("live" | "internal" | "in-progress" | "archived"), featured, summary, role?, period?, caseStudy? ({ problem, built[], impact[] }), tech[], liveUrl?, repoUrl?, image? ({ src, alt })`. Move every existing project out of `src/pages/projects.js`, unchanged for now, with `status: "archived"`.
- [X] T012 [P] Create `src/data/recommendations.js` exporting `recommendations[]` (`{ author, authorTitle, date ("YYYY-MM-DD"), quote, fullLetterOnRequest }`) and an empty array for now
- [X] T013 Create `src/lib/format.js` with `formatPeriod(start, end)`, which returns "Apr 2024 – Dec 2026" or "Apr 2024 – Present", for every dated entry
- [X] T014 Refactor `src/components/Experience.js`, `src/components/Education.js`, `src/components/Certification.js` and `src/components/Skills.js` to map over their `src/data/*` module. Leave out entries with `hidden: true`, render nothing for missing optional fields, and use `formatPeriod` for dates.
- [X] T015 Refactor `src/pages/projects.js` to render from `src/data/projects.js`. Pull the card markup into `src/components/ProjectCard.js` and the featured card into the same file as `FeaturedProject`. External links open in a new tab with `rel="noopener noreferrer"`.
- [X] T016 Refactor `src/pages/index.js`, `src/pages/about.js` and `src/components/NavBar.js` (desktop and mobile menus) to read the name, headline, intro, links, stats and `meta` from `src/data/profile.js`. Each page's `<Head>` sets `title`, `meta description`, `og:title`, `og:description` and `og:image` from `profile.meta[page]`.

**Checkpoint**: the build passes, the site still shows the old content, and all content now lives only in `src/data/`.

---

## Phase 3: User Story 1: Recruiter sees current, accurate experience (P1) 🎯 MVP

**Goal**: Home and About present who the owner is today.

**Independent test**: quickstart V1, V2 and V2b.

- [X] T017 [P] [US1] Write `profile` content in `src/data/profile.js`:
  - `headline` and `intro` per FR-002: an AI/full-stack engineer who builds AI-powered delivery and project-management tools and is growing toward technical project/product management, adapted from the CV's LinkedIn "About".
  - `location: "Cairo, Egypt · Remote"`.
  - `stats` that are verifiable and taken only from the anonymised CV: for example `2.5+` years leading an internal AI platform, `~10K` Jira tickets synced, Adobe certified.
  - Rewrite `profile.bio` (About page paragraphs) to match, and remove the "AWS certified" claim from it unless the owner confirms it.
- [X] T018 [P] [US1] Write the scandiweb entry in `src/data/experience.js`: `company: "scandiweb"`, `companyUrl: "https://scandiweb.com"`, `title: "Web Developer (Full-Stack)"`, `previousTitle: "Junior Magento Developer"`, `start: "2024-04"`, `end: "2026-12"`, `location: "Remote"`. Add 4–5 `highlights`, each 160 characters or fewer, taken from the anonymised CV bullets (proof-of-concept to production; Jira/Tempo integration of about 10,000 tickets and a REST API; AI features with OpenAI, Anthropic and DeepSeek; UAT approval workflows and automated leadership reporting; security hardening and CI/CD to AWS with about 4.5K lines of dead code removed). Add one bullet on Magento 2 client work.
- [X] T019 [US1] Add the agency entry to `src/data/experience.js` with `hidden: true` and `TODO` values for company, title and dates. Owner input is needed: the name, title and dates of the agency before scandiweb. Shorten the internship and Upwork entries to one summary line each (Upwork currently ships `hidden: true`, as on the old site; remove that flag to show it), and sort the array by `start`, newest first.
- [X] T020 [P] [US1] Add `{ name: "Adobe Certified Professional, Adobe Commerce Developer", issuer: "Adobe", year: 2024 }` first in `src/data/certifications.js`, and keep the older entries.
- [X] T021 [P] [US1] Rewrite `src/data/skills.js` into 5 groups: Frontend (TypeScript, JavaScript, React, Next.js, Vite, Tailwind, shadcn/ui, TanStack Query); Backend & Data (Node.js, Express, Prisma, SQL, REST APIs, Jest); AI & LLM (OpenAI and Anthropic APIs, DeepSeek, prompt design, MCP servers, AI agents); DevOps & Cloud (Docker, GitHub Actions, AWS EKS/ECR/S3, Firebase); E-commerce (Magento 2, PHP, GTM). Update `src/components/Skills.js` to render the groups. Replace the old orbiting single-skill layout with grouped chips, keeping the circular background.
- [X] T022 [P] [US1] Add two entries to `src/data/recommendations.js`, quoted word for word with no emails:
  - Rolands Popovs, "COO, scandiweb", 2026-12-17: "What I liked most is that he gets things done. I give him an idea, he works out the details himself and comes back with a working result, often better than I asked. He is fast and open to feedback."
  - Kristaps Kalva, "HR Lead, scandiweb", date `null` (the letter is undated; show "Employment 02.04.2024 – 15.12.2026"): "With this letter, we would like to recommend Abdelwahab Amged Elsayed Mohammed Abdalla as a trustworthy employee for future employment."

  Set `fullLetterOnRequest: true` on both.
- [X] T023 [US1] Create `src/components/Recommendations.js`, which renders quote cards (quote, author, author title, date, and an "Full letter available on request" line linking to `mailto:` the profile email). Insert it in `src/pages/about.js` after Experience.
- [X] T024 [US1] Run quickstart V1, V2 and V2b. Fix any mismatch against the CV text or the letters, and any confidentiality hit.

**Checkpoint**: the MVP. The site tells the true current story and can ship on its own.

---

## Phase 4: User Story 2: Flagship work without confidential details (P1)

**Goal**: Projects shows PMAI as a private case study, Orbit in progress, and curated older work.

**Independent test**: quickstart V2 and V3, and US2 acceptance scenarios 1–4.

- [X] T025 [P] [US2] Create `src/components/StatusBadge.js`, which maps `status` to the labels Live, Internal, In progress and Archived, each with distinct, AA-contrast colours in both themes. Use it in `src/components/ProjectCard.js`.
- [X] T026 [US2] Add PMAI as the first item in `src/data/projects.js`:
  - `slug: "pmai"`, `title: "PMAI: AI Project-Intelligence Platform"`, `status: "internal"`, `featured: true`, `period: "2024–2026"`, `role: "Main, later sole, full-stack developer"`.
  - `caseStudy`: `problem`: PMs, finance and leadership tracked estimates, budgets and KPIs in spreadsheets and by hand. `built`: Jira/Tempo sync, estimates/budgets/roadmaps, KPI dashboards, a UAT module with approvals, AI ticket grading, AI test cases and summaries, a REST API and MCP server. `impact`: automated leadership reports replaced manual spreadsheets, a recurring outage was fixed, and the platform was adopted across delivery teams.
  - `tech` from the CV tech line.
  - No `liveUrl` or `repoUrl`. The image is an abstract SVG at `public/images/projects/pmai-diagram.svg` (data-flow boxes: Jira/Tempo → PMAI → reports/API/AI), with no real UI or data.
- [X] T027 [P] [US2] Create `public/images/projects/pmai-diagram.svg`: a simple, theme-neutral diagram as described in T026, with no names or numbers.
- [X] T028 [P] [US2] Add Orbit second in `src/data/projects.js`: `status: "in-progress"`, `title: "Orbit"`, `summary`: a self-hosted, single-owner social-media reader that pulls only new posts from Instagram, TikTok, Facebook and X within a daily time budget, with dedup and a saved-posts library. `role`: solo, built with AI-engineering practices (spec-driven development, AI-context and invariants docs, boundary tests, every flow works without AI). `tech`: Python, FastAPI, SQLite, React 19, TypeScript, Tailwind 4, shadcn, Docker Compose. No links, plus an abstract cover at `public/images/projects/orbit.svg`.
- [X] T029 [P] [US2] Add two smaller `status: "archived"` entries to `src/data/projects.js` with no links: the "AI Code Review prototype" (GitHub webhooks, serverless functions, LLM review comments on PRs) and the "E-commerce MCP demo servers" (five MCP servers showing AI agents shopping and transacting), worded from the anonymised CV only.
- [X] T030 [US2] Cut the older projects in `src/data/projects.js` to at most 4: Crwn Clothing, Evo Gym, CMS (PHP MVC) and Kemet Travel, unless the owner picks others. Keep `repoUrl`. Keep `liveUrl` only for demos confirmed to load (all `*.netlify.app` demos timed out on 2026-12-20); otherwise remove it.
- [X] T031 [US2] Convert the remaining project images to WebP, at most 1200 px wide and about 120 KB or less, in `public/images/projects/`. Delete every project, article and profile image no longer referenced: run `grep -r` over `src/` for each file in `public/images/`, and delete the `.txt` notes in `public/images/`.
- [X] T032 [US2] Run `npm run build`, then quickstart V2 and V3 (`npx linkinator out --recurse --skip "mailto:"`), and fix every broken link.

**Checkpoint**: US1 and US2 together form the complete content refresh.

---

## Phase 5: User Story 3: Free host and free domain (P2)

**Goal**: live on Vercel Hobby with auto-deploy, then on an is-a.dev subdomain.

**Independent test**: quickstart V10–V12.

- [ ] T033 [US3] Owner step, with guidance: import `AbdelwahabTop/Next.js-Developer-Portfolio` in Vercel (Hobby). Framework preset Next.js, output from `next.config.js` (static export), production branch `master`. Record the `*.vercel.app` URL in `README.md`.
- [ ] T034 [US3] Verify quickstart V10: push to a preview branch, confirm the preview URL, then merge to `master` and confirm the production deploy in under 10 minutes over HTTPS.
- [ ] T035 [US3] Owner step: in Vercel, open Domains, add `<name>.is-a.dev` (choose "Continue manually", no www redirect) and copy the A-record IP and the TXT value. Write the exact steps into `specs/001-portfolio-refresh/quickstart.md` under the heading "is-a.dev request". The owner opens the PR to `github.com/is-a-dev/register` with `domains/<name>.json` (an A record) and `domains/_vercel.<name>.json` (a TXT record). Maintainers reject AI-written PRs, so the owner writes it.
- [ ] T036 [US3] After merge, verify quickstart V11, and set `profile.meta.*.ogImage` and the canonical URLs in `src/data/profile.js` to the is-a.dev address (fall back to `*.vercel.app` until then).
- [ ] T037 [US3] Retire Netlify. Delete `netlify.toml`. Owner step: in the old Netlify site, either set a `/* https://<new-address>/:splat 301!` redirect or delete the site. Record which one in `README.md`.
- [ ] T038 [US3] Verify quickstart V12 (portability): `npx serve out` matches production.

**Checkpoint**: the site is public at $0 and deploys from `master`.

---

## Phase 6: User Story 4: Modern design touches, same identity (P3)

**Goal**: refined and accessible, while keeping the layout, colours, Montserrat and motion style.

**Independent test**: quickstart V4–V7 and V9, plus the owner's approval.

- [X] T039 [US4] Fix the theme in `src/components/hooks/useThemeSwitcher.js`: use the `(prefers-color-scheme: dark)` query (currently misspelled `prefer-color-scheme`), and write to `localStorage` only when the visitor toggles, not on the first system read.
- [X] T040 [US4] Add an inline script in `src/pages/_document.js` that, before first paint, sets the `dark` class on `<html>` from `localStorage.theme`, or from `prefers-color-scheme` when nothing is stored. Also set `<Html lang="en">`.
- [X] T041 [US4] Reduced motion: in `src/pages/_app.js`, wrap the app in framer-motion `<MotionConfig reducedMotion="user">`. In `src/components/TransitionEffect.js`, render nothing when `useReducedMotion()` is true, and shorten the durations from 0.8 s to about 0.5 s (delays 0.1/0.2).
- [X] T042 [P] [US4] Bento grid on `src/pages/projects.js` with `src/components/ProjectCard.js`: PMAI full width as `FeaturedProject` with Problem → What I built → Impact columns; Orbit and the prototypes as medium cards; archived as small cards. Rounded 2xl corners, 1 px borders, a hover lift of at most 4 px (none under reduced motion), and the status badge top-left.
- [X] T043 [P] [US4] Typography and spacing in `tailwind.config.js` and `src/styles/globals.css`: fluid heading sizes with `clamp()` on `AnimatedText`, body text at most about 70ch wide, and more vertical section spacing.
- [X] T044 [P] [US4] Accessibility in `src/styles/globals.css`, `src/components/Layout.js` and `src/components/NavBar.js`:
  - a visible `:focus-visible` ring in `primary`/`primaryDark`
  - a skip-to-content link before the nav, pointing to `#main`
  - `aria-label` on icon-only links and the theme and menu buttons
  - meaningful `alt` text for every image (replace `alt="Abdo"`)
  - check AA contrast for `text-dark/75` and the badges in both themes
- [X] T045 [P] [US4] Section reveal: wrap the About sections and project cards in a fade-up `motion` on scroll (`whileInView`, `once: true`, 0.4 s). `MotionConfig` disables it under reduced motion.
- [ ] T046 [US4] Owner approval gate: take light and dark, 375 px and 1440 px screenshots of Home and Projects (before from `master`, after from the branch) and get the owner's OK before T047.
- [X] T047 [US4] Apply the approved style to About (Experience, Recommendations, Skills, Education, Certifications) and the footer in `src/components/*.js`.
- [ ] T048 [US4] Run quickstart V4 (Lighthouse mobile ≥ 90 on all 4 categories for `/`, `/about` and `/projects`), V5 (360–1920 px, both themes), V6, V7 and V9, and fix any failures.

**Checkpoint**: the design is refreshed, accessible and approved.

---

## Phase 7: User Story 5: Contact and follow (P3)

**Goal**: clean contact paths, and no outdated résumé.

**Independent test**: quickstart V8, and US5 scenarios 1–3.

- [X] T049 [P] [US5] In `src/pages/index.js`, render the résumé button only when `profile.resumeUrl` is truthy. Otherwise show a "LinkedIn" button using the LinkedIn link from `profile.links`. Remove the link to the 2023 résumé, and delete `public/Resume.pdf` (the old file stays in git history).
- [X] T050 [P] [US5] In `src/data/profile.js`, set `links` to GitHub (`https://github.com/AbdelwahabTop`) and LinkedIn (`https://www.linkedin.com/in/abdelwahab-amgad/`), plus email. Remove X, Instagram and YouTube unless the owner says to keep them. `src/components/NavBar.js` renders from `profile.links` only.
- [X] T051 [US5] Update `src/components/HireMe.js` and `src/components/Footer.js` to use `profile.email` and the current year. Footer text: "Built with Next.js · © <year> Abdelwahab Amged".
- [X] T052 [US5] Verify quickstart V8: set `resumeUrl: "/resume.pdf"` locally, confirm the button returns, then revert to `null`.

---

## Phase 8: Polish and cross-cutting

- [X] T053 [P] Create one social preview image per page (1200×630 PNG): `public/og-home.png`, `public/og-about.png` and `public/og-projects.png`, showing name, headline and page title in the site palette. Reference them in `profile.meta`.
- [X] T054 [P] Replace the starter `README.md` with the owner's: what the site is, how to run it (`npm ci && npm run dev`), how to update content (`src/data/*`), how it deploys (Vercel from `master`), the live URLs, and how to add a résumé (drop the file in `public/` and set `profile.resumeUrl`).
- [ ] T055 [P] Add `public/robots.txt` (allow all, with a sitemap URL) and `public/sitemap.xml` listing `/`, `/about` and `/projects` on the production address.
- [X] T056 Replace `public/favicon.ico` with one based on the site `Logo` (initials), and remove the `website images/` folder of old screenshots if `README.md` no longer uses it.
- [ ] T057 Run the full [quickstart.md](./quickstart.md) V1–V12 and record pass/fail with the date at the bottom of `quickstart.md`.

---

## Dependencies and execution order

- **Setup (T001–T005)** → **Foundational (T006–T016)** → user stories.
- **US1 (T017–T024)** and **US2 (T025–T032)** can run in parallel after Foundational; they touch different data files, except `profile.js` (US1 only).
- **US3 (T033–T038)** can start after Setup (it deploys whatever is on `master`), but the production cut-over (T034 merge, T037) should wait for US1 and US2.
- **US4 (T039–T048)**: T039–T041 are independent bug fixes and can run any time after Setup. T042 needs T015 and T025. T047 needs the owner's approval in T046.
- **US5 (T049–T052)** needs T016 only.
- **Polish (T053–T057)** comes last. T055 and the T036 domain finish need the final address.

**Owner inputs** (blocking only their own task): agency details (T019), confirming old demos and the project picks (T030), the Vercel account (T033), the is-a.dev PR (T035), the Netlify decision (T037), design approval (T046), and whether to keep the "AWS certified" claim (T017).

## Parallel examples

```text
# Foundational: all data modules at once
T006 profile.js · T007 experience.js · T008 education.js · T009 certifications.js · T010 skills.js · T011 projects.js · T012 recommendations.js

# US1
T017 profile content · T018 scandiweb entry · T020 certification · T021 skills · T022 recommendations

# US2
T025 StatusBadge · T027 PMAI diagram · T028 Orbit · T029 prototypes

# US4
T042 bento grid · T043 typography · T044 accessibility · T045 section reveal
```

## Implementation strategy

1. **MVP = Setup + Foundational + US1**: the site tells the true 2026 story. It can ship on Vercel's `*.vercel.app` address right away (T033–T034).
2. **Add US2**: PMAI case study and Orbit. This is the full content refresh.
3. **Add US3**: cut over to is-a.dev and retire Netlify.
4. **Add US4 and US5**: design touches behind the approval gate, plus contact cleanup.
5. **Polish**: social previews, README, sitemap, and the full quickstart pass.
