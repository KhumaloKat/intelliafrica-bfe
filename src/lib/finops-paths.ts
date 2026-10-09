import type { Course, CourseModule } from "@/lib/courses";

export type FinopsKind =
  | "practitioner"
  | "professional"
  | "engineer"
  | "containers"
  | "focus"
  | "ai"
  | "technology";

export type FinopsCredential = {
  slug: string;
  title: string;
  kind: FinopsKind;
  status: "Certified" | "Trained";
  band: string;
  level: "Foundations" | "Intermediate" | "Advanced";
};

export const finopsCredentials: FinopsCredential[] = [
  { slug: "finops-certified-practitioner", title: "FinOps Certified Practitioner", kind: "practitioner", status: "Certified", band: "Practitioner", level: "Intermediate" },
  { slug: "finops-certified-professional", title: "FinOps Certified Professional", kind: "professional", status: "Certified", band: "Professional", level: "Advanced" },
  { slug: "finops-certified-engineer", title: "FinOps Certified Engineer", kind: "engineer", status: "Certified", band: "Engineer", level: "Intermediate" },
  { slug: "finops-for-containers", title: "FinOps for Containers", kind: "containers", status: "Trained", band: "Containers", level: "Foundations" },
  { slug: "finops-focus-analyst", title: "FinOps Certified FOCUS Analyst", kind: "focus", status: "Certified", band: "FOCUS Analyst", level: "Intermediate" },
  { slug: "finops-certified-ai-value", title: "FinOps Certified: AI Value", kind: "ai", status: "Certified", band: "AI Value", level: "Intermediate" },
  { slug: "finops-certified-technology-value", title: "FinOps Certified: Technology Value", kind: "technology", status: "Certified", band: "Technology Value", level: "Intermediate" },
];

export const finopsDisclaimer =
  "These names are FinOps Foundation credentials a learner can study toward. IntelliAfrica does not award them, and completing a course is not a FinOps certification.";

export type FinopsStep = {
  slug: string;
  optional?: boolean;
  note?: string;
};

export type FinopsPath = {
  id: string;
  number: string;
  title: string;
  tone: "blue" | "teal" | "violet" | "navy";
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  flow: FinopsStep[];
};

const step = (slug: string, optional = false, note?: string): FinopsStep => ({ slug, optional, note });

export const finopsPaths: FinopsPath[] = [
  {
    id: "practice",
    number: "01",
    title: "FinOps practice",
    tone: "blue",
    bestFor: "Analysts, engineers, and leaders who need a shared language for technology cost.",
    summary: "Practitioner covers the FinOps fundamentals. Professional is the advanced study target for people who lead a practice.",
    roles: ["FinOps practitioner", "Cloud financial analyst", "Engineering manager", "FinOps lead"],
    topics: ["FinOps Framework", "Inform, Optimize, Operate", "Cost allocation", "Governance and reporting"],
    flow: [step("finops-certified-practitioner"), step("finops-certified-professional")],
  },
  {
    id: "engineering",
    number: "02",
    title: "Engineering",
    tone: "navy",
    bestFor: "Engineers who design, build, and run cloud infrastructure.",
    summary: "The Engineer study target is for people who fold cost data into infrastructure decisions.",
    roles: ["Cloud engineer", "DevOps engineer", "Platform engineer", "Solutions architect"],
    topics: ["Cost as a design constraint", "Infrastructure choices", "Rate and usage decisions", "Engineering handoff to FinOps"],
    flow: [step("finops-certified-practitioner", true, "Helpful foundation"), step("finops-certified-engineer")],
  },
  {
    id: "containers",
    number: "03",
    title: "Containers",
    tone: "teal",
    bestFor: "Platform teams running shared container infrastructure.",
    summary: "FinOps for Containers looks at container spend. The emblem says Trained, not Certified.",
    roles: ["Platform engineer", "Kubernetes operator", "DevOps engineer"],
    topics: ["Container spend", "Shared clusters", "Waste in orchestrated workloads", "Usage data"],
    flow: [step("finops-certified-practitioner", true, "Helpful foundation"), step("finops-for-containers")],
  },
  {
    id: "billing-data",
    number: "04",
    title: "Cost and usage data",
    tone: "violet",
    bestFor: "Analysts and engineers who work with billing and usage data.",
    summary: "FOCUS Analyst is the study target for the FinOps Open Cost and Usage Specification, a vendor-neutral way to read cost data.",
    roles: ["Billing analyst", "Data analyst", "Cloud economist", "FinOps analyst"],
    topics: ["FOCUS specification", "Vendor-neutral cost data", "Consistent reporting", "Usage and cost questions"],
    flow: [step("finops-focus-analyst")],
  },
  {
    id: "ai-value",
    number: "05",
    title: "AI value",
    tone: "teal",
    bestFor: "Teams that need to see and explain AI-related spend.",
    summary: "AI Value is the Foundation study target for identifying, allocating, forecasting, and reviewing AI cost.",
    roles: ["FinOps practitioner", "AI platform engineer", "Finance partner"],
    topics: ["AI cost identification", "Allocation and anomalies", "Forecasts and budgets", "Unit economics"],
    flow: [step("finops-certified-practitioner", true, "Helpful foundation"), step("finops-certified-ai-value")],
  },
  {
    id: "technology-value",
    number: "06",
    title: "Technology value",
    tone: "navy",
    bestFor: "People managing cost across more than one kind of technology estate.",
    summary: "Technology Value extends the study from public cloud into scopes such as SaaS, data center, and data cloud platforms. FOCUS Analyst remains the data-specification step.",
    roles: ["FinOps lead", "Technology finance partner", "Enterprise architect"],
    topics: ["FinOps scopes", "Public cloud", "SaaS", "Data center", "Data cloud platforms"],
    flow: [step("finops-focus-analyst", true, "Helpful foundation"), step("finops-certified-technology-value")],
  },
];

export const finopsChooser = [
  { question: "New to FinOps?", answer: "Practitioner, then Professional", pathId: "practice" },
  { question: "You build the infrastructure?", answer: "Engineer", pathId: "engineering" },
  { question: "You run containers?", answer: "FinOps for Containers", pathId: "containers" },
  { question: "You work in the billing data?", answer: "FOCUS Analyst", pathId: "billing-data" },
  { question: "The spend is AI?", answer: "AI Value", pathId: "ai-value" },
  { question: "The estate is mixed?", answer: "Technology Value", pathId: "technology-value" },
];

const courseImage: Record<string, string> = {
  "finops-certified-practitioner": "/images/cloud/courses/finops-certified-practitioner-team.jpg",
  "finops-certified-professional": "/images/cloud/courses/finops-certified-professional-lead.jpg",
  "finops-certified-engineer": "/images/cloud/courses/finops-certified-engineer-hall.jpg",
  "finops-for-containers": "/images/cloud/courses/finops-for-containers-aisle.jpg",
  "finops-focus-analyst": "/images/cloud/courses/finops-focus-analyst-board.jpg",
  "finops-certified-ai-value": "/images/cloud/courses/finops-certified-ai-value-chip.jpg",
  "finops-certified-technology-value": "/images/cloud/courses/finops-certified-technology-value-floor.jpg",
};

function modulesFor(title: string, topics: string[]): CourseModule[] {
  return [
    { title: "Module 1 — What this credential is for", lessons: ["Who the role is", "What the Foundation says the credential covers", "What this IntelliAfrica course does not award"] },
    { title: "Module 2 — The topics on this path", lessons: topics.slice(0, 4) },
    { title: `Module 3 — Practising ${title}`, lessons: ["A worked cost question", "Trade-offs", "How to explain the result"] },
    { title: "Module 4 — Next step on the path", lessons: ["What to study next", "Hands-on practice", "An exam is separate from this course"] },
  ];
}

export function finopsCredentialBySlug(slug: string) {
  return finopsCredentials.find((item) => item.slug === slug);
}

export function finopsCredentialCourses(): Course[] {
  return finopsCredentials.map((credential) => {
    const paths = finopsPaths.filter((path) => path.flow.some((item) => item.slug === credential.slug));
    const primary = paths.find((path) => path.flow[path.flow.length - 1]?.slug === credential.slug) ?? paths[0];
    const topics = primary?.topics ?? [];
    const trained = credential.status === "Trained" ? " The Foundation emblem for this course says Trained, not Certified." : "";
    return {
      slug: credential.slug,
      title: credential.title,
      category: "FinOps",
      level: credential.level,
      platform: "FinOps",
      image: courseImage[credential.slug],
      durationLabel: "",
      shortDescription: primary
        ? `Study route toward ${credential.title}. ${primary.summary}`
        : `Study route toward ${credential.title}.`,
      description: `${credential.title} is taught as an IntelliAfrica course on the FinOps practice named in that credential.${trained} ${finopsDisclaimer}`,
      overview: `${primary?.summary ?? "A structured look at this FinOps credential."} Best suited to ${primary?.bestFor ?? "learners following this path."}${trained} ${finopsDisclaimer}`,
      learningOutcomes: [
        `Explain what the ${credential.title} credential is for.`,
        "Describe the topics listed on this path in plain language.",
        "Place this credential before or after the neighbouring steps.",
        "Say clearly that this course does not award the FinOps credential.",
      ],
      industryApplications: topics,
      requirements: ["FinOps Fundamentals is helpful"],
      targetAudience: primary?.roles ?? ["FinOps learners"],
      modules: modulesFor(credential.band, topics),
      materials: [],
    };
  });
}

export function finopsPathsForCourse(slug: string) {
  const extra: Record<string, string[]> = {
    "finops-fundamentals": ["practice"],
    "cloud-cost-management": ["practice"],
    "cloud-cost-optimization": ["practice", "engineering"],
  };
  const ids = new Set(extra[slug] ?? []);
  return finopsPaths.filter((path) => ids.has(path.id) || path.flow.some((item) => item.slug === slug));
}
