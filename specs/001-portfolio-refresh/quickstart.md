# Quickstart: Validate the Portfolio Refresh

## Prerequisites
- Node.js 20.9+ (the machine has 24), npm
- Chrome, for audits

## Build and run locally
```bash
npm ci
npm run lint
npm run build          # static export: must finish with no errors and produce out/
npx serve out          # serves the exported site at http://localhost:3000
```

## Validation scenarios

| # | Check | How | Expected |
|---|---|---|---|
| V1 | Content accuracy (SC-001, US1) | Read Home and About and compare against `CV & LinkedIn - Ready to Use.md` | scandiweb shown first, Apr 2024 – Dec 2026; Adobe cert listed; nothing pre-2024 shown as current |
| V2 | Confidentiality (SC-003, FR-008) | `grep -rniE "pmai\.scandiweb\|@scandiweb\.com\|login\|salary\|tempo token\|$PRIVATE_NAMES" src public out` | set `PRIVATE_NAMES` locally to client and colleague names, joined by `\|`; no matches (the word "login" may only appear in unrelated archived project names) |
| V2b | Recommendations (FR-021) | Compare the About page quotes with the two letter PDFs | quotes match word for word; no email or signature; PDFs are not in `public/` |
| V3 | Links (SC-004) | `npx linkinator out --recurse --skip "mailto:"` | 0 broken links |
| V4 | Audits (SC-005, FR-017) | Lighthouse (mobile) on `/`, `/about`, `/projects` | ≥ 90 in all four categories |
| V5 | Responsive (FR-018) | DevTools at 360, 375, 768, 1440, 1920 px, light and dark | no overflow, overlap or clipping |
| V6 | Theme (US4-3) | Clear site data, set the OS to dark, reload; then toggle | first load is dark and shows no flash; the toggle choice persists |
| V7 | Reduced motion (FR-016) | DevTools → Rendering → emulate `prefers-reduced-motion: reduce` | no full-screen page transition and no large animations |
| V8 | Résumé (FR-009) | `profile.resumeUrl = null` | no résumé button; setting a path brings it back |
| V9 | No-JS (edge case) | Disable JavaScript and reload each page | name, role, experience, projects and contact are readable |
| V10 | Deploy (SC-007, US3) | Push a one-word change to `master` | live on `*.vercel.app` within 10 minutes, over HTTPS |
| V11 | Domain (FR-012) | After the is-a.dev PR is merged, open `https://<name>.is-a.dev` | serves the site with a valid certificate; `*.vercel.app` still works |
| V12 | Portability (FR-014) | Upload `out/` to any static host, or open it with `npx serve out` | identical site with no code changes |
