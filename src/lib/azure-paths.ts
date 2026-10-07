import type { Course, CourseModule } from "@/lib/courses";

export type AzureKind = "fundamentals" | "associate" | "expert";

export type AzureCredential = {
  slug: string;
  code: string;
  title: string;
  kind: AzureKind;
  /** Retired exam this current credential stands in for. Shown in the course text, not on the emblem. */
  replaces?: string;
};

export const azureCredentials: AzureCredential[] = [
  { slug: "azure-az-900", code: "AZ-900", title: "Azure Fundamentals", kind: "fundamentals" },
  { slug: "azure-ai-900", code: "AI-900", title: "Azure AI Fundamentals", kind: "fundamentals" },
  { slug: "azure-dp-900", code: "DP-900", title: "Azure Data Fundamentals", kind: "fundamentals" },
  { slug: "azure-az-104", code: "AZ-104", title: "Azure Administrator Associate", kind: "associate" },
  { slug: "azure-az-305", code: "AZ-305", title: "Azure Solutions Architect Expert", kind: "expert" },
  { slug: "azure-ai-200", code: "AI-200", title: "Azure AI Cloud Developer Associate", kind: "associate", replaces: "AZ-204 Azure Developer Associate" },
  { slug: "azure-az-400", code: "AZ-400", title: "DevOps Engineer Expert", kind: "expert" },
  { slug: "azure-dp-203", code: "DP-203", title: "Azure Data Engineer Associate", kind: "associate" },
  { slug: "azure-dp-600", code: "DP-600", title: "Fabric Analytics Engineer Associate", kind: "associate" },
  { slug: "azure-ai-102", code: "AI-102", title: "Azure AI Engineer Associate", kind: "associate", replaces: "AI-100" },
  { slug: "azure-ai-301", code: "AI-301", title: "Azure AI Apps and Agents Developer Associate", kind: "associate", replaces: "AI-100" },
  { slug: "azure-sc-900", code: "SC-900", title: "Security, Compliance, and Identity Fundamentals", kind: "fundamentals" },
  { slug: "azure-sc-500", code: "SC-500", title: "Cloud and AI Security Engineer Associate", kind: "associate", replaces: "AZ-500 Azure Security Engineer Associate" },
  { slug: "azure-az-700", code: "AZ-700", title: "Azure Network Engineer Associate", kind: "associate" },
  { slug: "azure-sc-200", code: "SC-200", title: "Security Operations Analyst Associate", kind: "associate" },
  { slug: "azure-dp-300", code: "DP-300", title: "Azure Database Administrator Associate", kind: "associate" },
];

export type AzureStep = {
  slug: string;
  optional?: boolean;
  note?: string;
};

export type AzurePath = {
  id: string;
  number: number;
  title: string;
  tone: string;
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  flow: AzureStep[];
};

const step = (slug: string, extra?: Partial<AzureStep>): AzureStep => ({ slug, ...extra });

export const azurePaths: AzurePath[] = [
  {
    id: "foundations",
    number: 1,
    title: "Cloud Foundations and Business",
    tone: "blue",
    bestFor: "Everyone new to cloud, business leaders, students, and non-technical roles.",
    summary: "Cloud concepts, Azure services, architecture language, security and compliance, and business value.",
    roles: ["Business analyst", "Product manager", "Consultant", "Student", "Aspiring cloud practitioner"],
    topics: ["Cloud concepts", "Azure services", "Cloud architecture", "Security, privacy, compliance", "Business value and cost"],
    flow: [
      step("azure-az-900", { note: "Core starting point" }),
      step("azure-ai-900", { optional: true }),
      step("azure-dp-900", { optional: true }),
    ],
  },
  {
    id: "administration",
    number: 2,
    title: "Cloud Administration and Operations",
    tone: "green",
    bestFor: "Cloud administrators, infrastructure professionals, and operations professionals.",
    summary: "Identity, compute, storage, networking, monitoring, and continuity for day-to-day Azure operations.",
    roles: ["Azure administrator", "Cloud administrator", "Cloud engineer", "Infrastructure engineer", "IT operations engineer"],
    topics: ["Identity and governance", "Compute and storage", "Virtual networking", "Monitoring and management", "Backup and business continuity"],
    flow: [
      step("azure-az-900", { note: "Recommended start" }),
      step("azure-az-104"),
    ],
  },
  {
    id: "architecture",
    number: 3,
    title: "Cloud Architecture",
    tone: "violet",
    bestFor: "Solution architects and technical design professionals.",
    summary: "Solution design across identity, compute, storage, networking, continuity, cost, and the Well-Architected Framework.",
    roles: ["Cloud architect", "Azure solutions architect", "Enterprise architect", "Technical consultant"],
    topics: ["Solution design and architecture", "Identity and governance", "Compute, storage, networking", "Business continuity and resiliency", "Cost optimization", "Well-Architected Framework"],
    flow: [
      step("azure-az-900", { note: "or relevant experience" }),
      step("azure-az-104", { note: "or relevant experience" }),
      step("azure-az-305"),
    ],
  },
  {
    id: "development",
    number: 4,
    title: "Application Development and AI Cloud Development",
    tone: "orange",
    bestFor: "Software developers, application builders, and people adding AI to applications.",
    summary: "Cloud-native applications, Azure APIs, and AI-enabled development. AZ-204 is retired, so this path uses AI-200.",
    roles: ["Cloud developer", "Azure developer", "AI cloud developer", "Software engineer", "Application engineer"],
    topics: ["Cloud-native application development", "APIs and Azure services", "AI-enabled application development", "Modern development tools"],
    flow: [
      step("azure-az-900", { note: "Recommended" }),
      step("azure-ai-200"),
    ],
  },
  {
    id: "devops",
    number: 5,
    title: "DevOps, SRE, and Platform Engineering",
    tone: "red",
    bestFor: "DevOps engineers, SREs, and platform engineers.",
    summary: "Pipelines, infrastructure as code, observability, reliability, security in delivery, and release management.",
    roles: ["DevOps engineer", "SRE", "Platform engineer", "Release engineer", "Cloud engineer"],
    topics: ["CI/CD and source control", "Infrastructure as code", "Monitoring and observability", "Reliability and automation", "Security integration", "Release and change management"],
    flow: [
      step("azure-az-900", { note: "or relevant experience" }),
      step("azure-az-104", { note: "or developer experience" }),
      step("azure-az-400"),
    ],
  },
  {
    id: "data",
    number: 6,
    title: "Data and Analytics",
    tone: "teal",
    bestFor: "Data analysts, data engineers, and analytics professionals.",
    summary: "Data engineering, Microsoft Fabric, integration and pipelines, governance, and analytics.",
    roles: ["Data engineer", "Data analyst", "Analytics engineer", "BI specialist", "Data platform engineer"],
    topics: ["Data engineering and analytics", "Microsoft Fabric and data platform", "Data integration, pipelines, and ETL", "Data governance and security", "Analytics and business intelligence"],
    flow: [
      step("azure-dp-900"),
      step("azure-dp-203"),
      step("azure-dp-600"),
    ],
  },
  {
    id: "ai",
    number: 7,
    title: "AI, Machine Learning, and Generative AI",
    tone: "violet",
    bestFor: "ML engineers, data scientists, and AI builders.",
    summary: "Azure AI, generative AI, agents, and MLOps. The retired AI-100 exam is not on this path.",
    roles: ["AI engineer", "Generative AI developer", "AI agent developer", "ML engineer", "AI application engineer"],
    topics: ["Azure AI and generative AI", "Azure OpenAI and AI services", "AI agents and applications", "Model integration and MLOps", "Responsible AI and governance"],
    flow: [
      step("azure-ai-900"),
      step("azure-ai-102"),
      step("azure-ai-301"),
    ],
  },
  {
    id: "security",
    number: 8,
    title: "Cybersecurity",
    tone: "orange",
    bestFor: "Security engineers, architects, and risk professionals.",
    summary: "Identity, threat protection, workload security, and compliance. AZ-500 is retired, so this path uses SC-500.",
    roles: ["Cloud security engineer", "AI security engineer", "Security engineer", "Security architect", "Risk and compliance"],
    topics: ["Identity and access security", "Threat protection and detection", "Data, application, and infrastructure security", "Compliance and governance", "Security for AI and cloud workloads"],
    flow: [
      step("azure-sc-900"),
      step("azure-sc-500"),
    ],
  },
  {
    id: "networking",
    number: 9,
    title: "Networking",
    tone: "pink",
    bestFor: "Network and infrastructure professionals.",
    summary: "Virtual networks, hybrid connectivity, application delivery, and network security.",
    roles: ["Azure network engineer", "Cloud network engineer", "Infrastructure engineer", "Network analyst"],
    topics: ["Virtual networks and connectivity", "Hybrid networking", "Application delivery and load balancing", "Network security and monitoring", "Private access and network integration"],
    flow: [
      step("azure-az-900", { note: "or relevant experience" }),
      step("azure-az-700"),
    ],
  },
  {
    id: "identity",
    number: 10,
    title: "Identity and Security Operations",
    tone: "blue",
    bestFor: "Identity engineers, security operations, and SOC professionals.",
    summary: "Microsoft Entra ID, detection and response, Defender and Sentinel, and security operations.",
    roles: ["Identity engineer", "Security operations analyst", "SOC analyst", "Security analyst"],
    topics: ["Microsoft Entra ID", "Threat detection and response", "Microsoft Defender and Sentinel", "Incident response and threat hunting", "Security operations and monitoring"],
    flow: [
      step("azure-sc-900"),
      step("azure-sc-200"),
    ],
  },
  {
    id: "databases",
    number: 11,
    title: "Databases and Data Platform",
    tone: "green",
    bestFor: "Database administrators and data platform engineers.",
    summary: "Azure SQL and database services, resilience, performance, migration, and data governance.",
    roles: ["Database administrator", "Data platform engineer", "SQL engineer", "Data engineer"],
    topics: ["Azure SQL and database services", "High availability and disaster recovery", "Security and performance tuning", "Migration and data platform integration", "Data governance"],
    flow: [
      step("azure-dp-900"),
      step("azure-dp-300"),
    ],
  },
];

export const azureChooser = [
  { question: "New to cloud?", answer: "Start with AZ-900", pathId: "foundations" },
  { question: "Infrastructure or admin?", answer: "AZ-104", pathId: "administration" },
  { question: "Architecture?", answer: "AZ-305, via AZ-104", pathId: "architecture" },
  { question: "Networking?", answer: "AZ-700", pathId: "networking" },
  { question: "Development or AI apps?", answer: "AI-200", pathId: "development" },
  { question: "Security?", answer: "SC-900, then SC-500", pathId: "security" },
  { question: "Data and analytics?", answer: "DP-900, then DP-203 or DP-600", pathId: "data" },
  { question: "AI, generative AI, or agents?", answer: "AI-900, then AI-102 or AI-301", pathId: "ai" },
  { question: "DevOps or SRE?", answer: "AZ-104, or developer experience, then AZ-400", pathId: "devops" },
  { question: "Identity or security operations?", answer: "SC-900, then SC-200", pathId: "identity" },
  { question: "Databases?", answer: "DP-900, then DP-300", pathId: "databases" },
];

export const azureReplacements = [
  "AZ-204 Azure Developer Associate was retired on 31 July 2026. The development path uses AI-200.",
  "AZ-500 Azure Security Engineer Associate was retired on 31 August 2026. The security path uses SC-500.",
  "AI-100 was retired on 30 June 2026. The AI path uses AI-102 and AI-301.",
  "Azure Data Scientist Associate was retired on 1 June 2026 with no direct replacement, so it is not listed. Data and AI study uses DP-203, DP-600, AI-102, and AI-301.",
];

export const azureDisclaimer =
  "These names are Microsoft credentials a learner can study toward. IntelliAfrica does not award them, and completing a course is not a Microsoft certification, Applied Skill, or career certificate.";

const levelFor: Record<AzureKind, string> = {
  fundamentals: "Foundations",
  associate: "Intermediate",
  expert: "Advanced",
};

function modulesFor(title: string, topics: string[]): CourseModule[] {
  return [
    { title: "Module 1 — What this credential is for", lessons: ["Who the role is", "What the exam is said to cover", "What this IntelliAfrica course does not award"] },
    { title: "Module 2 — The topics on this path", lessons: topics.slice(0, 4).concat(topics.length ? [] : ["Core ideas for this role"]) },
    { title: `Module 3 — Practising ${title}`, lessons: ["A worked scenario", "Trade-offs", "How to explain the design"] },
    { title: "Module 4 — Next step on the path", lessons: ["What to study next", "Hands-on practice", "Exam preparation is separate from an award"] },
  ];
}

const courseImageOverrides: Record<string, string> = {
  "azure-ai-200": "/images/cloud/courses/azure-ai-200-brief.png",
  "azure-sc-200": "/images/cloud/courses/azure-sc-200-dashboard.jpg",
  "azure-sc-500": "/images/cloud/courses/azure-sc-500-shield.png",
  "azure-az-700": "/images/cloud/courses/azure-az-700-room.png",
  "azure-dp-300": "/images/cloud/courses/azure-dp-300-network.png",
  "azure-az-305": "/images/cloud/courses/azure-az-305-review.png",
};

function imageFor(slug: string) {
  return courseImageOverrides[slug] ?? `/images/cloud/courses/${slug}.jpg`;
}

export function azureCredentialCourses(): Course[] {
  return azureCredentials.map((credential, index) => {
    const paths = azurePaths.filter((path) => path.flow.some((item) => item.slug === credential.slug));
    const primary = paths.find((path) => path.flow[path.flow.length - 1]?.slug === credential.slug) ?? paths[0];
    const topics = primary?.topics ?? [];
    const replacement = credential.replaces
      ? ` This is the current study target in place of the retired ${credential.replaces} exam.`
      : "";
    return {
      slug: credential.slug,
      title: `${credential.code} ${credential.title}`,
      category: "Microsoft Azure",
      level: levelFor[credential.kind],
      platform: "Azure",
      image: imageFor(credential.slug),
      durationLabel: "",
      shortDescription: primary
        ? `Study route toward ${credential.code} ${credential.title}. ${primary.summary}`
        : `Study route toward ${credential.code} ${credential.title}.`,
      description: `${credential.code} ${credential.title} is taught as an IntelliAfrica course on Microsoft Azure.${replacement} ${azureDisclaimer}`,
      overview: `${primary?.summary ?? "A structured look at this Microsoft credential."} Best suited to ${primary?.bestFor ?? "learners following this path."}${replacement} ${azureDisclaimer}`,
      learningOutcomes: [
        `Explain what the ${credential.code} credential is for.`,
        "Describe the topics listed on this path in plain language.",
        "Place this credential before or after the neighbouring steps.",
        "Say clearly that this course does not award the Microsoft credential.",
      ],
      industryApplications: topics,
      requirements: ["Comfort with a browser", "Cloud Computing Fundamentals is helpful"],
      targetAudience: primary?.roles ?? ["Azure learners"],
      modules: modulesFor(credential.title, topics),
      materials: [],
    };
  });
}

export function azureCredentialBySlug(slug: string) {
  return azureCredentials.find((item) => item.slug === slug);
}

export function azurePathsForCourse(slug: string) {
  const extra: Record<string, string[]> = {
    "azure-fundamentals": ["foundations"],
    "azure-cloud-administration": ["administration"],
    "azure-architecture": ["architecture"],
    "azure-ai-services": ["ai", "development"],
  };
  const ids = new Set(extra[slug] ?? []);
  return azurePaths.filter((path) => ids.has(path.id) || path.flow.some((item) => item.slug === slug));
}
