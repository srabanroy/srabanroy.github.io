// Case notes for professional work and project write-ups.
// Each entry becomes a page at /work/<slug>. Facts come from the CV, project reports and GitHub READMEs.

export type LinkKind = "github" | "live" | "video" | "mural" | "trello" | "figma" | "linkedin" | "doc";

export type CaseLink = { label: string; href: string; kind: LinkKind };

export type CaseSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  table?: { columns: string[]; rows: string[][]; caption?: string };
};

export type CaseFigure = { src: string; alt: string; width: number; height: number; caption: string; framed?: boolean };

export type CaseStudy = {
  slug: string;
  category: "professional" | "research" | "coursework";
  title: string;
  kicker: string;
  summary: string;
  meta: { label: string; value: string }[];
  tags: string[];
  figure?: CaseFigure;
  extraFigures?: CaseFigure[];
  sections: CaseSection[];
  links?: CaseLink[];
  // Measurable results, e.g. "Sign-off on 120+ requirements across 4 business units". Shown near the top when present.
  outcomes?: string[];
  note?: string;
};

export const caseStudies: CaseStudy[] = [
  // ---------- applied AI and research ----------
  {
    slug: "heart-attack-prediction-reproduction",
    category: "research",
    title: "Reproducing a heart attack prediction model, and finding the leak",
    kicker: "Applied AI · Deakin · 2026",
    summary:
      "I reproduced a published stacking ensemble that reported 98.5% accuracy. The number reproduced almost exactly, but 97.6% of test rows had an identical record in the training set. Under leakage-free evaluation, I proposed and tested a better-matched ensemble.",
    meta: [
      { label: "Type", value: "Machine learning mini research (HD task)" },
      { label: "Paper", value: "Bhagat, Sharma and Agarwal, Multimedia Tools and Applications, 2025" },
      { label: "Data", value: "Public heart disease dataset, 1,025 rows" },
    ],
    tags: ["python", "scikit-learn", "xgboost", "reproduction", "evaluation"],
    figure: {
      src: "/projects/heart-leakage.webp",
      alt: "Two charts. Left: under the paper's random split, on average 97.6% of test rows have an identical record in training. Right: accuracy for each model is much lower with leakage-free, record-grouped cross-validation.",
      width: 1600,
      height: 548,
      caption: "Left: train/test contamination under the paper's split. Right: accuracy with and without duplicate leakage.",
      framed: true,
    },
    sections: [
      {
        heading: "The question",
        paragraphs: [
          "The paper reported that a stacking ensemble could predict heart attack risk with 98.53% accuracy. I wanted to know two things: does the result reproduce, and does it measure what it claims to measure?",
        ],
      },
      {
        heading: "What I found",
        paragraphs: [
          "The headline result reproduced almost exactly (0.9854). But the dataset has 1,025 rows and only 302 distinct clinical records: 723 rows (70.5%) are duplicates. Under the paper's random row-level split, 97.6% of test rows had an identical record in training, so the models were largely recalling profiles they had already seen rather than generalising.",
        ],
        table: {
          columns: ["Model", "Paper accuracy", "Reproduced"],
          rows: [
            ["Logistic regression", "0.8439", "0.7951"],
            ["Random forest", "0.9268", "0.9854"],
            ["XGBoost", "0.9073", "0.9854"],
            ["Stacking ensemble", "0.9853", "0.9854"],
          ],
          caption: "Selected rows. Tree models hit 0.9854 because duplicates leak across the split.",
        },
      },
      {
        heading: "What I proposed",
        paragraphs: [
          "RM-Stack is a representation-matched, leakage-aware stacking ensemble. I compared it with the paper's ensemble on the 302 distinct records using identical repeated stratified 5-fold cross-validation (25 folds).",
        ],
        table: {
          columns: ["Metric", "Paper's ensemble", "RM-Stack", "Corrected t-test p"],
          rows: [
            ["Accuracy", "0.8298", "0.8436", "0.423"],
            ["ROC-AUC", "0.9038", "0.9188", "0.167"],
            ["F1", "0.8478", "0.8583", "0.515"],
          ],
        },
      },
      {
        heading: "What I'd say honestly about it",
        paragraphs: [
          "RM-Stack scores higher on mean accuracy, precision, F1 and ROC-AUC, but none of the differences is statistically significant under the dependence-aware corrected resampled t-test. Its design was also chosen using the full development set, so the comparison controls the evaluation folds but not the development effort. The most valuable result is the leakage finding, not the new model.",
        ],
      },
    ],
    links: [{ label: "Code, notebooks and results", href: "https://github.com/srabanroy/heart-attack-stacking-reproduction", kind: "github" }],
  },
  {
    slug: "sydney-property-price-prediction",
    category: "research",
    title: "Sydney property prices: knowing when not to trust the model",
    kicker: "Applied AI · Deakin · 2026",
    summary:
      "A price estimate prototype trained on 100 sold properties I collected by hand from three Sydney suburbs, deployed as a public Streamlit app. The interesting part was the error analysis, not the model.",
    meta: [
      { label: "Type", value: "Applied AI coursework (8.1D)" },
      { label: "Data", value: "100 sold properties, Blacktown, Carlingford and Surry Hills, July to September 2026" },
      { label: "Model", value: "Ridge regression pipeline" },
    ],
    tags: ["python", "scikit-learn", "streamlit", "error analysis"],
    figure: {
      src: "/projects/price-actual-vs-predicted.webp",
      alt: "Scatter plot of actual versus predicted sale prices on the test set, and a residual plot showing errors of up to about 470,000 dollars.",
      width: 1184,
      height: 484,
      caption: "Held-out test set: actual versus predicted prices, and residuals.",
      framed: true,
    },
    sections: [
      {
        heading: "What I built",
        paragraphs: [
          "I collected and cleaned the sales data, engineered features, compared models with five-fold cross-validation, and deployed the fitted pipeline as a one-page app. The app handles unknown parking or land size the same way the notebook does, so its output comes from the saved model, not a mock-up.",
        ],
        table: {
          columns: ["Model", "CV mean absolute error", "CV R²"],
          rows: [
            ["Ridge", "$273,918", "0.79"],
            ["Random forest", "$279,473", "0.68"],
            ["Gradient boosting", "$297,477", "0.70"],
            ["Median baseline", "$610,065", "−0.17"],
          ],
          caption: "Ridge was about 55% better than predicting the median price.",
        },
      },
      {
        heading: "Where it fails",
        paragraphs: [
          "The five largest held-out errors were the most useful output. For a one-bedroom Blacktown apartment that sold for $380,000, the model predicted a negative price. On a blind ten-property comparison, the model's average error was larger than both a human estimate and an LLM's estimate.",
          "That shaped how I documented it: the app is labelled as experimental, based on a small three-suburb sample, and not suitable for buying or lending decisions without current comparable sales and professional review.",
        ],
      },
      {
        heading: "Why it matters to me",
        paragraphs: [
          "As a business analyst I'm trained to ask who relies on an output and what happens when it is wrong. This project was where that habit met machine learning, and it led directly to my research interest in auditable AI.",
        ],
      },
    ],
    links: [
      { label: "Try the app", href: "https://sydney-property-price-prediction-pxx59zp8razf2gvqhmwtgf.streamlit.app/", kind: "live" },
      { label: "Code and notebook", href: "https://github.com/srabanroy/sydney-property-price-prediction", kind: "github" },
    ],
  },
  {
    slug: "cvindicate-driving-companion",
    category: "research",
    title: "CVindicate: a computer-vision driving companion",
    kicker: "Undergraduate research · North South University · 2021",
    summary:
      "A supervised undergraduate group project: a real-time driving assistance prototype that detects road objects and gives visual and audio cues, running at about 15 frames per second.",
    meta: [
      { label: "Type", value: "Senior design (capstone) project, team of three" },
      { label: "Team", value: "Md. Tarbiar Swat, Sraban M Roy, Kaniz Fatema Etiee" },
      { label: "Supervisor", value: "Dr. Mohammad Ashrafuzzaman Khan" },
    ],
    tags: ["python", "yolov3", "opencv", "coco"],
    figure: {
      src: "/projects/cvindicate.webp",
      alt: "Street scene with a cyclist, cars and a fire hydrant, each outlined and labelled by the object detector",
      width: 819,
      height: 512,
      caption: "Detections from the prototype on a street scene.",
    },
    sections: [
      {
        heading: "What we built",
        paragraphs: [
          "The prototype uses a pretrained YOLOv3 model with OpenCV and the COCO object classes to detect vehicles, pedestrians and road objects in real time, track them, and colour-code them by relative distance, with audio cues for the driver.",
        ],
      },
      {
        heading: "Limitations",
        bullets: [
          "It relies on a pretrained model and the existing COCO classes; we did not train or design the detector.",
          "Evaluation was not rigorous enough to count as a research contribution, and the work was not published.",
          "Frame rate and reliability were limited by the hardware we had.",
        ],
      },
      {
        heading: "What it taught me",
        paragraphs: [
          "Connecting a pretrained model to a usable prototype is very different from proving it is reliable on the road. Evaluation, not detection, is the hard part, and that lesson carries into everything I do now.",
        ],
      },
    ],
  },
  {
    slug: "ocr-live",
    category: "research",
    title: "OCR Live: collecting Bangla handwriting data",
    kicker: "Undergraduate research · North South University",
    summary:
      "A supervised undergraduate group research project: an Android app and PHP/MySQL REST backend for collecting and organising Bangla handwritten text for OCR experiments, with an EasyOCR demonstration.",
    meta: [
      { label: "Type", value: "CSE 498R directed research, team of three" },
      { label: "Team", value: "Md. Tarbiar Swat, Sraban M Roy, Sabiha Momtaj Janam" },
      { label: "Advisor", value: "Intisar Tahmid Naheen" },
    ],
    tags: ["android", "java/kotlin", "php", "mysql", "easyocr"],
    figure: {
      src: "/projects/ocr-handwriting.webp",
      alt: "A handwritten Bangla passage photographed for the dataset",
      width: 545,
      height: 300,
      caption: "A handwritten sample collected for the dataset.",
    },
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "OCR is mature for English, but Bangla, with its complex and compound characters, has far less labelled handwriting data. We focused on the first step: a practical way to collect it.",
        ],
      },
      {
        heading: "What we built",
        bullets: [
          "An Android app that captures a handwritten passage and uploads it with context such as the hand used to write, so samples can be categorised and annotated.",
          "A PHP REST API and MySQL database to store and retrieve the dataset.",
          "An EasyOCR script to check whether the collected samples were usable for recognition experiments.",
        ],
      },
      {
        heading: "Limitations",
        paragraphs: [
          "The OCR step was a demonstration rather than a new recognition model, and quantitative evaluation was limited. It was not published. What it gave me was hands-on experience of dataset design for a lower-resource language.",
        ],
      },
    ],
  },

  // ---------- coursework builds ----------
  {
    slug: "houseshare-design-thinking",
    category: "coursework",
    title: "HouseShare: shared grocery shopping, from problem to prototype",
    kicker: "Design thinking · Deakin SIT223/SIT753 · 2026",
    summary:
      "A proposed extension to DataBytes' DiscountMate that lets housemates plan, buy and settle one shared grocery shop in a single workflow, instead of juggling group chats, separate lists and repayment apps.",
    meta: [
      { label: "Type", value: "RapidS design thinking, Task 7.2D (Distinction-level task)" },
      { label: "Capstone company", value: "DataBytes · DiscountMate" },
      { label: "Deliverables", value: "Pitch video, Mural idea canvas, Trello roadmap, Figma lo-fi prototype" },
    ],
    tags: ["design thinking", "mural", "trello", "figma", "product planning"],
    figure: {
      src: "/projects/houseshare-figma.webp",
      alt: "Six low-fidelity mobile screens: household, shared list, price check, shopping mode, reconcile receipt and balances",
      width: 929,
      height: 381,
      caption: "The six-screen Figma journey, from household setup to transparent balances.",
      framed: true,
    },
    extraFigures: [
      {
        src: "/projects/houseshare-mural.webp",
        alt: "Mural board with a problem tree, two provisional personas, the idea canvas, and evidence and scope notes",
        width: 1247,
        height: 745,
        caption: "The Mural board: problem tree, provisional personas, idea canvas, and evidence and scope.",
        framed: true,
      },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Students in shared houses split groceries across group chats, separate lists and informal repayments. That leads to duplicate purchases, unclear responsibility and disputed balances. Existing tools each solve part of it: AnyList shares lists, Splitwise splits costs, retailer apps show prices.",
        ],
      },
      {
        heading: "Finding real novelty",
        paragraphs: [
          "My first version leaned on cheapest-basket optimisation and price alerts, which DiscountMate already covers or plans. I compared six extension ideas against explicit criteria and redefined the gap: HouseShare is only valuable if it removes the handoffs between the list, retailer prices and settlement.",
        ],
      },
      {
        heading: "Planning it",
        paragraphs: ["The Trello roadmap covers eight weekly milestones and a prioritised MoSCoW backlog with story points."],
        table: {
          columns: ["Priority", "Stories", "Points"],
          rows: [
            ["Must", "9 (household, invites, shared list, ownership, claiming, prices, receipt, split, balances)", "40"],
            ["Should", "2 (duplicate warning, savings summary)", "8"],
            ["Could", "1 (notification preferences)", "3"],
          ],
        },
      },
      {
        heading: "Scope discipline and responsible design",
        bullets: [
          "Excluded payments, banking, nutrition advice and retailer ordering: they added risk without strengthening the core demonstration.",
          "Shows price freshness and treats the checkout price as authoritative, so a stale comparison price can't produce a wrong balance.",
          "Keeps the allocation rule, receipt corrections and adjustment history visible, so a revised balance is explainable.",
        ],
      },
      {
        heading: "What's missing",
        paragraphs: [
          "I didn't interview or observe real housemates, so the personas are provisional and I tested the flow with five synthetic household scenarios instead. Primary user research is the next step before building anything.",
        ],
      },
    ],
    links: [
      { label: "Pitch video", href: "https://drive.google.com/file/d/1M-XZgDxUidYO0wLx-nMy6hC5HXv626Hh/view?usp=sharing", kind: "video" },
      { label: "Idea canvas in Mural", href: "https://app.mural.co/t/srabansworkspace3081/m/srabansworkspace3081/1790412798133/e81b52bf4850b3a367512399ac480a9e5f478f32", kind: "mural" },
      { label: "Roadmap in Trello", href: "https://trello.com/b/NgA0YHca", kind: "trello" },
      { label: "Prototype in Figma", href: "https://www.figma.com/design/8XyW4e1SAzWdXhCFo0CYRQ/HouseShare-Lo-Fi-Prototype?node-id=3-5", kind: "figma" },
      { label: "Evidence repository", href: "https://github.com/srabanroy/houseshare-design-thinking", kind: "github" },
    ],
  },
  {
    slug: "inventory-api-devops-pipeline",
    category: "coursework",
    title: "Inventory API with a seven-stage Jenkins pipeline",
    kicker: "DevOps · Deakin SIT223/SIT753 · 2026",
    summary:
      "A compact Flask inventory service wrapped in a full CI/CD pipeline: build, test, code quality, security, deploy, release and monitoring, with a tested rollback.",
    meta: [
      { label: "Type", value: "Task 7.3HD" },
      { label: "Stack", value: "Flask, SQLite, Docker Compose, Jenkins, Prometheus, Alertmanager" },
    ],
    tags: ["python", "flask", "jenkins", "docker", "prometheus"],
    sections: [
      {
        heading: "The pipeline",
        bullets: [
          "Build: a versioned wheel and Docker image.",
          "Test: pytest with at least 90% coverage required to pass.",
          "Code quality and security: Ruff linting and Bandit scanning.",
          "Deploy and release: staging with smoke tests, then a tagged release to production from main only, with a release manifest.",
          "Monitoring: Prometheus and Alertmanager. An automated incident test stops production, proves the alert fires and resolves, and restores the service.",
        ],
      },
      {
        heading: "Design choices",
        paragraphs: [
          "The app is deliberately small (API-key authentication, CRUD, health checks, metrics) so the pipeline evidence stays easy to explain in a ten-minute demo. A rollback test redeploys an earlier immutable image and verifies it before restoring the current release.",
        ],
      },
    ],
    links: [
      { label: "Code and Jenkinsfile", href: "https://github.com/srabanroy/inventory-api-jenkins-devops", kind: "github" },
      { label: "Interface demo", href: "https://srabanroy.github.io/inventory-api-jenkins-devops/", kind: "live" },
    ],
  },

  // ---------- professional case notes ----------
  // Client names below are withheld until permission is confirmed (see the project briefs).
  {
    slug: "no-code-ai-analytics",
    category: "professional",
    title: "No-code AI analytics on a live pricing database",
    kicker: "Case note · AI business intelligence · 2026",
    summary:
      "Could analysts get reliable reports, projections and forecasts from a live regulatory pricing database just by asking, without developers or traditional code? We connected the database to an AI-powered BI platform to find out.",
    meta: [
      { label: "Client", value: "A pharmaceutical distributor with regulatory pricing obligations" },
      { label: "Approach", value: "No-code, prompt-driven analysis on an existing database" },
      { label: "Status", value: "Working proof of concept" },
    ],
    tags: ["ai-powered bi", "no-code analytics", "data modelling", "postgresql", "data governance"],
    sections: [
      {
        heading: "The business challenge",
        paragraphs: [
          "The client already had a well-structured pricing database from an earlier project. But getting new analysis out of it still meant developer time and traditional code, so the data was worth far more than analysts could easily reach.",
          "The client also brought a concrete use case: a recurring summary report their analysts needed. That gave us a real test: could an analyst produce it, and other analysis like it, just by prompting?",
        ],
      },
      {
        heading: "What we did",
        bullets: [
          "Worked out the operational and organisational needs first: which analyses, projections and forecasts would actually help the business.",
          "Connected the existing PostgreSQL database to an AI-powered BI platform through a read-only JDBC connection.",
          "Mapped how the data lives across the system and established the relationships the platform needed, for example linking the same manufacturer across sources and making older historical records usable.",
          "Built the supporting artefacts inside the BI platform, then tested the client's report use case with prompts alone.",
        ],
      },
      {
        heading: "Two principles that made it trustworthy",
        table: {
          columns: ["Principle", "Why it mattered"],
          rows: [
            [
              "Deterministic, not probabilistic",
              "Answers come from structured queries against the data rather than a model's best guess, so results are reliable and repeatable. The approach was also optimised to keep token usage low.",
            ],
            [
              "The data never leaves its home",
              "Access is read-only. Nothing is imported into the BI tool; the data stays in its own PostgreSQL database and is only read when needed.",
            ],
          ],
        },
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "It turns a live database into a no-code analysis tool: analysts can explore, report and forecast from the data directly, while the organisation keeps control of where that data sits and how reliable the answers are.",
        ],
      },
    ],
    note: "Client data, report contents and system details are confidential, so this note stays at a general level.",
  },
  {
    slug: "hospital-management-system-mvp",
    category: "professional",
    title: "Designing a hospital management system MVP for a charity hospital",
    kicker: "Case note · Product and system design · In progress · 2026",
    summary:
      "A simplified, role-based hospital management system for a 100-bed charity hospital in Bangladesh, replacing its existing software with an MVP built around the real journeys of front desk, doctors, pharmacy and admin staff.",
    meta: [
      { label: "Client", value: "A 100-bed charity hospital in Bangladesh (prospective client)" },
      { label: "My work", value: "Product and system design for the MVP: requirements, feature mapping, user journeys and prototyping" },
      { label: "Status", value: "MVP scoping and prototype rebuild, in progress" },
      { label: "Tools", value: "draw.io, Lovable, Figma" },
    ],
    tags: ["requirements", "mvp scoping", "user journeys", "prototyping", "healthcare"],
    sections: [
      {
        heading: "The problem",
        bullets: [
          "The hospital's existing software is being replaced entirely.",
          "Most patients are low-income with minimal tech literacy, so a patient app or self-service kiosk isn't practical early on.",
          "The system has to support multiple facilities from day one, and later connect with the organisation's nursing school so nurses can be rostered across both.",
        ],
      },
      {
        heading: "Started broad, then cut back hard",
        paragraphs: [
          "My first concept tried to do everything: AI features, queue and token screens, voice call-outs and an elaborate prototype. After review, I cut it back to what the hospital actually needs to operate.",
        ],
        table: {
          columns: ["Decision", "What"],
          rows: [
            ["Removed", "All AI features, queue and token screens, voice call-outs, and anything that happens outside the system"],
            ["Deferred to a later phase", "Patient app and kiosk, given the patient population"],
            ["Out of MVP scope", "The nursing school (a planned future integration)"],
            ["Kept for now", "Payroll, which may be dropped if the client doesn't need it"],
          ],
        },
      },
      {
        heading: "Rebuilt the process, not just the screens",
        bullets: [
          "Dropped the over-complicated prototype.",
          "Mapped every MVP feature first in a plain draw.io diagram, then rebuilt the prototype from scratch from that map.",
          "Agreed with the project lead to design around user journeys and finish the full MVP flow before adding anything else.",
        ],
      },
      {
        heading: "What the MVP covers",
        paragraphs: ["One central patient directory shared across the system, multi-facility from day one, with journeys designed for each role:"],
        bullets: [
          "Patient: records and their journey through the hospital.",
          "Front desk: registration, intake and the first point of contact for complaints.",
          "Doctor.",
          "Pharmacy.",
          "Complaints and customer service, handled by staff rather than a patient app.",
          "HR, admin and finance.",
        ],
      },
      {
        heading: "Research",
        paragraphs: [
          "I reviewed IqraHMS as a reference for how a comparable system is structured, and used Shukhee as the visual reference for the prototype because of its cleaner design.",
        ],
      },
      {
        heading: "The lesson",
        paragraphs: ["The right MVP is defined by who will actually use it, not by what's possible."],
      },
    ],
    note: "The client and hospital are not named while this is a prospective engagement.",
  },
  {
    slug: "healthcare-compliance-data",
    category: "professional",
    title: "Healthcare compliance data for a Fortune 10 company",
    kicker: "Case note · bracIT Services · 2025 to 2026",
    summary:
      "Led business analysis for McKesson's data-compliance programme: around 20 custom data-connection compliance rules, and requirements for the controls that enforce and monitor them.",
    meta: [
      { label: "Role", value: "Business Solutions Manager, Lead Business Analyst" },
      { label: "Client", value: "McKesson (Fortune 10 healthcare), USA and Canada" },
      { label: "Period", value: "March 2025 to June 2026, remote" },
    ],
    tags: ["requirements engineering", "data governance", "compliance", "uat"],
    sections: [
      {
        heading: "The context",
        paragraphs: [
          "In a regulated healthcare environment, it isn't enough for data to be correct. It has to be classified, handled and reported in a way auditors can trace. The tool tracks that compliance across multiple business units.",
        ],
      },
      {
        heading: "What I did",
        bullets: [
          "Analysed data-flow patterns to define around 20 custom data-connection compliance rules.",
          "Gathered and documented requirements for the compliance controls: a web application firewall, EDP, and a centralised logging and alerting system.",
          "Acted as the primary liaison across client IT, operations and compliance teams.",
          "Prepared BRDs, workflow diagrams and UAT materials for stakeholder sign-off in a regulated environment.",
        ],
      },
      {
        heading: "Why it shapes my research",
        paragraphs: [
          "Turning regulations into traceable requirements is slow, careful work. It's exactly the kind of task generative AI could help with, if its outputs can be traced back to the source and audited. That's the problem I want to research.",
        ],
      },
    ],
    note: "Details are limited to what can be shared publicly.",
  },
  {
    slug: "security-services-erp",
    category: "professional",
    title: "GDPR-aligned ERP for a European security services company",
    kicker: "Case note · SELISE Digital Platforms · 2023 to 2024",
    summary:
      "Lead BA on a 20-module security-services ERP valued at over CHF 1M: five client teams, one set of requirements, and GDPR-aligned handling of personnel data across Swiss and EU jurisdictions.",
    meta: [
      { label: "Role", value: "Senior Business Analyst" },
      { label: "Client", value: "DELTAgroup AG, Switzerland" },
      { label: "Period", value: "July 2023 to November 2024" },
    ],
    tags: ["erp", "gdpr", "privacy", "agile"],
    outcomes: [
      "20 modules: HR and payroll, workforce management and scheduling, and a companion mobile app",
      "Five client teams coordinated, each owning its own modules",
      "Project team won SELISE's Collaboration Excellence Award (2024)",
    ],
    sections: [
      {
        heading: "What I did",
        bullets: [
          "Coordinated five DELTAgroup teams that each owned modules, resolving conflicting requirements and keeping decision and change logs across the programme.",
          "Delivered GDPR-aligned requirements including personnel-data anonymisation, audit trails and privacy-aware reporting, and managed release planning.",
          "Explained processes, options and delivery impact through process maps, user stories and solution documentation for technical and non-technical audiences.",
          "Ran sprint planning and backlog management, and prepared business cases and cost-benefit analyses for senior stakeholders.",
        ],
      },
    ],
    note: "Details are limited to what can be shared publicly.",
  },
  {
    slug: "parts-tracking-compliance",
    category: "professional",
    title: "Parts tracking and compliance for a vehicle manufacturer",
    kicker: "Case note · Japan",
    summary:
      "Documenting traceability, supply chain compliance rules and regulatory reporting specifications for Mitsubishi Fuso's vehicle parts tracking system, which needed end-to-end auditability.",
    meta: [
      { label: "Role", value: "Business Analyst" },
      { label: "Client", value: "Mitsubishi Fuso Truck and Bus Corporation (MFTBC), Japan" },
    ],
    tags: ["traceability", "supply chain", "regulatory reporting"],
    sections: [
      {
        heading: "What I did",
        bullets: [
          "Documented data traceability requirements so every part could be followed through the system.",
          "Captured supply chain compliance rules as clear, testable business rules.",
          "Wrote regulatory reporting specifications for a system that required end-to-end auditability.",
        ],
      },
    ],
    note: "Details are limited to what can be shared publicly.",
  },
  {
    slug: "ai-product-delivery",
    category: "professional",
    title: "Delivering an AI-powered product",
    kicker: "Case note · bracIT Services for Pathfinder Tech · 2026 to now",
    summary:
      "Coordinating the development lifecycle, releases, milestones and cross-functional communication for an AI-powered product, and translating its technical capability into clear business value for clients.",
    meta: [
      { label: "Role", value: "Delivery Manager, as Business Solutions Consultant (contract) at bracIT Services" },
      { label: "Client", value: "Pathfinder Tech, Atlanta (remote)" },
      { label: "Period", value: "July 2026 to present" },
    ],
    tags: ["delivery", "release management", "ai product"],
    sections: [
      {
        heading: "What I do",
        bullets: [
          "Coordinate the development lifecycle, release management and milestones.",
          "Keep engineering, product and client stakeholders aligned.",
          "Develop client-facing pitch materials and solution documentation that explain what the AI does and doesn't do.",
        ],
      },
    ],
    note: "Details are limited to what can be shared publicly.",
  },
  {
    slug: "us-federal-it-contracts",
    category: "professional",
    title: "IT contract submissions for US federal programmes",
    kicker: "Case note · bracIT Services for Infospekta · 2025 to 2026",
    summary:
      "Supported proposals for US Federal Government IT programmes, including SBA and GASMAS IT, with compliance documentation and responses aligned to procurement requirements.",
    meta: [
      { label: "Role", value: "Lead Business Analyst, bracIT Services" },
      { label: "Client", value: "Infospekta, Atlanta (remote)" },
      { label: "Period", value: "2025 to 2026" },
    ],
    tags: ["proposals", "compliance", "government procurement"],
    sections: [
      {
        heading: "What I did",
        bullets: [
          "Structured proposals and responses against detailed procurement requirements.",
          "Prepared compliance documentation and checked regulatory alignment before submission.",
        ],
      },
    ],
    note: "Details are limited to what can be shared publicly.",
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
export const byCategory = (category: CaseStudy["category"]) => caseStudies.filter((c) => c.category === category);
