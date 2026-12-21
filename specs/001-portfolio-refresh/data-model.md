# Data Model: Portfolio Refresh

All content is static and lives in `src/data/*.js`, one module per section. There is no database and no runtime fetching. Exact field shapes are in [contracts/content-schema.md](./contracts/content-schema.md).

## Entities

### Profile (`src/data/profile.js`, single object)
- `name`, `headline` (FR-002 positioning), `intro` (2–3 sentences), `bio[]` (About paragraphs), `stats[]` (`{ value, suffix, label }`), `location` (for example "Cairo, Egypt · Remote")
- `email`, `links[]` (`{ label, href, icon }`): GitHub, LinkedIn, plus any other the owner keeps
- `resumeUrl`: `null` until the new CV exists. When it's `null`, the résumé button is not rendered (FR-009).
- `meta`: per page `{ title, description, ogImage }` (FR-019)

### ExperienceEntry (`src/data/experience.js`, ordered list, newest first)
- `company`, `companyUrl?`, `title`, `previousTitle?` (for example "joined as Junior Magento Developer")
- `start`, `end` (`"YYYY-MM"` or `"present"`), `location`
- `summary` (1 sentence), `highlights[]` (2–5 outcome bullets)
- `hidden?`: `true` hides an incomplete entry, such as the agency placeholder until confirmed

**Rules**: sorted by `start` descending. Each `highlights` entry is 160 characters or fewer. No client names (FR-008).

### Project (`src/data/projects.js`, ordered list)
- `slug`, `title`, `status`: one of `live`, `internal`, `in-progress`, `archived`
- `featured` (`true` only for PMAI), `summary`, `role?`, `period?`
- `caseStudy?` (`{ problem, built[], impact[] }`): PMAI only
- `tech[]`, `liveUrl?`, `repoUrl?`, `image?` (`{ src, alt }`, or an abstract visual)

**Rules**
- `status: internal` means `liveUrl` is absent.
- `status: in-progress` means `liveUrl` is absent, and `repoUrl` is set only once the repo is public.
- Order: PMAI, then Orbit, then optional AI prototypes, then up to 4 archived projects (FR-007).

**State transitions**: `in-progress → live` when Orbit is deployed; `live → archived` when a demo dies.

### Certification (`src/data/certifications.js`)
- `name`, `issuer`, `year?`, `verifyUrl?`, `description?` (short course summary, optional)

### Recommendation (`src/data/recommendations.js`)
- `author`, `authorTitle` (for example "COO, scandiweb"), `date` (`"YYYY-MM-DD"`), `quote` (exact excerpt), `fullLetterOnRequest` (boolean)

**Rules**: quotes are word for word from the letters. No author email or signature image (FR-008, FR-021). The original PDFs stay outside the repo.

### SkillGroup (`src/data/skills.js`)
- `area` (Frontend, Backend & Data, AI & LLM, DevOps & Cloud, E-commerce), `skills[]`

### EducationEntry (`src/data/education.js`)
- `title`, `school`, `period`, `summary`: carried over from the existing site
