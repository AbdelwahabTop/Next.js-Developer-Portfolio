# Research: Portfolio Refresh

**Date**: 2026-12-20 · **Feature**: [spec.md](./spec.md)

Hosting and domain research was done by a cheaper-model research agent from official docs (sources below). Repo facts come from reading this repo, Orbit and the local PMAI copy (read-only). LinkedIn could not be read because the Chrome extension was not connected.

---

## R1. Hosting (FR-011, FR-013, FR-014)

**Decision**: **Vercel Hobby**, deploying the site as a **static export** (plain HTML/CSS/JS build output) with auto-deploy from `master` on GitHub (`AbdelwahabTop/Next.js-Developer-Portfolio`).

**Rationale**
- Free, HTTPS, automatic deploys from GitHub, previews for every branch. Hobby is "personal or non-commercial use"; a job-seeking portfolio qualifies.
- Limits are far above a portfolio's needs: 100 GB transfer and 1M requests per month, 100 deploys/day.
- Static export makes the site host-independent (FR-014): the same `out/` folder runs on Cloudflare, GitHub Pages or Netlify with no content or design change.
- is-a.dev has an official Vercel guide (R2).

**Alternatives considered**

| Host | Why not chosen |
|---|---|
| Netlify Free (current) | Since 2025-09 it uses 300 credits/month with a hard stop that pauses **all** sites ("Site not available"). Each production deploy costs 15 credits. This may explain why every old `*.netlify.app` demo timed out in our link check (unconfirmed). |
| Cloudflare Workers static assets | Unlimited free static requests, and a strong **fallback**. More setup (Workers, custom 404); terms not verified. |
| GitHub Pages | Free, static only, and also a good fallback. Needs an Actions workflow and gives no preview deploys. |

**Risk**: Vercel may pause Hobby projects that break fair use. That's unlikely for a static portfolio, and the static export lets the site move in under an hour.

## R2. Free domain (FR-012)

**Decision**: **is-a.dev** subdomain (for example `abdelwahab.is-a.dev`; the exact name is checked for availability at PR time), with `<project>.vercel.app` as the fallback that always keeps working.

**How**: in Vercel, open Project → Settings → Domains, add the subdomain, untick the www redirect and choose "Continue manually" to get the values. Then open a PR to `github.com/is-a-dev/register` adding:
- `domains/<name>.json`: owner GitHub username and an **A record** set to the IP Vercel shows (currently `216.198.79.1`; copy it from Vercel rather than this doc).
- `domains/_vercel.<name>.json`: a **TXT record** with Vercel's verification value.

**Constraints**: root subdomains are for developer portfolios and non-commercial dev projects, which fits. Volunteers review PRs with no fixed time (532 PRs were open), and DNS goes live minutes after merge. The PR must be written by the owner: the maintainers reject AI-generated requests. Abuse leads to removal, and there's no stated inactivity rule.

**Alternatives considered**: js.org (now only for JS libraries and tools, so a portfolio won't qualify); eu.org (reported closed to new registrations in April 2026, unverified); us.kg, pp.ua and thedev.id (status unverified, so reliability risk). A paid domain was rejected by the owner (Q2: B).

## R3. Framework and library versions

**Decision**: Upgrade to the current stable Next.js, React 19 and `framer-motion` (latest major), staying on the **Pages Router** in JavaScript. Keep Tailwind CSS on **3.4** (minor bump only).

**Rationale**: Next 13.2 and React 18.2 are past support, and security fixes and Vercel's defaults expect current versions. The Pages Router is still supported, and moving to the App Router would rewrite every page with no benefit to visitors. The codebase has about 2,000 lines, so the upgrade is small. Tailwind 4 changes the config format, would touch every class/config file for no visitor-facing gain, and can be done later.

**Alternatives**: App Router plus TypeScript plus Tailwind 4 rewrite. That was rejected: it costs more over the site's life and isn't needed by any requirement.

## R4. Images under static export

**Decision**: Use `images: { unoptimized: true }` and commit **pre-optimized** images: WebP, sized to their largest display width, profile photo at most about 150 KB, project covers at most about 120 KB each. Delete unused images (about 40 files from the starter and tutorial era).

**Rationale**: a static export can't use the on-demand image optimizer. Pre-optimizing once keeps SC-005 (performance ≥ 90) and portability.

## R5. Content storage (FR-010)

**Decision**: Plain JS data modules in `src/data/` (`profile.js`, `experience.js`, `projects.js`, `skills.js`, `education.js`, `certifications.js`), imported by the components. Shapes are in [contracts/content-schema.md](./contracts/content-schema.md).

**Rationale**: one file per section, no new dependency, and an edit takes under 5 minutes (SC-008). Markdown/MDX or a CMS would add tooling for roughly 20 entries.

## R6. Theme and motion bugs found in the current code

- `src/components/hooks/useThemeSwitcher.js` queries `(prefer-color-scheme: dark)`. The correct name is **`prefers-color-scheme`**, so the system preference is never detected (fails US4 scenario 3). It also saves the system choice to `localStorage`, which locks it, and the theme flashes on load.
  **Decision**: fix the query name, store a choice only when the visitor clicks the toggle, and add a tiny inline script in `_document.js` that sets the `dark` class before first paint.
- No reduced-motion support (FR-016).
  **Decision**: wrap the app in framer-motion `MotionConfig reducedMotion="user"`, and skip the full-screen `TransitionEffect` when the visitor prefers reduced motion.

## R7. Design refresh direction (FR-015)

**Decision**: keep the layout, colours (`primary #B63E96` / `primaryDark #58E6D9`), Montserrat, animated headings and transitions. Add:
1. **Project cards**: a bento-style grid with a large PMAI case-study card and smaller cards, rounded corners, subtle borders and gentle hover lift; status badges (Internal, In progress, Live, Archived).
2. **PMAI case-study block**: Problem → Role → What I built → Impact, with an abstract diagram instead of screenshots (FR-008).
3. **Typography and spacing**: fluid heading sizes with `clamp()`, a shorter line length for body text, and more whitespace.
4. **Motion**: shorter page transition (0.8 s → about 0.5 s), fade-up on scroll for sections, and every animation turned off when the visitor prefers reduced motion.
5. **Accessibility**: visible focus rings, a skip-to-content link, alt text, and AA contrast checked in both themes (FR-017).
6. **Social links**: GitHub, LinkedIn and email are kept. X, Instagram and YouTube are removed unless the owner keeps them (spec assumption).

The owner approves a before/after of the Home and Projects pages before the change rolls out to every page (US4 scenario 4).

## R8. Old projects (FR-007)

Link check on 2026-12-20: all 14 GitHub repo links return 200. All 10 `*.netlify.app` demos timed out, while netlify.com itself loaded, so the demos are probably paused or gone. The owner should confirm in a browser.

**Decision**: keep at most 4 earlier projects, shown with a GitHub link and a demo link only if the demo is confirmed working. Suggested: Crwn Clothing (React/Redux/GraphQL e-commerce), Evo Gym (TypeScript/Tailwind), CMS (PHP MVC), Kemet Travel (featured client-style site). The owner can swap any of them.

## R9. Content sources

| Section | Source |
|---|---|
| scandiweb role, bullets, tech, certification | `CV & LinkedIn - Ready to Use.md` (anonymised, public wording) |
| PMAI case study | the same file; context from `Work Record - Detailed.md` and the local PMAI repo (stack only: React, Vite, Tailwind, shadcn/Radix, TanStack Query, Node/Express, Prisma, Jest, OpenAI/Anthropic SDKs, MCP SDK) |
| Orbit | its local repo: a self-hosted, single-owner social-media reader (Instagram, TikTok, Facebook, X) with dedup, a daily time budget and a saved-posts library. FastAPI/SQLite with React 19/TypeScript/Tailwind 4/shadcn, on Docker Compose. AI-engineering practices: spec-driven development (6 specs), AI-context and invariants docs, boundary tests, and "every flow works without AI". No public remote yet. |
| Agency role (before scandiweb) | **Open**: LinkedIn unreadable. The owner supplies name, title and dates, or reconnects the Chrome extension. A placeholder entry is hidden until filled. |
| Earlier roles, education | the existing site content, shortened |

## Sources

- https://vercel.com/docs/plans/hobby · https://vercel.com/docs/limits/fair-use-guidelines · https://vercel.com/legal/terms
- https://www.netlify.com/pricing/ · https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/how-credits-work/
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits
- https://github.com/is-a-dev/register · https://docs.is-a.dev/ · https://docs.is-a.dev/guides/vercel/
- https://github.com/js-org/js.org
