// The home page follows the route in the hero illustration: five chapters from Discover to Decide.
export const chapters = [
  { id: "discover", num: "01", name: "Discover", note: "What I do" },
  { id: "analyse", num: "02", name: "Analyse", note: "Background" },
  { id: "design", num: "03", name: "Design", note: "How I work" },
  { id: "specify", num: "04", name: "Specify", note: "The work" },
  { id: "decide", num: "05", name: "Decide", note: "Ideas and contact" },
];

// "How an engagement runs": the same five stages, each linked to the step in the worked example.
export const stages = [
  {
    num: "01",
    name: "Discover",
    text: "Workshops and interviews to find the real problem, which is rarely the one first described.",
    output: "Problem statement · scope in and out · stakeholder map",
    href: "/samples/#problem",
  },
  {
    num: "02",
    name: "Analyse",
    text: "Let the data describe how the current process behaves: where time goes and where it breaks.",
    output: "Process data · findings · each finding tied to a fix",
    href: "/samples/#data",
  },
  {
    num: "03",
    name: "Design",
    text: "Redesign the process with the people who will run it, so the change survives contact with real work.",
    output: "Future-state process map · options and trade-offs",
    href: "/samples/#process",
  },
  {
    num: "04",
    name: "Specify",
    text: "Requirements, business rules and user stories a team can build and test, each traceable to its source.",
    output: "Requirements · user stories · UAT · traceability",
    href: "/samples/#requirements",
  },
  {
    num: "05",
    name: "Decide",
    text: "A short story and a guided demo, so decision-makers can say yes with confidence.",
    output: "Business case · pitch · demo",
    href: "/samples/#pitch",
  },
];
