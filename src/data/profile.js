// Single source for site-wide identity, links and per-page metadata (FR-010).
// icon keys map to components in src/components/icons.js via NavBar.
export const profile = {
  name: "Abdelwahab Amged",
  role: "AI & full-stack engineer",
  headline: "I build the software teams use to deliver projects.",
  intro:
    "At scandiweb I spent 2.5 years as the main, and later sole, developer of an AI project-management platform. I took it from proof of concept to a production system used by project managers, finance, data engineering and leadership.",
  availability: "Open to new roles",
  location: "Cairo, Egypt · Remote",
  email: "abdelwahab.elrayes@gmail.com",
  links: [
    { label: "GitHub", href: "https://github.com/AbdelwahabTop", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdelwahab-amgad/", icon: "linkedin" },
  ],
  // Opens in a new tab. A file in public/ ("/cv.pdf") works too; null hides the links.
  cvUrl: "https://drive.google.com/file/d/1g8x1xRQ83uE68Hd6au0myzj5b-bsNI44/view?usp=sharing",
  // Achievements on the Experience page. estimate: true marks figures estimated from the work record, not measured.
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
      title: "Abdelwahab Amged | AI & Full-Stack Engineer",
      description:
        "AI and full-stack engineer who builds project-delivery platforms, integrations and LLM features. Adobe Certified Commerce Developer, working remotely from Cairo.",
      ogImage: "/og-home.png",
    },
    experience: {
      title: "Experience | Abdelwahab Amged",
      description: "Work experience and technical skills of Abdelwahab Amged, AI and full-stack engineer.",
      ogImage: "/og-experience.png",
    },
    education: {
      title: "Certifications and education | Abdelwahab Amged",
      description: "Adobe Commerce and AWS certifications, civil engineering degree and software coursework.",
      ogImage: "/og-education.png",
    },
    projects: {
      title: "Projects | Abdelwahab Amged",
      description: "AI tools, internal platforms, client work and earlier projects by Abdelwahab Amged.",
      ogImage: "/og-projects.png",
    },
  },
};
