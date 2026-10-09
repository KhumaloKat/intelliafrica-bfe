import type { Course, CourseModule } from "@/lib/courses";

export type AliKind = "practitioner" | "associate" | "professional" | "expert";

export type AliCredential = {
  slug: string;
  title: string;
  band: string;
  kind: AliKind;
  level: "Foundations" | "Intermediate" | "Advanced" | "Expert";
  code?: string;
  /** Shown in the course text. The Academy chart marked this role as planned. */
  planned?: boolean;
  /** Earlier name from the Academy mapping. Not printed on the emblem. */
  earlierName?: string;
};

export const aliCredentials: AliCredential[] = [
  { slug: "alibaba-business-user", title: "Alibaba Cloud Business User", band: "Business User", kind: "practitioner", level: "Foundations", code: "BUF-C01", earlierName: "ACA Business User" },
  { slug: "alibaba-generative-ai-practitioner", title: "Alibaba Cloud Generative AI Practitioner", band: "Generative AI", kind: "practitioner", level: "Foundations", planned: true },
  { slug: "alibaba-generative-ai-engineer", title: "Alibaba Cloud Generative AI Engineer", band: "Generative AI Engineer", kind: "associate", level: "Intermediate", code: "GAA-C01", earlierName: "ACA Generative AI Engineer" },
  { slug: "alibaba-cloud-engineer", title: "Alibaba Cloud Engineer", band: "Cloud Engineer", kind: "associate", level: "Intermediate", code: "CEA-C01", earlierName: "ACA Cloud Computing" },
  { slug: "alibaba-cloud-security-engineer", title: "Alibaba Cloud Security Engineer", band: "Cloud Security Engineer", kind: "associate", level: "Intermediate", code: "CSA-C01", earlierName: "ACA Cloud Security" },
  { slug: "alibaba-sysops-admin", title: "Alibaba Cloud SysOps Administrator", band: "SysOps Admin", kind: "associate", level: "Intermediate", code: "SOA-C01", earlierName: "ACA System Operator" },
  { slug: "alibaba-developer", title: "Alibaba Cloud Developer", band: "Developer", kind: "associate", level: "Intermediate", planned: true },
  { slug: "alibaba-data-engineer", title: "Alibaba Cloud Data Engineer", band: "Data Engineer", kind: "associate", level: "Intermediate", planned: true },
  { slug: "alibaba-genai-image-architect", title: "Alibaba Cloud GenAI Image Architect", band: "GenAI Image Architect", kind: "professional", level: "Advanced", planned: true },
  { slug: "alibaba-llm-architect", title: "Alibaba Cloud LLM Architect", band: "LLM Architect", kind: "professional", level: "Advanced", planned: true },
  { slug: "alibaba-cloud-architect", title: "Alibaba Cloud Architect", band: "Cloud Architect", kind: "professional", level: "Advanced", code: "CAP-C01", earlierName: "ACP Cloud Computing" },
  { slug: "alibaba-devops-architect", title: "Alibaba Cloud DevOps Architect", band: "DevOps Architect", kind: "professional", level: "Advanced", planned: true },
  { slug: "alibaba-solutions-architect", title: "Alibaba Cloud Solutions Architect", band: "Solutions Architect", kind: "expert", level: "Expert", code: "SAE-C01", earlierName: "ACE Cloud Computing" },
];

export const aliDisclaimer =
  "These names are Alibaba Cloud credentials a learner can study toward. IntelliAfrica does not award them, and completing a course is not an Alibaba Cloud certification.";

export type AliStep = { slug: string; optional?: boolean; note?: string };

export type AliNode =
  | { type: "step"; step: AliStep }
  | { type: "choice"; options: AliStep[] };

export type AliPath = {
  id: string;
  number: string;
  title: string;
  tone: "blue" | "teal" | "violet" | "navy";
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  flow: AliNode[];
};

const step = (slug: string, optional = false, note?: string): AliNode => ({
  type: "step",
  step: { slug, optional, note },
});

export const aliPaths: AliPath[] = [
  {
    id: "general",
    number: "01",
    title: "General knowledge",
    tone: "navy",
    bestFor: "People new to cloud who need a business-level vocabulary.",
    summary: "Business User is the practitioner study target. The Academy chart places it at level 200.",
    roles: ["Business user", "Team lead", "Analyst new to cloud"],
    topics: ["Cloud vocabulary", "What a cloud service is for", "How a business talks about cloud"],
    flow: [step("alibaba-business-user")],
  },
  {
    id: "generative-ai",
    number: "02",
    title: "Generative AI",
    tone: "violet",
    bestFor: "People building or shaping generative AI on a cloud platform.",
    summary: "The chart runs from a practitioner introduction, to Generative AI Engineer, then a choice of image or language-model architect.",
    roles: ["Generative AI engineer", "AI architect", "Application builder"],
    topics: ["Generative AI concepts", "Engineering an AI feature", "Image generation", "Language models"],
    flow: [
      step("alibaba-generative-ai-practitioner", true, "Marked planned"),
      step("alibaba-generative-ai-engineer"),
      { type: "choice", options: [{ slug: "alibaba-genai-image-architect", note: "Marked planned" }, { slug: "alibaba-llm-architect", note: "Marked planned" }] },
    ],
  },
  {
    id: "computing",
    number: "03",
    title: "Cloud computing",
    tone: "teal",
    bestFor: "Engineers and architects who design and run cloud systems.",
    summary: "Cloud Engineer, then Cloud Architect, then Solutions Architect. The Academy chart places these at associate, professional, and expert.",
    roles: ["Cloud engineer", "Cloud architect", "Solutions architect"],
    topics: ["Core cloud services", "Architecture", "Distributed systems", "Design trade-offs"],
    flow: [step("alibaba-cloud-engineer"), step("alibaba-cloud-architect"), step("alibaba-solutions-architect")],
  },
  {
    id: "security",
    number: "04",
    title: "Cloud security",
    tone: "navy",
    bestFor: "People who secure cloud workloads.",
    summary: "Cloud Security Engineer is the associate study target on this track. The Academy said the older professional security credential was still being refreshed, so it is not listed.",
    roles: ["Cloud security engineer", "Security analyst"],
    topics: ["Identity", "Workload protection", "Security operations", "Shared responsibility"],
    flow: [step("alibaba-cloud-security-engineer")],
  },
  {
    id: "operations",
    number: "05",
    title: "Cloud operations",
    tone: "blue",
    bestFor: "Operators who keep cloud systems running.",
    summary: "SysOps Administrator is the associate study target for day-to-day operations.",
    roles: ["SysOps administrator", "Cloud operator", "Operations engineer"],
    topics: ["Monitoring", "Change", "Reliability", "Operational ownership"],
    flow: [step("alibaba-sysops-admin")],
  },
  {
    id: "cloud-native",
    number: "06",
    title: "Cloud native",
    tone: "teal",
    bestFor: "Developers and delivery leads working with cloud-native systems.",
    summary: "The chart shows Developer, then DevOps Architect. Both were marked planned on that chart.",
    roles: ["Cloud developer", "DevOps architect", "Platform engineer"],
    topics: ["Application delivery", "Automation", "Cloud-native runtime"],
    flow: [step("alibaba-developer", true, "Marked planned"), step("alibaba-devops-architect", true, "Marked planned")],
  },
  {
    id: "data",
    number: "07",
    title: "Data engineering",
    tone: "violet",
    bestFor: "People who move and prepare data on a cloud platform.",
    summary: "Data Engineer is the associate study target on this track. The Academy chart marked it as planned.",
    roles: ["Data engineer", "Analytics engineer"],
    topics: ["Data movement", "Storage choices", "Pipelines", "Data quality"],
    flow: [step("alibaba-data-engineer", true, "Marked planned")],
  },
];

export const aliChooser = [
  { question: "New to cloud?", answer: "Business User", pathId: "general" },
  { question: "Generative AI?", answer: "Engineer, then image or LLM architect", pathId: "generative-ai" },
  { question: "Design cloud systems?", answer: "Engineer, Architect, then Solutions Architect", pathId: "computing" },
  { question: "Security?", answer: "Cloud Security Engineer", pathId: "security" },
  { question: "Keep systems running?", answer: "SysOps Administrator", pathId: "operations" },
  { question: "Build and ship software?", answer: "Developer, then DevOps Architect", pathId: "cloud-native" },
  { question: "Data?", answer: "Data Engineer", pathId: "data" },
];

const courseImage: Record<string, string> = {
  "alibaba-business-user": "/images/cloud/courses/alibaba-business-user.jpg",
  "alibaba-generative-ai-practitioner": "/images/cloud/courses/alibaba-generative-ai-practitioner.jpg",
  "alibaba-generative-ai-engineer": "/images/cloud/courses/alibaba-generative-ai-engineer.jpg",
  "alibaba-cloud-engineer": "/images/cloud/courses/alibaba-cloud-engineer.jpg",
  "alibaba-cloud-security-engineer": "/images/cloud/courses/alibaba-cloud-security-engineer.jpg",
  "alibaba-sysops-admin": "/images/cloud/courses/alibaba-sysops-admin.jpg",
  "alibaba-developer": "/images/cloud/courses/alibaba-developer.jpg",
  "alibaba-data-engineer": "/images/cloud/courses/alibaba-data-engineer.jpg",
  "alibaba-genai-image-architect": "/images/cloud/courses/alibaba-genai-image-architect.jpg",
  "alibaba-llm-architect": "/images/cloud/courses/alibaba-llm-architect.jpg",
  "alibaba-cloud-architect": "/images/cloud/courses/alibaba-cloud-architect.jpg",
  "alibaba-devops-architect": "/images/cloud/courses/alibaba-devops-architect.jpg",
  "alibaba-solutions-architect": "/images/cloud/courses/alibaba-solutions-architect.jpg",
};

function modulesFor(title: string, topics: string[]): CourseModule[] {
  return [
    { title: "Module 1 — What this credential is for", lessons: ["Who the role is", "What the Academy says the credential covers", "What this IntelliAfrica course does not award"] },
    { title: "Module 2 — The topics on this path", lessons: topics.slice(0, 4) },
    { title: `Module 3 — Practising ${title}`, lessons: ["A worked scenario", "Trade-offs", "How to explain the design"] },
    { title: "Module 4 — Next step on the path", lessons: ["What to study next", "Hands-on practice", "An exam is separate from this course"] },
  ];
}

export function aliCredentialBySlug(slug: string) {
  return aliCredentials.find((item) => item.slug === slug);
}

function nodesOf(path: AliPath) {
  return path.flow.flatMap((node) => (node.type === "step" ? [node.step] : node.options));
}

export function aliCredentialCourses(): Course[] {
  return aliCredentials.map((credential) => {
    const paths = aliPaths.filter((path) => nodesOf(path).some((item) => item.slug === credential.slug));
    const primary = paths[0];
    const topics = primary?.topics ?? [];
    const earlier = credential.earlierName ? ` The Academy mapping lists an earlier name, ${credential.earlierName}.` : "";
    const planned = credential.planned ? " The Academy chart marked this role as planned." : "";
    const code = credential.code ? ` Code ${credential.code}.` : "";
    return {
      slug: credential.slug,
      title: credential.title,
      category: "Alibaba Cloud",
      level: credential.level,
      platform: "Alibaba Cloud",
      image: courseImage[credential.slug],
      durationLabel: "",
      shortDescription: primary
        ? `Study route toward ${credential.band}.${code} ${primary.summary}`
        : `Study route toward ${credential.band}.`,
      description: `${credential.title} is taught as an IntelliAfrica course on Alibaba Cloud.${code}${earlier}${planned} ${aliDisclaimer}`,
      overview: `${primary?.summary ?? "A structured look at this Alibaba Cloud credential."} Best suited to ${primary?.bestFor ?? "learners following this path."}${code}${earlier}${planned} ${aliDisclaimer}`,
      learningOutcomes: [
        `Explain what the ${credential.band} credential is for.`,
        "Describe the topics listed on this path in plain language.",
        "Place this credential before or after the neighbouring steps.",
        "Say clearly that this course does not award the Alibaba Cloud credential.",
      ],
      industryApplications: topics,
      requirements: ["Cloud Computing Fundamentals is helpful"],
      targetAudience: primary?.roles ?? ["Alibaba Cloud learners"],
      modules: modulesFor(credential.band, topics),
      materials: [],
    };
  });
}

export function aliPathsForCourse(slug: string) {
  return aliPaths.filter((path) => nodesOf(path).some((item) => item.slug === slug));
}
