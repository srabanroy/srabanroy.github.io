// Web CV, from Sraban_Roy_CV.docx (Dec 2026 LinkedIn version). Phone number and visa subclass are deliberately left out of the public version.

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
    "Business analyst and consultant with 5+ years delivering enterprise software, ERP and data-compliance solutions for clients in healthcare, security services, automotive and government across the US, Europe and Japan. Led business analysis for a data-compliance programme at McKesson (Fortune 10 healthcare) and coordinated five client teams on a 20-module ERP valued at over CHF 1M for DELTAgroup AG. Studying a Master of Applied Artificial Intelligence (Business Analytics) at Deakin University with High Distinctions in every unit so far, combining BA practice with machine learning and data analytics.",
  skills: [
    {
      group: "Business analysis",
      items: "Requirements elicitation and engineering · BRDs · Functional specifications · Use cases · User stories, epics and acceptance criteria · Gap analysis · Solution design",
    },
    {
      group: "Process and delivery",
      items: "Process mapping · Workflow diagrams · Agile and Scrum · Sprint planning · Backlog refinement · Release management · Change control · UAT and sign-off · Risk analysis · Business cases and cost-benefit analysis",
    },
    {
      group: "Data and compliance",
      items: "Data requirements and mapping · Business rules · Data governance · GDPR and data anonymisation · Audit trails · Logging and alerting requirements · Regulatory documentation",
    },
    {
      group: "Data and AI",
      items: "AI-powered BI and no-code analytics · PostgreSQL · Data modelling and relationships · Model evaluation · Python and scikit-learn",
    },
    {
      group: "Stakeholders",
      items: "Discovery workshops · Stakeholder interviews · Multi-team coordination · Conflict resolution · Client-facing presentations · Proposals",
    },
    {
      group: "Tools",
      items: "SQL · Excel · Jira · Confluence · Miro · Mural · draw.io · Figma · Trello · SharePoint · Visio · Microsoft 365 · Generative AI tools · Python · PostgreSQL",
    },
  ],
  experience: [
    {
      role: "Business Solutions Consultant (contract)",
      org: "bracIT Services · Richmond, VA, USA (remote)",
      period: "Jul 2026 to present",
      bullets: [
        "Provide business analysis and delivery support to bracIT client engagements on a contract basis alongside full-time study.",
        "Delivery manager for Pathfinder Tech's AI-powered product: release management, milestones, cross-functional communication and client-facing solution documentation.",
      ],
    },
    {
      role: "Business Solutions Manager, Lead Business Analyst",
      org: "bracIT Services · Richmond, VA, USA (remote)",
      period: "Mar 2025 to Jun 2026",
      bullets: [
        "Led business analysis for a data-compliance programme at McKesson (Fortune 10 healthcare, USA and Canada), defining around 20 custom data-connection compliance rules by analysing data-flow patterns.",
        "Gathered and documented requirements for compliance controls, including a web application firewall, EDP, and a centralised logging and alerting system.",
        "Primary liaison across client IT, operations and compliance teams; prepared BRDs, workflow diagrams and UAT materials for stakeholder sign-off in a regulated environment.",
        "Supported US Federal Government IT contract submissions (SBA, GASMAS IT) for client Infospekta: proposals, compliance documentation and procurement responses.",
      ],
    },
    {
      role: "Product Development Manager → Business Analyst → Senior Business Analyst → Business Consultant",
      org: "SELISE Digital Platforms · Dhaka, Bangladesh",
      period: "Sep 2022 to Feb 2025",
      bullets: [
        "Promoted through four roles in under three years.",
        "Lead BA on DELTAgroup AG's (Switzerland) 20-module security-services ERP, valued at over CHF 1M, covering HR and payroll, workforce management and scheduling, and a companion mobile app.",
        "Coordinated five DELTAgroup teams that each owned modules, resolving conflicting requirements and keeping decision and change logs across the programme.",
        "Delivered GDPR-aligned requirements including personnel-data anonymisation, audit trails and privacy-aware reporting; managed release planning.",
        "Ran sprint planning and backlog refinement; prepared business cases and cost-benefit analyses for senior stakeholders. The project team won SELISE's Collaboration Excellence Award (2024).",
        "As Business Consultant, led client discovery and prepared proposals, forecasts and solution materials for digital transformation opportunities.",
        "Earlier, wrote user stories, epics and acceptance criteria for product development and client onboarding, and managed product scope, change requests and delivery documentation.",
      ],
    },
    {
      role: "Business Analyst",
      org: "Apsis Solutions · Dhaka, Bangladesh",
      period: "Mar 2022 to Aug 2022",
      bullets: ["Led business process reviews and requirements analysis, turning findings into actionable recommendations for stakeholders."],
    },
    {
      role: "Product Manager",
      org: "Ultra Verge Technologies · Dhaka, Bangladesh",
      period: "Jan 2021 to Feb 2022",
      bullets: ["Performed requirements analysis and operational workflow optimisation with cross-functional teams."],
    },
  ],
  projects: [
    { name: "No-code AI analytics on a live pricing database", detail: "Connected an existing PostgreSQL database to an AI-powered BI platform (read-only JDBC) so analysts can report and forecast by prompting; deterministic queries, data never leaves its source" },
    { name: "Hospital management system MVP", detail: "Product and system design · requirements, feature mapping and user journeys for a 100-bed charity hospital" },
    { name: "McKesson: healthcare data compliance", detail: "Lead BA · around 20 data-connection compliance rules from data-flow analysis; requirements for firewall, logging and alerting controls; UAT and sign-off" },
    { name: "DELTAgroup AG: security services ERP", detail: "Lead BA · 20-module ERP valued at over CHF 1M, five client teams, GDPR-aligned requirements; Collaboration Excellence Award 2024" },
    { name: "Mitsubishi Fuso: parts tracking and compliance", detail: "BA · traceability, supply chain compliance rules and regulatory reporting specifications" },
    { name: "Heart attack prediction reproduction", detail: "Deakin · reproduced a published model and identified data leakage affecting its headline accuracy" },
  ],
  education: [
    {
      degree: "Master of Applied Artificial Intelligence (Professional), Business Analytics",
      org: "Deakin University · Victoria",
      period: "Jul 2026 to mid-2028 (expected)",
      note: "High Distinctions in all units to date, average 90: Machine Learning, Mathematics for AI, Professional Practice and Human-Aligned AI.",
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
