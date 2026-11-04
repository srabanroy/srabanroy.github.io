// Research interests and expertise.

export const research = {
  label: "Research interests",
  theme:
    "Evidence-grounded and auditable generative AI for turning complex regulations and policies into traceable software requirements and decision support.",
  intro:
    "Regulated organisations increasingly want generative AI to read policies and standards and help draft requirements. The hard part isn't generating text. It's tracing every requirement back to the clause it came from, catching what's missing or unsupported, and keeping a person accountable for the result. I've done this work by hand as a business analyst for five years, and it's the problem I find most interesting in AI.",
  expertise: [
    "Requirements engineering on compliance-critical work: healthcare data for a Fortune 10 company, GDPR-aligned ERP requirements, and parts traceability for a vehicle manufacturer.",
    "AI on regulated data in practice: a no-code AI analytics layer over a live pricing database, built on deterministic queries and read-only access so results stay reliable and the data stays where it is.",
    "Evaluation and trust: a reproduction study that uncovered data leakage in a published model, and an error analysis of when a price model shouldn't be trusted.",
    "Postgraduate study in machine learning, mathematics for AI and human-aligned AI at Deakin, with High Distinctions (average 90).",
    "Undergraduate research in computer vision and OCR, which showed me how far a working prototype is from a reliable system.",
  ],
  questions: [
    "How can generative AI convert regulatory text into software requirements while preserving traceability to the source evidence?",
    "Which evaluation methods best identify incomplete, unsupported or contradictory AI-generated requirements?",
    "How should human reviewers work with such a system to gain useful automation without losing accountability?",
    "Can retrieval, structured knowledge and validation rules improve the auditability of generative AI outputs?",
    "How do AI-assisted requirements workflows affect analyst productivity, decision quality and stakeholder trust?",
  ],
  components: [
    "Retrieval-augmented generation over policies, standards and regulations",
    "Evidence citation and provenance tracking",
    "Requirements extraction and classification",
    "Traceability from source clause to requirement to decision",
    "Hallucination and contradiction detection",
    "Human-in-the-loop review workflows",
    "Evaluation for completeness, correctness, consistency and auditability",
  ],
  fields: [
    "Natural language processing",
    "Requirements and software engineering",
    "Responsible and trustworthy AI",
    "AI and data governance",
    "Human-centred AI",
    "Regulatory technology",
  ],
  evidence: [
    { slug: "heart-attack-prediction-reproduction", note: "Reproduction, leakage diagnosis and statistically honest comparison" },
    { slug: "no-code-ai-analytics", note: "Deterministic, read-only AI analytics on live regulated data" },
    { slug: "sydney-property-price-prediction", note: "Error analysis and documenting when not to trust a model" },
    { slug: "healthcare-compliance-data", note: "Turning compliance requirements into traceable business rules" },
    { slug: "cvindicate-driving-companion", note: "Undergraduate research in computer vision" },
    { slug: "ocr-live", note: "Undergraduate research in dataset design and OCR" },
  ],
};
