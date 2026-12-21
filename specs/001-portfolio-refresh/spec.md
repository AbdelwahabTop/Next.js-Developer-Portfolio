# Feature Specification: Portfolio Refresh (Content, Design, Hosting)

**Feature Branch**: `001-portfolio-refresh` (no branch hook configured; work stays on current branch unless the owner creates one)

**Created**: 2026-12-20

**Status**: Draft

**Input**: User description: "This is my portfolio from 3 years ago, it is old and I want to update it: (1) move it to a better free host, ideally with a free domain; (2) update all content: since then I worked at one agency and then scandiweb, the longest and best work; (3) refresh the design with modern touches while keeping what already looks good. My biggest scandiweb project is PMAI (internal, not public, no landing page; do not touch the live system). Orbit is another project still being built, not yet hosted. LinkedIn and the career-record files may be used as sources. New CV not ready yet."

## Context

The current site has three pages (Home, About, Projects) with a dark/light theme and animated transitions. Its content stops in April 2023: two experience entries (internship, Upwork freelance), tutorial-era projects, an outdated résumé download, and social links that include personal/non-professional accounts. It is hosted on a free tier of a static/JAMstack host with no custom domain.

Since then the owner worked at an agency and then at scandiweb (Apr 2024 to Dec 2026), where they grew from Junior Magento Developer to the main, later sole, full-stack developer of an internal AI project-intelligence platform (PMAI), earned the Adobe Commerce Developer certification, and built AI prototypes and MCP demo servers.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Recruiter sees current, accurate experience (Priority: P1)

A recruiter or hiring manager opens the portfolio from a LinkedIn profile or application and, within a minute, understands who the owner is today: current role and title, years of experience, the scandiweb tenure and what was achieved there, the agency role before it, core skills and certification.

**Why this priority**: Outdated content is the main problem. A modern design on 2023 content still misrepresents the owner; updated content on the existing design already delivers value.

**Independent Test**: Open the Home and About pages and compare every stated fact (titles, employers, dates, skills, certification) against the career record and LinkedIn. No fact dated before 2023 is presented as current.

**Acceptance Scenarios**:

1. **Given** a visitor on the Home page, **When** the page loads, **Then** the headline and intro describe the owner's current positioning (see FR-002) and not the 2023 "front-end developer" framing.
2. **Given** a visitor on the About page, **When** they reach Experience, **Then** they see scandiweb (Apr 2024 to Dec 2026) first, then the agency role, then earlier roles, each with title, dates, location/remote and 2 to 5 outcome-focused bullets.
3. **Given** a visitor on the About page, **When** they reach Certifications, **Then** "Adobe Certified Professional, Adobe Commerce Developer (2024)" is listed.
4. **Given** the About page, **When** the visitor reaches Recommendations, **Then** they see short quotes from the two scandiweb recommendation letters (COO, HR Lead), each with the author's name, title and date, and no email address or signature.
5. **Given** the skills section, **When** viewed, **Then** it reflects the current stack (TypeScript, React, Node.js, SQL/Prisma, LLM integration, MCP, CI/CD, cloud, Magento 2) instead of the 2023 list.

---

### User Story 2 - Visitor understands flagship work without confidential details (Priority: P1)

A visitor opens the Projects page and sees PMAI as the featured project, described as a case study (problem, role, what was built, impact) even though it has no public link, followed by Orbit (marked in progress) and a curated set of other work.

**Why this priority**: PMAI is the owner's strongest work and the main differentiator, but it is private. Presenting it well and safely is the core content challenge.

**Independent Test**: Review the Projects page; confirm PMAI and Orbit appear with the right status labels, and that no confidential item listed in FR-008 appears anywhere on the site or in its source.

**Acceptance Scenarios**:

1. **Given** the Projects page, **When** it loads, **Then** PMAI is the first, featured entry, labeled as an internal/private product, with no live link and no link to the internal login URL.
2. **Given** the PMAI entry, **When** a visitor reads it, **Then** it explains the role (main and later sole developer, ~2.5 years, proof-of-concept to production), key capabilities (Jira/Tempo integrations, estimates/budgets/roadmaps/KPIs, UAT workflows, AI ticket grading and reporting, public API for other teams) and outcomes, in anonymised form.
3. **Given** the Orbit entry, **When** viewed, **Then** it is clearly labeled "In progress", describes the goal and the AI-engineering approach, and links only to a public repository if the owner chooses to make one public; otherwise no link.
4. **Given** older tutorial-era projects, **When** the page is viewed, **Then** only a curated subset remains (see FR-007), and every remaining live link works.

---

### User Story 3 - Site is reachable on a stable free host and a memorable address (Priority: P2)

The owner deploys the portfolio to a free hosting option chosen after comparing current free tiers, and the site is reachable at a memorable address the owner can put on a CV and LinkedIn. Every push to the main branch updates the live site automatically.

**Why this priority**: The site must be live to be useful, but it is live today on an older host, so this improves reliability and branding rather than unblocking value.

**Independent Test**: Push a trivial content change to the main branch and confirm the public address shows it within minutes, over a secure connection, with no hosting cost.

**Acceptance Scenarios**:

1. **Given** the hosting comparison, **When** it is completed, **Then** it lists at least three current free hosts with limits (bandwidth, build minutes, commercial-use rules, sleep/cold-start behaviour) and free domain/subdomain options, with a recommendation and verified sources dated 2026.
2. **Given** the chosen host, **When** the main branch changes, **Then** the site rebuilds and publishes automatically without manual steps.
3. **Given** the public address, **When** a visitor opens it over plain HTTP, **Then** they are redirected to a secure HTTPS address.
4. **Given** the old address, **When** a visitor follows an existing link to it, **Then** they reach the new site or a page pointing to it (where the old host allows).
5. **Given** the domain decision in FR-012, **When** it is implemented, **Then** the site is reachable at the approved free community subdomain, and the host's default subdomain still works.

---

### User Story 4 - Design feels current while keeping its identity (Priority: P3)

A visitor experiences a site that looks like a 2026 portfolio (refined typography, spacing, motion, and project presentation) while keeping the existing strengths the owner likes: dark/light theme, animated headings, page transitions and the overall layout.

**Why this priority**: The owner says the design already looks good; modern touches are a nice-to-have on top of correct content and hosting.

**Independent Test**: Compare before/after screenshots of each page in light and dark mode on desktop and mobile; run an accessibility and performance audit on each page.

**Acceptance Scenarios**:

1. **Given** any page, **When** viewed on a 375 px wide phone and a 1440 px desktop, **Then** no content overflows, overlaps or is cut off.
2. **Given** a visitor whose system asks for reduced motion, **When** they browse, **Then** large animations and page transitions are reduced or disabled.
3. **Given** the theme toggle, **When** switched, **Then** all sections, including new ones, render correctly in both themes, and the first visit follows the system preference.
4. **Given** the design refresh, **When** reviewed by the owner, **Then** they approve the direction before it is applied to every page.

---

### User Story 5 - Visitor contacts or follows the owner (Priority: P3)

A visitor who is interested can reach the owner quickly: email, LinkedIn and GitHub are easy to find, and a résumé download appears once the new CV exists.

**Why this priority**: Conversion matters but the existing "Hire me"/contact pattern already works; this story mainly cleans it up.

**Independent Test**: From any page, reach email, LinkedIn and GitHub in at most two interactions; confirm no link leads to an outdated or non-professional account unless the owner keeps it on purpose.

**Acceptance Scenarios**:

1. **Given** the new CV is not ready, **When** the site is published, **Then** the outdated 2023 résumé is not offered as current; the résumé button is hidden or replaced by a "Contact me / LinkedIn" action.
2. **Given** the new CV is provided later, **When** it is added, **Then** the résumé button returns with only a file swap, no layout changes.
3. **Given** the social links, **When** reviewed, **Then** only accounts the owner confirms as professional remain.

### Edge Cases

- A project's live demo link is dead (for example, an old free host that shut down): the project is removed or shown without a live link; no broken links ship.
- PMAI has no screenshots that can be shown publicly: the case study uses text, an abstract diagram or blurred/mock visuals containing no real client, ticket or financial data.
- Orbit's repository is private: the entry shows no link and says "In progress, not public yet".
- LinkedIn and the career record disagree (dates, titles): the career record wins for scandiweb; LinkedIn wins for the agency; the owner confirms any conflict.
- The chosen free host changes its free tier later: the site stays a plain build output so it can move to another free host without code changes.
- JavaScript is disabled or slow to load: main content (name, role, experience, projects, contact) is still readable.
- The free subdomain provider rejects or revokes the name: the host's default free subdomain remains a working fallback.

## Requirements *(mandatory)*

### Functional Requirements

**Content**

- **FR-001**: The site MUST present only facts that can be traced to the career record (`CV & LinkedIn - Ready to Use.md`, `Work Record - Detailed.md`), the owner's LinkedIn profile, or direct confirmation from the owner.
- **FR-002**: The Home page headline, intro and page metadata (title, description, social preview) MUST describe the owner's current positioning: an AI/full-stack engineer who builds AI-powered delivery and project-management tools and is growing toward technical project/product management. Wording highlights engineering depth plus delivery metrics, estimation and stakeholder work.
- **FR-003**: The Experience section MUST list, newest first: scandiweb (Web Developer (Full-Stack), joined as Junior Magento Developer, Remote, Apr 2024 to Dec 2026), the agency role (name, title, dates from LinkedIn), then the earlier internship and freelance roles, shortened.
- **FR-004**: Each experience entry MUST use outcome-focused bullets drawn from the anonymised CV text, for example proof-of-concept to production, ~10,000-ticket Jira sync, automated leadership reporting, security hardening and CI/CD, ~4.5K lines of dead code removed.
- **FR-005**: The Certifications section MUST include the Adobe Commerce Developer certification (2024); older certificates stay only if the owner keeps them.
- **FR-006**: The Skills section MUST reflect the current stack grouped by area (frontend, backend and data, AI and LLM, DevOps and cloud, e-commerce).
- **FR-007**: The Projects page MUST feature PMAI first, Orbit second (marked "In progress"), optionally the AI code-review prototype and the e-commerce MCP demo servers as smaller entries, and at most 4 earlier projects chosen for quality and working links.
- **FR-008**: The site and its source MUST NOT contain: client names, internal URLs (including the PMAI login address), colleague names or quotes (except the authors of recommendation letters written for the owner, per FR-021), email addresses or signatures of others, salary information, confidential metrics or figures not in the anonymised CV text, screenshots with real data, or anything obtained by accessing the live PMAI system.
- **FR-009**: The outdated résumé MUST NOT be offered as current; the site MUST allow a new résumé to be added later by replacing one file.
- **FR-021**: The About page MUST include a Recommendations section with excerpts from the owner's two recommendation letters: Rolands Popovs, COO, scandiweb (17 Dec 2026), and Kristaps Kalva, HR Lead, scandiweb, confirming employment 2 Apr 2024 to 15 Dec 2026. Excerpts MUST be quoted word for word. The full letters (PDFs with emails and a signature) are NOT published; the site says they are available on request.
- **FR-010**: Content MUST be stored in one place per section (not scattered through layout code), so the owner can update experience, projects and skills without touching design.

**Hosting and domain**

- **FR-011**: Before choosing a host, a comparison of current (2026) free hosting options and free domain/subdomain options MUST be produced, with limits, terms on personal/commercial use, and source links.
- **FR-012**: The site MUST be served at a free community subdomain (an "is-a.dev"-style service, chosen in the FR-011 comparison) with the host's free default subdomain kept working as a fallback in case the request is rejected or revoked.
- **FR-013**: The site MUST deploy automatically from the main branch and MUST be served over HTTPS at no hosting cost.
- **FR-014**: The site MUST remain portable: moving to another free host MUST NOT require content or design changes.

**Design**

- **FR-015**: The refresh MUST keep the current identity (layout, dark/light theme, animated headings, page transitions) and add modern touches limited to: typography and spacing refinement, card/bento-style project presentation, a featured case-study layout for PMAI, subtle hover and scroll motion, and status badges (for example "Internal", "In progress").
- **FR-016**: The site MUST honour the visitor's reduced-motion and colour-scheme preferences.
- **FR-017**: The site MUST meet WCAG 2.2 AA for colour contrast, keyboard navigation, visible focus and image alternative text.
- **FR-018**: The site MUST be fully usable from 360 px to 1920 px viewport widths.
- **FR-019**: Each page MUST have a unique title, description and social-share preview image.
- **FR-020**: Unneeded starter leftovers (demo API route, template README, unused images, starter metadata) MUST be removed or replaced with the owner's own.

### Key Entities

- **Experience entry**: employer, title (and earlier title if promoted), dates, location/remote, short summary, outcome bullets, optional employer link.
- **Project**: title, status (Live, Internal/private, In progress, Archived), summary, role, key capabilities, technologies, optional live link, optional repository link, visual (real, mock or abstract).
- **Certification**: name, issuer, year, optional verification link.
- **Recommendation**: author name, author title and company, date, excerpt quote, optional note "full letter available on request".
- **Skill group**: area name and list of skills.
- **Profile**: name, headline/positioning, intro, contact links, optional résumé file.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of experience, certification and project facts on the site match the career record, LinkedIn, or owner confirmation, with zero entries dated as current that ended before 2024.
- **SC-002**: In a 30-second look at the Home page, a reviewer can state the owner's current role, main employer and flagship project (checked with at least two people).
- **SC-003**: A search of the published site and repository finds zero items from the FR-008 exclusion list.
- **SC-004**: Zero broken links (internal and external) at publish time.
- **SC-005**: The site loads its main content in under 2.5 seconds on a typical mobile connection, and every page scores at least 90 for performance, accessibility, best practices and SEO in a standard audit.
- **SC-006**: Hosting cost is USD 0 per month; domain cost is also USD 0.
- **SC-007**: A push to the main branch is live on the public address within 10 minutes without manual steps.
- **SC-008**: The owner can update one experience bullet or project entry by editing a single content location in under 5 minutes.
- **SC-009**: The owner approves the refreshed design in light and dark mode on mobile and desktop.

## Clarifications

### Session 2026-12-20

- Q: Public positioning? → A: AI/full-stack engineer moving toward technical project/product management (FR-002).
- Q: Domain type? → A: Free community subdomain (is-a.dev style), host default subdomain as fallback (FR-012).

## Assumptions

- The agency employer's name, title and dates will come from the owner's LinkedIn profile, read through the browser connector, and the owner will confirm them.
- Only the anonymised CV text is used for public wording; the detailed work record is used only to understand context and pick highlights.
- The PMAI live system is never accessed; the local PMAI repository may be read only to understand features and stack, and nothing from it (code, data, screenshots, names) is copied to the site.
- Orbit's description comes from its local repository docs; it is shown as "In progress" until the owner deploys it.
- Recommendation letters were written for the owner to share with future employers, so quoting them publicly is within their purpose; only authors' contact details and signatures are withheld.
- Job title: the HR letter's official title is "Web Developer"; the CV wording "Full-Stack Developer" describes the work. The site shows "Web Developer (Full-Stack)" so it matches the letter and what an employment check will confirm.
- The site stays a three-page portfolio (Home, About, Projects); a blog/articles section is out of scope.
- The new CV will arrive later; until then no résumé download is offered.
- Existing social links (Twitter/X, Instagram, YouTube) are kept only if the owner confirms them as professional; GitHub, LinkedIn and email are kept.
- Upgrading the site's underlying framework and libraries to current supported versions is allowed when needed for hosting, security or the design work; it is not a goal in itself.
- Process preference: web research, reading docs and projects, and connector/browser work during planning and implementation will be delegated to a cheaper model to save cost.
