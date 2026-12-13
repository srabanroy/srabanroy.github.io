// Web CV, matching Sraban_Roy_CV.docx (Dec 2026) line for line. Left out of the public page on
// purpose: phone number, visa subclass, the availability lines and Power BI.

export const cv = {
  name: "Sraban Roy",
  title: "Business Analyst | Data & AI | Healthcare & Enterprise Compliance",
  contact: [
    { label: "Location", value: "Melbourne, VIC" },
    { label: "Email", value: "srabanroy@gmail.com", href: "mailto:srabanroy@gmail.com" },
    { label: "LinkedIn", value: "linkedin.com/in/srabanroy", href: "https://www.linkedin.com/in/srabanroy" },
  ],
  summary:
    "Business Analyst with 5+ years delivering enterprise software, ERP and data-compliance solutions for clients in healthcare, security services, automotive and government across the US, Europe and Japan. Led business analysis for a data-compliance programme at McKesson (Fortune 10 healthcare) and coordinated five client teams on a 20-module ERP valued at over CHF 1M for DELTAgroup AG. Now studying a Master of Applied Artificial Intelligence (Business Analytics) at Deakin University with High Distinctions in every unit so far, combining BA practice with machine learning and data analytics.",
  skills: [
    { group: "Business Analysis", items: "Requirements elicitation | BRDs and functional specifications | User stories, epics and acceptance criteria | Business rules | Gap analysis | UAT and sign-off" },
    { group: "Process & Delivery", items: "Process mapping | Agile / Scrum | Sprint planning and backlog refinement | Release management | Change control | Business cases and cost-benefit analysis" },
    { group: "Data & Compliance", items: "Data requirements and mapping | Data governance | GDPR and data anonymisation | Audit trails | Logging and alerting requirements" },
    { group: "Stakeholders", items: "Discovery workshops | Multi-team coordination | Conflict resolution | Client-facing presentations | Proposals" },
    { group: "Tools", items: "SQL | Excel | Jira | Confluence | Miro | Figma | Visio | SharePoint | Microsoft 365 | Generative AI tools" },
  ],
  experience: [
    {
      org: "bracIT Services",
      place: "Richmond, VA, USA (Remote)",
      period: "Mar 2025 – Present",
      roles: [
        {
          role: "Business Solutions Consultant (Contract)",
          period: "Jul 2026 – Present",
          bullets: [
            "Provide business analysis and delivery support to bracIT client engagements on a contract basis alongside full-time study.",
            "Delivery manager for Pathfinder Tech's AI-powered product: release management, milestones, cross-functional communication and client-facing solution documentation.",
          ],
        },
        {
          role: "Business Solutions Manager – Lead Business Analyst (Full-time)",
          period: "Mar 2025 – Jun 2026",
          bullets: [
            "Led business analysis for a data-compliance programme at McKesson (Fortune 10 healthcare, USA/Canada), defining around 20 custom data-connection compliance rules by analysing data-flow patterns.",
            "Gathered and documented requirements for compliance controls including a web application firewall (WAF), EDP, and a centralised logging and alerting system.",
            "Acted as primary liaison across client IT, operations and compliance teams; prepared BRDs, workflow diagrams and UAT materials for stakeholder sign-off in a regulated environment.",
            "Supported US Federal Government IT contract submissions (SBA, GASMAS IT) for client Infospekta: proposals, compliance documentation and procurement responses.",
          ],
        },
      ],
    },
    {
      org: "SELISE Digital Platforms",
      place: "Dhaka, Bangladesh",
      period: "Sep 2022 – Feb 2025",
      note: "Promoted through four roles in under three years",
      roles: [
        {
          role: "Business Consultant",
          period: "Dec 2024 – Feb 2025",
          bullets: ["Led client discovery and prepared tailored proposals, forecasts and solution materials for digital transformation opportunities."],
        },
        {
          role: "Senior Business Analyst",
          period: "Jul 2023 – Nov 2024",
          bullets: [
            "Lead BA on DELTAgroup AG's (Switzerland) 20-module security-services ERP, valued at over CHF 1M, covering HR and payroll, workforce management and scheduling, and a companion mobile app.",
            "Coordinated five DELTAgroup teams that each owned modules, resolving conflicting requirements and keeping decision and change logs across the programme.",
            "Delivered GDPR-aligned requirements including personnel-data anonymisation, audit trails and privacy-aware reporting; managed release planning.",
            "Ran sprint planning and backlog refinement; prepared business cases and cost-benefit analyses for senior stakeholders. Project team won SELISE's Collaboration Excellence Award (2024).",
          ],
        },
        {
          role: "Business Analyst",
          period: "Jan 2023 – Jun 2023",
          bullets: ["Created user stories, epics and acceptance criteria for product development and client onboarding; carried out requirements analysis and risk assessment."],
        },
        {
          role: "Product Development Manager",
          period: "Sep 2022 – Dec 2022",
          bullets: ["Managed product scope, change requests, resource planning and delivery documentation."],
        },
      ],
    },
    {
      org: "Apsis Solutions",
      place: "Dhaka",
      period: "Mar 2022 – Aug 2022",
      roles: [
        {
          role: "Business Analyst",
          bullets: ["Led business process reviews and requirements analysis, turning findings into actionable recommendations for stakeholders."],
        },
      ],
    },
    {
      org: "Ultra Verge Technologies",
      place: "Dhaka",
      period: "Jan 2021 – Feb 2022",
      roles: [
        {
          role: "Product Manager",
          bullets: ["Performed requirements analysis and operational workflow optimisation with cross-functional teams."],
        },
      ],
    },
  ] as { org: string; place: string; period: string; note?: string; roles: { role: string; period?: string; bullets: string[] }[] }[],
  otherProjects: [
    {
      name: "Mitsubishi Fuso (MFTBC), Japan",
      detail: "documented data-traceability, supply-chain compliance and regulatory reporting requirements for a vehicle parts tracking system needing end-to-end auditability.",
    },
  ],
  academic: [
    {
      name: "Price prediction model and app (Deakin, 2026)",
      detail: "framed the business problem, selected relevant data and features, trained and evaluated models, and analysed errors to show where predictions could and could not be trusted; published as an experimental web app with open code.",
    },
  ],
  education: [
    {
      degree: "Master of Applied Artificial Intelligence (Professional)",
      org: "Deakin University, Victoria | Specialisation: Business Analytics",
      period: "Jul 2026 – expected mid-2028",
      note: "High Distinction in all units completed: Machine Learning, Mathematics for AI, Professional Practice, Human-Aligned AI.",
    },
    {
      degree: "Bachelor of Computer Science and Engineering",
      org: "North South University, Dhaka, Bangladesh",
      period: "2021",
      note: "",
    },
  ],
  additional: [
    { label: "Work rights", value: "Australian student visa with work rights" },
    { label: "References", value: "Available on request" },
  ],
};
