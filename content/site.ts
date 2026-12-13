// The words on the home page live here, so updating content never means touching layout code.
// Anything in [square brackets] is a placeholder still to be written.
// Project and case-note details live in content/work.ts; research direction in content/research.ts.

// Set NEXT_PUBLIC_SITE_URL to the live domain when deploying (used for LinkedIn share links and previews).
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://srabanroy.github.io";

// Google Search Console: choose "URL prefix" https://srabanroy.github.io/, pick the "HTML tag" method,
// and paste only the content="..." value here, e.g. "AbC123...". Then commit and push.
export const googleSiteVerification = "";

// The home page's search-result description (keep under ~155 characters).
export const homeDescription =
  "Sraban Roy is an AI business consultant and analyst in Melbourne, Victoria, turning complex processes and regulated data into solutions people can trust.";

export const profile = {
  name: "Sraban Roy",
  role: "AI Business Consultant and Analyst",
  eyebrow: "AI business consultant and analyst · Melbourne, Victoria",
  headline: "Turning complex business problems into solutions people can trust.",
  intro:
    "I help organisations turn messy processes and regulated data into solutions they can rely on, bringing in AI where it genuinely helps. Five years of business analysis and consulting across healthcare, security, government and technology, now backed by a Master of Applied AI at Deakin.",
  links: {
    github: "https://github.com/srabanroy",
    linkedin: "https://www.linkedin.com/in/srabanroy",
    strava: "", // add your Strava profile URL when you're ready to share it
    email: "srabanroy@gmail.com",
    booking: "", // e.g. a Calendly link; a "Book a 15-minute chat" button appears when set
  },
};

// Capability pillars: what an organisation gets from working with me. Keep each line short and scannable.
export const capabilities = {
  heading: "What I do",
  intro: "AI business consulting and analysis, from the first workshop to a solution people actually use.",
  pillars: [
    {
      title: "AI opportunity discovery",
      text: "Find where AI genuinely helps, and where it doesn't, before anyone writes code.",
      tags: ["Discovery workshops", "Use cases", "Business cases"],
    },
    {
      title: "Requirements and solution design",
      text: "Turn messy needs into clear, testable requirements teams can build from.",
      tags: ["BRDs", "User stories", "Process maps"],
    },
    {
      title: "Data and AI analytics",
      text: "Make live business data answerable, and know when a model shouldn't be trusted.",
      tags: ["AI-powered BI", "Data mapping", "Model evaluation"],
    },
    {
      title: "Governance and compliance",
      text: "Design for regulated environments where every output has to be traceable.",
      tags: ["Data governance", "Audit trails", "UAT sign-off"],
    },
  ],
  proof: [
    { value: "5+", label: "years in business analysis and delivery" },
    { value: "3", label: "continents of client work: North America, Europe, Asia" },
    { value: "4", label: "roles in under 3 years at SELISE, from product manager to consultant" },
    { value: "HD", label: "High Distinctions at Deakin, WAM 90" },
  ],
};

// Quotes from LinkedIn recommendations. Add only with the author's permission; the section stays hidden while empty.
export const testimonials: { quote: string; name: string; role: string }[] = [];

// Show or hide sections that still contain placeholders.
export const show = {
  walkAndNotePlaceholders: false,
  photosWhenEmpty: false,
  heroCaptionPlaceholder: false,
};

// Set photoLight / photoDark to files in /public (e.g. "/hero/day.webp") to replace the illustration.
export const hero = {
  photoLight: "",
  photoDark: "",
  alt: "",
  caption: { label: "walk", place: "[Place]", date: "[Date]" },
};

export const about = {
  lead: "Business analyst turned applied AI builder. I work where complex processes, regulated data and AI meet.",
  paragraphs: [
    "I've led business analysis for US-based clients, including a data-compliance programme for McKesson, after progressing from product development manager to business consultant at SELISE Digital Platforms in under three years. Today I consult on contract alongside my studies. Before that I studied Computer Science and Engineering at North South University, where my undergraduate research was in computer vision and OCR.",
    "Now I'm studying a Master of Applied Artificial Intelligence at Deakin University. This site is where the two halves meet.",
  ],
};

export const experience = [
  { role: "Business Solutions Consultant (contract)", org: "bracIT Services", period: "2026 to now" },
  { role: "Business Solutions Manager, Lead BA", org: "bracIT Services", period: "2025 to 2026" },
  { role: "Product Development Manager to Business Consultant", org: "SELISE Digital Platforms", period: "2022 to 2025" },
  { role: "Business Analyst", org: "Apsis Solutions", period: "2022" },
  { role: "Product Manager", org: "Ultra Verge Technologies", period: "2021 to 2022" },
];

export const education = [
  { degree: "Master of Applied Artificial Intelligence", org: "Deakin University", period: "High Distinctions · WAM 90" },
  { degree: "BSc in Computer Science and Engineering", org: "North South University", period: "2021" },
];

export const tools = ["SQL", "Excel", "Jira", "Confluence", "Miro", "Mural", "draw.io", "Figma", "Trello", "Python", "PostgreSQL", "scikit-learn"];

// Slugs from content/work.ts
export const homeWork = {
  featured: "heart-attack-prediction-reproduction",
  aiList: ["sydney-property-price-prediction", "cvindicate-driving-companion", "ocr-live"],
  professional: [
    "no-code-ai-analytics",
    "hospital-management-system-mvp",
    "healthcare-compliance-data",
    "security-services-erp",
    "parts-tracking-compliance",
    "ai-product-delivery",
    "us-federal-it-contracts",
  ],
};

export type Build = {
  slug?: string; // links to /work/<slug> when set
  title: string;
  summary: string;
  tag: string;
  tech: string;
  href?: string; // no link while a project has nothing public to show yet
  image?: { src: string; alt: string; width: number; height: number };
  stages?: string[]; // drawn as chips when there is no image
  stagesLabel?: string;
  numbered?: boolean;
};

export const builds: Build[] = [
  {
    slug: "houseshare-design-thinking",
    title: "HouseShare",
    summary: "Design thinking from problem tree to a six-screen Figma prototype, with a Mural canvas and Trello roadmap.",
    tag: "deakin",
    tech: "mural · trello · figma",
    href: "/work/houseshare-design-thinking",
    image: { src: "/projects/houseshare-figma.webp", alt: "Six low-fidelity HouseShare screens", width: 929, height: 381 },
  },
  {
    slug: "inventory-api-devops-pipeline",
    title: "Inventory API pipeline",
    summary: "A Flask service shipped through a seven-stage Jenkins pipeline with monitoring and a tested rollback.",
    tag: "deakin",
    tech: "python · jenkins · docker",
    href: "/work/inventory-api-devops-pipeline",
    stages: ["Build", "Test", "Quality", "Security", "Deploy", "Release", "Monitor"],
  },
  {
    title: "Drug-price trend analytics",
    summary: "Personal R&D: modelling international drug-price trends and volatility from public data only, across seven countries chosen for what's legally reusable.",
    tag: "in development",
    tech: "public data · time series",
    stages: ["Japan", "Sweden", "Norway", "Belgium", "Spain", "Australia", "Netherlands"],
    stagesLabel: "Countries in scope",
    numbered: false,
  },
  {
    title: "DevSecOps pipeline",
    summary: "A Jenkins pipeline with tests, coverage and npm audit, run against Snyk's deliberately vulnerable Goof app.",
    tag: "deakin",
    tech: "javascript · jenkins",
    href: "https://github.com/srabanroy/8.2CDevSecOps",
    stages: ["Checkout", "Install", "Test", "Coverage", "Audit"],
  },
];

export const otherRepos = [
  { name: "Vgg16", note: "fork · custom VGG16 for custom data", href: "https://github.com/srabanroy/Vgg16" },
  { name: "Deakin-Unit-Page", note: "fork · javascript", href: "https://github.com/srabanroy/Deakin-Unit-Page" },
];

// Walk and note placeholders shown under the latest writing post until real ones exist.
export const journalPlaceholders = [
  { kind: "walk" as const, date: "[Date]", stats: "[km] · [time] · [pace]", body: "[A few lines you wrote after the walk.]", photos: 3 },
  { kind: "note" as const, date: "[Date]", body: "[A short thought. No title, just a sentence or two.]" },
];

// Add your own walk photos to /public/photos and list them here.
export const photos: { src: string; alt: string }[] = [];
