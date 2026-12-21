// Single source for site-wide identity, links and per-page metadata (FR-010).
// icon keys map to components in src/components/icons.js via NavBar.
export const profile = {
  name: "Abdelwahab Amged",
  headline: "AI & Full-Stack Engineer Building Tools That Help Teams Deliver.",
  intro:
    "I build AI-powered delivery and project-management tools: Jira and Tempo integrations, KPI reporting, approval workflows and LLM features. Adobe Certified Commerce Developer, growing toward technical project and product management.",
  bio: {
    paragraphs: [
      "I'm a full-stack AI developer. For 3 years, I've been the main developer, and later the sole developer, of an AI-powered project management platform. I took it from proof of concept to a production system used by project managers, finance, data engineering, and leadership.",
    ],
    servicesTitle: "What I can help you with:",
    services: [
      { title: "Custom web platforms", text: "dashboards, workflows, approvals and user access, from first idea to production" },
      { title: "AI features", text: "assistants that review work, catch problems early and turn data into clear answers, and MCP servers that connect your tools" },
      { title: "Automation and integrations", text: "connecting the tools you already use, with automatic reports and alerts" },
      { title: "Reliability", text: "faster apps, cleaner data models, security hardening, tests and CI/CD" },
    ],
    tech: "React, TypeScript, Node.js, Python, SQL, Prisma, Docker, AWS, GitHub Actions, OpenAI, Anthropic, MCP",
  },
  location: "Cairo, Egypt · Remote",
  email: "abdelwahab.elrayes@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/AbdelwahabTop", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelwahab-amgad/", icon: "linkedin" },
  ],
  resumeUrl: null,
  // Achievements on the About page. estimate: true marks figures estimated from the work record, not measured.
  achievements: [
    {
      value: 3,
      suffix: "+",
      title: "Years shipping full-stack and AI products",
      detail:
        "Main, and later sole, developer of an AI-powered project management platform. I took it from proof of concept to a production system used by four departments: project management, finance, data engineering and leadership.",
    },
    {
      value: 100,
      suffix: "+",
      title: "Hours of manual reporting saved monthly",
      detail:
        "I built 10+ automated email reports covering budgets, overspending, progress, KPIs and team planning. They replaced spreadsheets that project managers and finance used to fill in by hand, saving each person about 1.5 to 2 hours a week.",
      estimate: true,
    },
    {
      value: 3,
      suffix: "x",
      title: "Faster app after a performance redesign",
      detail:
        "I reworked how the app handles its data so screens open with results already prepared instead of working them out on every visit. I also fixed a recurring outage, so teams could rely on it every day.",
      estimate: true,
    },
    {
      value: 50,
      suffix: "%",
      title: "Fewer unclear tickets reaching developers",
      detail:
        "I built an AI reviewer that grades every Jira ticket against quality rules, alerts the author overnight and suggests clearer wording. Vague tickets get fixed before a developer starts work, not halfway through it.",
      estimate: true,
    },
  ],
  meta: {
    home: {
      title: "Abdelwahab Portfolio",
      description: "Portfolio of Abdelwahab Amged, a web developer.",
      ogImage: "/og-home.png",
    },
    about: {
      title: "Abdelwahab | About Page",
      description: "About Abdelwahab Amged: biography, skills, experience and education.",
      ogImage: "/og-about.png",
    },
    projects: {
      title: "Abdelwahab | Projects Page",
      description: "Projects built by Abdelwahab Amged.",
      ogImage: "/og-projects.png",
    },
  },
};
