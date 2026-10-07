import type { Course, CourseModule } from "@/lib/courses";

export type AwsKind = "foundational" | "associate" | "professional" | "specialty";

export type AwsCredential = {
  slug: string;
  title: string;
  kind: AwsKind;
  note?: string;
};

export const awsCredentials: AwsCredential[] = [
  { slug: "aws-cloud-practitioner", title: "Cloud Practitioner", kind: "foundational" },
  { slug: "aws-ai-practitioner", title: "AI Practitioner", kind: "foundational" },
  { slug: "aws-ai-business-strategist", title: "AI Business Strategist", kind: "specialty" },
  { slug: "aws-solutions-architect-associate", title: "Solutions Architect", kind: "associate" },
  { slug: "aws-solutions-architect-professional", title: "Solutions Architect", kind: "professional" },
  { slug: "aws-security-specialty", title: "Security", kind: "specialty" },
  { slug: "aws-cloudops-engineer", title: "CloudOps Engineer", kind: "associate" },
  { slug: "aws-devops-engineer-professional", title: "DevOps Engineer", kind: "professional" },
  { slug: "aws-developer-associate", title: "Developer", kind: "associate", note: "DVA-C03" },
  { slug: "aws-data-engineer-associate", title: "Data Engineer", kind: "associate" },
  { slug: "aws-machine-learning-engineer", title: "Machine Learning Engineer", kind: "associate", note: "MLA-C02" },
  { slug: "aws-generative-ai-developer", title: "Generative AI Developer", kind: "professional" },
  { slug: "aws-data-analytics-specialty", title: "Data Analytics", kind: "specialty" },
  { slug: "aws-machine-learning-specialty", title: "Machine Learning", kind: "specialty" },
  { slug: "aws-database-specialty", title: "Database", kind: "specialty" },
  { slug: "aws-sap-on-aws", title: "SAP on AWS", kind: "specialty" },
  { slug: "aws-advanced-security", title: "Advanced Security", kind: "specialty" },
  { slug: "aws-advanced-networking", title: "Advanced Networking", kind: "specialty", note: "Retiring 31 Dec 2026" },
];

export type AwsStep = {
  slug: string;
  optional?: boolean;
  note?: string;
};

export type AwsPath = {
  id: string;
  number: number;
  title: string;
  tone: string;
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  flow: AwsStep[];
};

const step = (slug: string, extra?: Partial<AwsStep>): AwsStep => ({ slug, ...extra });

export const awsPaths: AwsPath[] = [
  {
    id: "foundations",
    number: 1,
    title: "Cloud Foundations and Business",
    tone: "violet",
    bestFor: "Everyone new to cloud, plus business leaders, product managers, and consultants.",
    summary: "Build cloud fluency, understand AI opportunities, and drive business value.",
    roles: ["Business leader", "Product manager", "Project manager", "Consultant", "Analyst"],
    topics: ["Cloud fluency", "AI opportunities", "Business value"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-ai-practitioner"),
      step("aws-ai-business-strategist"),
    ],
  },
  {
    id: "architecture",
    number: 2,
    title: "Architecture",
    tone: "blue",
    bestFor: "Solution architects and cloud design professionals.",
    summary: "Design scalable, resilient, secure, and cost-effective cloud solutions.",
    roles: ["Solutions architect", "Cloud architect", "Enterprise architect", "Technical consultant"],
    topics: ["Scalable design", "Resilience", "Security", "Cost"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-solutions-architect-associate"),
      step("aws-solutions-architect-professional"),
      step("aws-security-specialty", { optional: true }),
    ],
  },
  {
    id: "operations",
    number: 3,
    title: "Cloud Operations",
    tone: "green",
    bestFor: "Operations, infrastructure, and reliability engineers.",
    summary: "Operate, monitor, and manage AWS environments at scale.",
    roles: ["Cloud operations engineer", "SRE", "Systems engineer", "IT operations manager"],
    topics: ["Operations", "Monitoring", "Scale"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-cloudops-engineer"),
      step("aws-devops-engineer-professional"),
      step("aws-security-specialty", { optional: true }),
    ],
  },
  {
    id: "devops",
    number: 4,
    title: "DevOps and Platform Engineering",
    tone: "pink",
    bestFor: "Engineers building and operating scalable platforms.",
    summary: "Implement CI/CD, automation, infrastructure as code, and reliable platforms.",
    roles: ["DevOps engineer", "Platform engineer", "Release manager", "Site reliability engineer"],
    topics: ["CI/CD", "Automation", "Infrastructure as code", "Reliability"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-developer-associate"),
      step("aws-cloudops-engineer"),
      step("aws-devops-engineer-professional"),
    ],
  },
  {
    id: "development",
    number: 5,
    title: "Software and Application Development",
    tone: "orange",
    bestFor: "Software developers and application builders.",
    summary: "Build, deploy, and maintain modern cloud applications and AI-assisted solutions.",
    roles: ["Software developer", "Application developer", "Backend engineer", "Full stack developer"],
    topics: ["Cloud applications", "Deployment", "AI-assisted solutions"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-developer-associate"),
      step("aws-devops-engineer-professional"),
    ],
  },
  {
    id: "data",
    number: 6,
    title: "Data Engineering and Analytics",
    tone: "teal",
    bestFor: "Data engineers, analysts, and data-driven roles.",
    summary: "Build data pipelines, analytics solutions, and data-driven applications.",
    roles: ["Data engineer", "Data analyst", "BI engineer", "Data platform engineer"],
    topics: ["Data pipelines", "Analytics", "Data-driven applications"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-solutions-architect-associate"),
      step("aws-data-engineer-associate"),
      step("aws-machine-learning-engineer", { optional: true }),
    ],
  },
  {
    id: "ai",
    number: 7,
    title: "AI and Machine Learning",
    tone: "violet",
    bestFor: "ML engineers, data scientists, and AI builders.",
    summary: "Build, train, and deploy machine learning models and generative AI solutions.",
    roles: ["ML engineer", "Data scientist", "AI engineer", "Applied scientist"],
    topics: ["Machine learning models", "Training and deployment", "Generative AI"],
    flow: [
      step("aws-ai-practitioner"),
      step("aws-solutions-architect-associate"),
      step("aws-machine-learning-engineer"),
      step("aws-generative-ai-developer"),
    ],
  },
  {
    id: "generative",
    number: 8,
    title: "Generative and Agentic AI",
    tone: "gold",
    bestFor: "Builders of generative AI and agentic solutions.",
    summary: "Work with foundation models, Amazon Bedrock, RAG, agents, and responsible AI.",
    roles: ["Generative AI developer", "AI solutions architect", "LLM engineer", "Prompt engineer", "AI product builder"],
    topics: ["Foundation models", "Amazon Bedrock", "RAG", "Agents", "Responsible AI"],
    flow: [
      step("aws-ai-practitioner"),
      step("aws-developer-associate"),
      step("aws-machine-learning-engineer"),
      step("aws-generative-ai-developer"),
    ],
  },
  {
    id: "security",
    number: 9,
    title: "Cybersecurity",
    tone: "red",
    bestFor: "Security engineers, architects, and risk professionals.",
    summary: "Design and implement security controls to protect AWS workloads.",
    roles: ["Security engineer", "Security architect", "Cloud security analyst", "Risk and compliance"],
    topics: ["Security controls", "Workload protection"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-solutions-architect-associate"),
      step("aws-cloudops-engineer"),
      step("aws-security-specialty"),
    ],
  },
  {
    id: "networking",
    number: 10,
    title: "Networking",
    tone: "blue",
    bestFor: "Network and infrastructure professionals.",
    summary: "Design and manage complex networking solutions, including hybrid, multi-region, and edge.",
    roles: ["Network engineer", "Solutions architect", "Network specialist"],
    topics: ["Hybrid networking", "Multi-region", "Edge"],
    flow: [
      step("aws-cloud-practitioner"),
      step("aws-solutions-architect-associate"),
      step("aws-advanced-networking"),
    ],
  },
  {
    id: "specialties",
    number: 11,
    title: "AI, ML, and Applied Specialties",
    tone: "green",
    bestFor: "Additional specializations to consider.",
    summary: "Deepen expertise in a specific domain after a role credential.",
    roles: ["Domain specialist", "Solutions architect", "Technical lead"],
    topics: ["Data analytics", "Machine learning", "Database", "SAP on AWS", "Advanced security"],
    flow: [
      step("aws-data-analytics-specialty"),
      step("aws-machine-learning-specialty"),
      step("aws-database-specialty"),
      step("aws-sap-on-aws"),
      step("aws-advanced-security"),
    ],
  },
];

export const awsChooser = [
  { question: "New to cloud?", answer: "Cloud Practitioner", pathId: "foundations" },
  { question: "Designing solutions?", answer: "Solutions Architect", pathId: "architecture" },
  { question: "Operating environments?", answer: "CloudOps Engineer", pathId: "operations" },
  { question: "Platforms or DevOps?", answer: "DevOps Engineer", pathId: "devops" },
  { question: "Building applications?", answer: "Developer, DVA-C03", pathId: "development" },
  { question: "Data and analytics?", answer: "Data Engineer", pathId: "data" },
  { question: "Machine learning?", answer: "Machine Learning Engineer, MLA-C02", pathId: "ai" },
  { question: "Generative or agentic AI?", answer: "Generative AI Developer", pathId: "generative" },
  { question: "Security?", answer: "Security Specialty", pathId: "security" },
  { question: "Networking?", answer: "Advanced Networking", pathId: "networking" },
  { question: "A domain specialty?", answer: "Data, ML, database, SAP, or security", pathId: "specialties" },
];

export const awsUpdates = [
  "CloudOps Engineer Associate is the current name. It was formerly SysOps Administrator.",
  "Machine Learning Engineer Associate (MLA-C02) beta opened on 29 September 2026. General availability is 14 January 2027.",
  "Developer Associate (DVA-C03) registration opens on 27 October 2026. General availability is 1 December 2026.",
  "Advanced Networking Specialty retires on 31 December 2026. No replacement is shown, so the networking path still names it.",
];

export const awsDisclaimer =
  "These names are AWS credentials a learner can study toward. IntelliAfrica does not award them, and completing a course is not an AWS certification.";

const levelFor: Record<AwsKind, string> = {
  foundational: "Foundations",
  associate: "Intermediate",
  professional: "Advanced",
  specialty: "Advanced",
};

const levelWord: Record<AwsKind, string> = {
  foundational: "Foundational",
  associate: "Associate",
  professional: "Professional",
  specialty: "Specialty",
};

const courseImageOverrides: Record<string, string> = {
  "aws-ai-practitioner": "/images/cloud/courses/aws-ai-practitioner-npu.jpg",
  "aws-developer-associate": "/images/cloud/courses/aws-developer-associate-code.jpg",
};

function imageFor(slug: string) {
  return courseImageOverrides[slug] ?? `/images/cloud/courses/${slug}.jpg`;
}

function courseTitle(credential: AwsCredential) {
  const shared = awsCredentials.some((item) => item.title === credential.title && item.slug !== credential.slug);
  return shared ? `AWS ${credential.title} ${levelWord[credential.kind]}` : `AWS ${credential.title}`;
}

function modulesFor(title: string, topics: string[]): CourseModule[] {
  return [
    { title: "Module 1 — What this credential is for", lessons: ["Who the role is", "What the credential is said to cover", "What this IntelliAfrica course does not award"] },
    { title: "Module 2 — The topics on this path", lessons: topics.slice(0, 4) },
    { title: `Module 3 — Practising ${title}`, lessons: ["A worked scenario", "Trade-offs", "How to explain the design"] },
    { title: "Module 4 — Next step on the path", lessons: ["What to study next", "Hands-on practice", "Exam preparation is separate from an award"] },
  ];
}

export function awsCredentialCourses(): Course[] {
  return awsCredentials.map((credential, index) => {
    const paths = awsPaths.filter((path) => path.flow.some((item) => item.slug === credential.slug));
    const primary = paths.find((path) => path.flow.at(-1)?.slug === credential.slug) ?? paths[0];
    const topics = primary?.topics ?? [];
    const extra = credential.note ? ` ${credential.note}.` : "";
    return {
      slug: credential.slug,
      title: courseTitle(credential),
      category: "AWS",
      level: levelFor[credential.kind],
      platform: "AWS",
      image: imageFor(credential.slug),
      durationLabel: "",
      shortDescription: primary
        ? `Study route toward AWS ${credential.title}.${extra} ${primary.summary}`
        : `Study route toward AWS ${credential.title}.${extra}`,
      description: `AWS ${credential.title} is taught as an IntelliAfrica course on Amazon Web Services.${extra} ${awsDisclaimer}`,
      overview: `${primary?.summary ?? "A structured look at this AWS credential."} Best suited to ${primary?.bestFor ?? "learners following this path."}${extra} ${awsDisclaimer}`,
      learningOutcomes: [
        `Explain what the AWS ${credential.title} credential is for.`,
        "Describe the topics listed on this path in plain language.",
        "Place this credential before or after the neighbouring steps.",
        "Say clearly that this course does not award the AWS credential.",
      ],
      industryApplications: topics,
      requirements: ["Comfort with a browser", "Cloud Computing Fundamentals is helpful"],
      targetAudience: primary?.roles ?? ["AWS learners"],
      modules: modulesFor(credential.title, topics),
      materials: [],
    };
  });
}

export function awsCredentialBySlug(slug: string) {
  return awsCredentials.find((item) => item.slug === slug);
}

export function awsPathsForCourse(slug: string) {
  const extra: Record<string, string[]> = {
    "aws-cloud-fundamentals": ["foundations"],
    "aws-cloud-architecture": ["architecture"],
    "aws-solutions-architecture": ["architecture"],
    "aws-devops": ["devops", "development"],
  };
  const ids = new Set(extra[slug] ?? []);
  return awsPaths.filter((path) => ids.has(path.id) || path.flow.some((item) => item.slug === slug));
}
