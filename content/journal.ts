// Journal posts. Phase 2 moves these into the database with public, unlisted and private visibility.

export type Post = {
  slug: string;
  kind: "writing";
  title: string;
  date: string; // ISO date
  readTime: string;
  excerpt: string;
  body: { type: "p" | "h" | "list" | "quote"; text?: string; items?: string[] }[];
  related?: string; // a /work slug
};

export const posts: Post[] = [
  {
    slug: "accurate-on-average-still-unsafe-to-trust",
    kind: "writing",
    title: "Accurate on average, and still unsafe to trust",
    date: "2026-10-07",
    readTime: "2 min read",
    excerpt:
      "A price-prediction model can be accurate on average and still be unsafe to trust. That was the most important lesson from my latest Applied AI project.",
    related: "sydney-property-price-prediction",
    body: [
      { type: "p", text: "A price-prediction model can be accurate on average, and still be unsafe to trust." },
      { type: "p", text: "That was the most important lesson from my latest Applied AI project." },
      { type: "p", text: "I started with the usual technical questions. Which features matter? Which model performs best? How large is the error?" },
      { type: "p", text: "Then my business analyst instinct raised a different question:" },
      { type: "quote", text: "Where does the model fail, and who would be affected by that failure?" },
      {
        type: "p",
        text: "Building a working application was only the beginning. I also needed to examine its errors, challenge the assumptions behind the data, and identify situations where its prediction should not guide a decision.",
      },
      { type: "p", text: "This is where I believe business analysis and AI naturally meet:" },
      {
        type: "list",
        items: [
          "Define the decision before building the model.",
          "Test assumptions, not only accuracy.",
          "Document when users should not trust the output.",
        ],
      },
      { type: "p", text: "I'm now exploring how these principles apply to generative AI, requirements engineering and regulatory decision-making." },
      { type: "h", text: "A question for you" },
      { type: "p", text: "When you evaluate an AI system, what matters most to you: accuracy, explainability, or knowing when not to trust it?" },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00").toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
}
