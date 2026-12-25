# Abdelwahab Amged: Portfolio

Personal portfolio built with Next.js, Tailwind CSS and Framer Motion. It is a static export (`out/`), so it runs on any static host.

## Run

```bash
npm ci && npm run dev      # http://localhost:3000
npm run build              # writes the static site to out/
```

## Update content

All content lives in `src/data/*` (profile, experience, education, certifications, skills, projects, recommendations). Components only render it.

The CV link is `profile.cvUrl` in `src/data/profile.js`: a public URL, or a file in `public/` (for example `"/cv.pdf"`). While it is `null`, no CV link is shown.

## Deploy

Vercel (Hobby) deploys from `master`. Live URL: _to be added after the first deploy (spec task T033)._
