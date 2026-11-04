// Sample BA artefacts built on a fictional scenario, so no client information is involved.

export const samples = {
  title: "From messy process to boardroom decision",
  kicker: "How I work · an engagement walkthrough",
  intro:
    "Client work is confidential, so here is a complete engagement on a fictional clinic: using data to understand the process, designing the fix, specifying and testing it, then pitching it to the people who decide.",
  scenario: {
    org: "Wattle Bay Clinic",
    summary:
      "A fictional community health clinic receives patient requests to access or correct their health records by email, phone and at reception. Requests are tracked in a shared inbox, identity checks vary by staff member, and nobody can see which requests are close to their deadline.",
    problem:
      "Clinic staff need a consistent, tracked way to handle access and correction requests, because the current ad hoc process risks releasing records to the wrong person, missing response targets and failing to give patients written reasons when a request is refused.",
    inScope: ["Access and correction requests from patients", "Identity verification", "Privacy officer decisions and letters", "Request tracking and audit log"],
    outOfScope: ["Requests from third parties such as lawyers or insurers", "Changes to the clinical record system itself", "Billing records"],
    principles: "The design follows the access and correction principles of the Australian Privacy Principles (APP 12 and APP 13).",
  },
  // Fictional event-log analysis: 6 months of requests (illustrative numbers, consistent with each other).
  data: {
    source: "Six months of request records exported from the shared inbox and patient system (fictional).",
    kpis: [
      { value: "142", label: "requests in 6 months" },
      { value: "24 days", label: "median time to respond" },
      { value: "23%", label: "missed the 30-day target (33 requests)" },
      { value: "1 in 5", label: "needed a second ID request" },
    ],
    steps: [
      { step: "Waiting in the inbox before being logged", days: 3 },
      { step: "Identity verification", days: 9.5 },
      { step: "Privacy officer assessment", days: 6 },
      { step: "Preparing records or correction", days: 4 },
      { step: "Release to the patient", days: 1.5 },
    ],
    insights: [
      { finding: "Identity checks take 40% of the total time, mostly waiting for patients to bring or resend ID.", action: "Verify identity at the point of request and list approved documents up front.", trace: "FR-02" },
      { finding: "Requests sit in the inbox for 3 days before anyone logs them, so the clock starts late.", action: "Log every request automatically with an ID and target date on receipt.", trace: "BR-01" },
      { finding: "Most missed targets were only noticed after the deadline had passed.", action: "Give the practice manager a dashboard that flags requests with 5 days or fewer left.", trace: "NFR-02" },
    ],
  },
  // Storyboard for a short pitch and guided demo to the clinic's decision-makers.
  pitch: [
    { n: "01", title: "One number", text: "Nearly 1 in 4 patient record requests miss our own 30-day target." },
    { n: "02", title: "Where the time goes", text: "Identity checks alone take 40% of the time. The bottleneck is before the privacy officer even sees a request." },
    { n: "03", title: "The new process", text: "Log on receipt, verify ID up front, track every request against its target, and give written reasons on refusal." },
    { n: "04", title: "Guided demo", text: "Walk one patient's request through the prototype: submit, verify, decide, release. Show the audit log at each step." },
    { n: "05", title: "The ask", text: "Approve a two-phase rollout: request tracking and ID checks first, then the dashboard and letters. Success measure: under 5% missed targets." },
  ],
  lanes: ["Patient", "Front desk", "Privacy officer", "Clinic system"],
  steps: [
    "Patient submits an access or correction request online or at reception.",
    "The system logs the request, assigns an ID and sets a 30-day target date.",
    "Front desk verifies the patient's identity. If it can't be verified, the patient is asked for extra ID.",
    "The privacy officer assesses the request and checks whether any grounds to refuse apply.",
    "If refused, the patient receives written reasons and how to complain.",
    "If granted, the privacy officer prepares the records or makes the correction.",
    "The system releases the records securely and writes an audit entry.",
    "The patient receives the records or a correction notice.",
  ],
  requirements: [
    { id: "BR-01", type: "Business rule", text: "Every request gets a unique ID and a target response date 30 days from receipt.", priority: "Must", source: "Practice manager workshop" },
    { id: "FR-01", type: "Functional", text: "Patients can submit an access or correction request online or at reception.", priority: "Must", source: "Front desk interviews" },
    { id: "FR-02", type: "Functional", text: "Records can only be released after identity is verified and the verifier is recorded.", priority: "Must", source: "Privacy officer; APP 12" },
    { id: "FR-03", type: "Functional", text: "The privacy officer records a decision (grant, partial or refuse) with reasons from a controlled list.", priority: "Must", source: "Privacy officer; APP 12" },
    { id: "FR-04", type: "Functional", text: "A refusal generates a letter with written reasons and how to complain.", priority: "Must", source: "APP 12 and APP 13" },
    { id: "FR-05", type: "Functional", text: "Each correction stores the original value, new value, who changed it and why.", priority: "Must", source: "APP 13" },
    { id: "NFR-01", type: "Non-functional", text: "Every view, release or change is written to a tamper-evident audit log.", priority: "Should", source: "IT security policy" },
    { id: "NFR-02", type: "Non-functional", text: "A dashboard shows open requests by days remaining and flags any with 5 days or fewer.", priority: "Should", source: "Practice manager workshop" },
  ],
  stories: [
    {
      id: "US-01",
      traces: "FR-02",
      story: "As a privacy officer, I want identity verified before any records are released, so that health information only reaches the right person.",
      criteria: [
        "Given a request whose identity is not verified, when a staff member tries to release records, then the release is blocked and \"Identity not verified\" is shown.",
        "Given a front desk user has checked two approved ID documents, when they mark identity as verified, then their name and the time are recorded and release becomes available.",
      ],
    },
    {
      id: "US-02",
      traces: "FR-03, FR-04",
      story: "As a patient whose request is refused, I want written reasons and how to complain, so that I can understand and challenge the decision.",
      criteria: [
        "Given the privacy officer records a refusal, when they confirm the decision, then a letter is generated with the selected reasons and complaint options.",
        "Given no reason has been selected, when the officer tries to confirm a refusal, then the decision cannot be saved.",
      ],
    },
    {
      id: "US-03",
      traces: "BR-01, NFR-02",
      story: "As a practice manager, I want to see requests that are close to their target date, so that none are missed.",
      criteria: ["Given a request with 5 or fewer days to its target date, when I open the dashboard, then it is flagged and sorted to the top."],
    },
  ],
  tests: [
    { id: "UAT-01", req: "FR-02", scenario: "Try to release records before identity is verified", expected: "Release blocked; message shown" },
    { id: "UAT-02", req: "FR-02", scenario: "Verify identity, then release records", expected: "Release enabled; verifier and time in audit log" },
    { id: "UAT-03", req: "FR-04", scenario: "Refuse a request, selecting a reason", expected: "Letter generated with reason and complaint options" },
    { id: "UAT-04", req: "FR-03", scenario: "Try to refuse without selecting a reason", expected: "Save blocked with a validation message" },
    { id: "UAT-05", req: "FR-05", scenario: "Correct a patient's phone number", expected: "Old value, new value, user and reason recorded" },
    { id: "UAT-06", req: "NFR-02", scenario: "Open the dashboard with a request at day 26", expected: "Request flagged and sorted to the top" },
  ],
  trace: [
    { req: "BR-01", source: "Practice manager workshop", story: "US-03", tests: "UAT-06" },
    { req: "FR-02", source: "Privacy officer; APP 12", story: "US-01", tests: "UAT-01, UAT-02" },
    { req: "FR-03", source: "Privacy officer; APP 12", story: "US-02", tests: "UAT-04" },
    { req: "FR-04", source: "APP 12 and APP 13", story: "US-02", tests: "UAT-03" },
    { req: "FR-05", source: "APP 13", story: "Not yet written", tests: "UAT-05" },
    { req: "NFR-02", source: "Practice manager workshop", story: "US-03", tests: "UAT-06" },
  ],
  openQuestions: [
    "Which ID documents count as \"approved\"? Needs sign-off from the privacy officer.",
    "Who covers privacy officer decisions when they are on leave?",
    "Is 30 days a target the clinic sets itself, or a contractual obligation? It changes how the deadline is escalated.",
    "FR-05 has no user story yet. Gap flagged for the next backlog refinement.",
  ],
};
