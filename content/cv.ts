// Web CV, from Resume_Sraban_Roy.docx. Phone number and visa subclass are deliberately left out of the public version.

export const cv = {
  name: "Sraban Roy",
  title: "AI Business Consultant and Analyst · Requirements · Data and Compliance · Agile Delivery",
  contact: [
    { label: "Location", value: "Geelong, VIC" },
    { label: "Email", value: "srabanroy@gmail.com", href: "mailto:srabanroy@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/srabanroy", href: "https://www.linkedin.com/in/srabanroy" },
    { label: "GitHub", value: "github.com/srabanroy", href: "https://github.com/srabanroy" },
  ],
  summary:
    "Business Analyst with 5+ years of experience delivering enterprise software, ERP and data solutions across healthcare, security, government and technology. Progressed through four roles at SELISE GROUP and now leads business analysis on compliance-critical engagements for global clients including McKesson (Fortune 10 healthcare), DELTAgroup AG (European security, GDPR), Mitsubishi Fuso (Japan) and US Federal Government programmes. Strengths in requirements elicitation, stakeholder workshops, process mapping, user stories, UAT and Agile delivery. Completing a Master of Applied Artificial Intelligence (Business Analytics) at Deakin University.",
  skills: [
    {
      group: "Business analysis",
      items: "Requirements elicitation and engineering · BRDs · Functional specifications · Use cases · User stories, epics and acceptance criteria · Gap analysis · Solution design",
    },
    {
      group: "Process and delivery",
      items: "Process mapping · Workflow diagrams · Agile and Scrum · Sprint planning · Backlog refinement · UAT · Change requests · Risk analysis · Business cases",
    },
    {
      group: "Data and compliance",
      items: "Data requirements · Data mapping · Business rules · Data governance · Regulatory documentation · GDPR concepts · Audit readiness",
    },
    {
      group: "Data and AI",
      items: "AI-powered BI and no-code analytics · PostgreSQL · Data modelling and relationships · Model evaluation · Python and scikit-learn",
    },
    {
      group: "Stakeholders",
      items: "Discovery workshops · Stakeholder interviews · Client-facing communication · Cross-functional collaboration · Proposals · Presentations and reporting",
    },
    {
      group: "Tools",
      items: "Jira · Confluence · Miro · Mural · draw.io · Figma · Trello · SharePoint · Visio · Microsoft 365 · Python · PostgreSQL",
    },
  ],
  experience: [
    {
      role: "Business Solutions Manager, Lead Business Analyst",
      org: "bracIT Services · Richmond, VA, USA (remote)",
      period: "Feb 2025 to present",
      bullets: [
        "Lead requirements engineering across software and data solutions: gathering, analysing, documenting and validating requirements with technical and operational stakeholders.",
        "Lead BA on a compliance data project for McKesson, translating data handling, classification and audit requirements into business rules and delivery-ready documentation.",
        "Primary client liaison across IT, operations and compliance teams throughout the delivery lifecycle.",
        "Prepare BRDs, workflow diagrams and validation materials; support UAT readiness and sign-off in a regulated environment.",
      ],
    },
    {
      role: "Delivery Manager",
      org: "Pathfinder Tech Corporations · Atlanta, GA, USA (remote)",
      period: "Feb 2025 to present",
      bullets: [
        "Coordinate the development lifecycle, release management, milestones and cross-functional communication for an AI-powered product.",
        "Develop pitch materials and solution documentation that translate technical capability into business value.",
      ],
    },
    {
      role: "Business Analyst, US Federal Government contracts",
      org: "Infospekta · Atlanta, GA, USA (remote)",
      period: "Feb 2025 to present",
      bullets: ["Support IT contract submissions for US federal programmes (SBA, GASMAS IT): proposals, compliance documentation and procurement-aligned responses."],
    },
    {
      role: "Product Manager → Business Analyst → Senior Business Analyst → Business Consultant",
      org: "SELISE GROUP · Dhaka, Bangladesh",
      period: "Sep 2022 to Feb 2025",
      bullets: [
        "Progressed through four roles in under three years.",
        "Delivered GDPR-aligned requirements for a European security-services ERP (DELTAgroup AG): personnel data handling, audit trails and privacy-aware reporting.",
        "Facilitated discovery workshops and stakeholder interviews; explained options and delivery impact through process maps, user stories and solution documents.",
        "Ran sprint planning and backlog management; prepared business cases and cost-benefit analyses for senior stakeholders.",
        "Created user stories, epics and acceptance criteria for product development and client onboarding; managed scope, change requests and delivery documentation.",
      ],
    },
    {
      role: "Business Analyst",
      org: "Apsis Solutions · Dhaka, Bangladesh",
      period: "Mar 2022 to Aug 2022",
      bullets: ["Led business process reviews and requirements analysis, delivering actionable insights and ensuring solutions matched business needs."],
    },
    {
      role: "Product Manager",
      org: "Ultravege Technologies · Dhaka, Bangladesh",
      period: "Jan 2021 to Feb 2022",
      bullets: ["Performed requirements analysis and operational workflow optimisation with cross-functional teams."],
    },
  ],
  projects: [
    { name: "No-code AI analytics on a live pricing database", detail: "Connected an existing PostgreSQL database to an AI-powered BI platform (read-only JDBC) so analysts can report and forecast by prompting; deterministic queries, data never leaves its source" },
    { name: "Hospital management system MVP", detail: "Product and system design · requirements, feature mapping and user journeys for a 100-bed charity hospital" },
    { name: "McKesson: healthcare compliance data", detail: "Lead BA · business rules, data mapping, stakeholder coordination and UAT for a compliance tracking and reporting tool" },
    { name: "DELTAgroup AG: security services ERP", detail: "Senior BA · GDPR-aligned requirements across Swiss and EU jurisdictions" },
    { name: "Mitsubishi Fuso: parts tracking and compliance", detail: "BA · traceability, supply chain compliance rules and regulatory reporting specifications" },
    { name: "Heart attack prediction reproduction", detail: "Deakin · reproduced a published model and identified data leakage affecting its headline accuracy" },
  ],
  education: [
    {
      degree: "Master of Applied Artificial Intelligence (Business Analytics)",
      org: "Deakin University · Geelong, VIC",
      period: "In progress",
      note: "High Distinctions in all units to date, average 90. Machine learning, mathematics for AI, human-aligned AI and professional practice.",
    },
    {
      degree: "Bachelor of Computer Science and Engineering",
      org: "North South University · Dhaka",
      period: "2021",
      note: "Systems development, project management, requirements analysis and modelling, enterprise systems, AI.",
    },
  ],
  additional: [
    { label: "Work rights", value: "Student visa with Australian work rights (part-time and casual)" },
    { label: "References", value: "Available on request" },
  ],
};
