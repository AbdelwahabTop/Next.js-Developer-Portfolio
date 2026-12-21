# Contract: Content Modules → Components

The site exposes no API. Its only internal interface is between the content modules in `src/data/` and the components that render them. Components must render any valid data below without layout changes. Optional fields that are missing render nothing, never an empty element.

```js
// src/data/profile.js
export const profile = {
  name: "Abdelwahab Amged",
  headline: "string",            // FR-002
  intro: "string",
  bio: ["string"],                // About page biography paragraphs
  location: "string",
  email: "string",
  links: [{ label: "GitHub", href: "https://…", icon: "github" }], // icon keys from components/icons.js
  resumeUrl: null,               // or "/resume.pdf"; null hides the button
  stats: [{ value: 15, suffix: "+", label: "string" }], // About page counters
  meta: { home: { title, description, ogImage }, about: {…}, projects: {…} },
};

// src/data/experience.js
export const experience = [{
  company: "scandiweb", companyUrl: "https://…", title: "Web Developer (Full-Stack)",
  previousTitle: "Junior Magento Developer", start: "2024-04", end: "2026-12", // HR letter: 02.04.2024 to 15.12.2026
  location: "Remote", summary: "string", highlights: ["string"], hidden: false,
}];

// src/data/projects.js
export const projects = [{
  slug: "pmai", title: "string", status: "internal" | "in-progress" | "live" | "archived",
  featured: true, summary: "string", role: "string", period: "2024–2026",
  caseStudy: { problem: "string", built: ["string"], impact: ["string"] },
  tech: ["React"], liveUrl: undefined, repoUrl: undefined,
  image: { src: "/images/projects/x.webp", alt: "string" },
}];

// src/data/skills.js         export const skillGroups = [{ area: "AI & LLM", skills: ["…"] }];
// src/data/certifications.js export const certifications = [{ name, issuer, year?, verifyUrl?, description? }];
// src/data/recommendations.js export const recommendations = [{ author, authorTitle, date /* "YYYY-MM-DD" or null */, dateLabel? /* shown when date is null */, quote, fullLetterOnRequest: true }];
// src/data/education.js      export const education = [{ title, school, period, summary }];
```

## Rendering rules
- `status` sets the badge text: Live, Internal, In progress, Archived.
- `featured: true` renders the large case-study card. Only one project may be featured.
- External links open in a new tab with `rel="noopener noreferrer"`.
- Entries with `hidden: true` are left out.
- Dates render as "Apr 2024 – Dec 2026".

## Confidentiality contract (FR-008)
No value in `src/data/` or `public/` may contain a client name, an internal URL (including any `scandiweb.com` subdomain other than the public company site), a colleague name, salary information, or a screenshot of real data. Checked by the confidentiality scan in [quickstart.md](../quickstart.md).
