import type { Course, CourseModule } from "@/lib/courses";

export type EmblemKind = "certificate" | "foundational" | "associate" | "professional";

export type GcpCredential = {
  slug: string;
  title: string;
  kind: EmblemKind;
  note?: string;
};

export const gcpCredentials: GcpCredential[] = [
  { slug: "gcp-cloud-computing-foundations", title: "Google Cloud Computing Foundations Certificate", kind: "certificate" },
  { slug: "gcp-cloud-digital-leader", title: "Cloud Digital Leader", kind: "foundational" },
  { slug: "gcp-associate-cloud-engineer", title: "Associate Cloud Engineer", kind: "associate" },
  { slug: "gcp-professional-cloud-architect", title: "Professional Cloud Architect", kind: "professional" },
  { slug: "gcp-professional-cloud-devops-engineer", title: "Professional Cloud DevOps Engineer", kind: "professional" },
  { slug: "gcp-professional-cloud-developer", title: "Professional Cloud Developer", kind: "professional" },
  { slug: "gcp-data-analytics-certificate", title: "Google Cloud Data Analytics Certificate", kind: "certificate" },
  { slug: "gcp-associate-data-practitioner", title: "Associate Data Practitioner", kind: "associate" },
  { slug: "gcp-professional-data-engineer", title: "Professional Data Engineer", kind: "professional" },
  { slug: "gcp-professional-cloud-database-engineer", title: "Professional Cloud Database Engineer", kind: "professional" },
  { slug: "gcp-professional-machine-learning-engineer", title: "Professional Machine Learning Engineer", kind: "professional" },
  { slug: "gcp-cybersecurity-certificate", title: "Google Cloud Cybersecurity Certificate", kind: "certificate" },
  { slug: "gcp-professional-cloud-security-engineer", title: "Professional Cloud Security Engineer", kind: "professional" },
  { slug: "gcp-professional-security-operations-engineer", title: "Professional Security Operations Engineer", kind: "professional" },
  { slug: "gcp-professional-cloud-network-engineer", title: "Professional Cloud Network Engineer", kind: "professional" },
  { slug: "gcp-associate-workspace-administrator", title: "Associate Google Workspace Administrator", kind: "associate" },
  { slug: "gcp-professional-workspace-administrator", title: "Professional Google Workspace Administrator", kind: "professional", note: "If available" },
];

export type PathStep = {
  slug: string;
  optional?: boolean;
  helpful?: boolean;
  dashed?: boolean;
};

export type GcpPath = {
  id: string;
  number: number;
  title: string;
  tone: string;
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  /** Steps in order. `split` renders the previous step branching into these. `choice` renders alternatives before the next step. */
  flow: Array<PathStep | { split: PathStep[] } | { choice: PathStep[] }>;
};

const c = (slug: string, extra?: Partial<PathStep>): PathStep => ({ slug, ...extra });

export const gcpPaths: GcpPath[] = [
  {
    id: "foundations",
    number: 1,
    title: "Cloud Foundations and Business",
    tone: "blue",
    bestFor: "Beginners, business leaders, project and product managers, consultants, and anyone new to cloud.",
    summary: "Cloud concepts, Google Cloud products and services, and how cloud is discussed in a business transformation.",
    roles: ["Business leader", "Product manager", "Project manager", "Consultant", "Analyst"],
    topics: ["Cloud overview", "Global infrastructure", "Sustainability", "Business value"],
    flow: [c("gcp-cloud-computing-foundations"), c("gcp-cloud-digital-leader")],
  },
  {
    id: "engineering",
    number: 2,
    title: "Cloud Engineering and Operations",
    tone: "green",
    bestFor: "Cloud engineers, infrastructure engineers, and operations professionals.",
    summary: "How teams build, deploy, operate, and manage infrastructure on Google Cloud.",
    roles: ["Cloud engineer", "Infrastructure engineer", "SRE", "Platform engineer", "IT operations manager"],
    topics: ["Compute Engine", "GKE", "Cloud Run", "Cloud Storage", "Cloud Monitoring"],
    flow: [
      c("gcp-cloud-computing-foundations"),
      c("gcp-associate-cloud-engineer"),
      { split: [c("gcp-professional-cloud-architect"), c("gcp-professional-cloud-devops-engineer")] },
    ],
  },
  {
    id: "architecture",
    number: 3,
    title: "Cloud Architecture",
    tone: "red",
    bestFor: "Solution architects and technical design professionals.",
    summary: "Secure, scalable, highly available, and cost-aware cloud designs aligned to business requirements.",
    roles: ["Cloud architect", "Enterprise architect", "Solutions architect", "Technical consultant"],
    topics: ["Architecture design", "High availability", "Security by design", "Cost optimization"],
    flow: [
      c("gcp-cloud-digital-leader", { optional: true }),
      c("gcp-associate-cloud-engineer"),
      c("gcp-professional-cloud-architect"),
    ],
  },
  {
    id: "development",
    number: 4,
    title: "Application Development",
    tone: "orange",
    bestFor: "Software developers and application builders.",
    summary: "Scalable, highly available cloud-native applications using managed developer services.",
    roles: ["Cloud developer", "Application engineer", "Software engineer"],
    topics: ["Cloud Run", "App Engine", "Firebase", "APIs and services", "Cloud Build"],
    flow: [c("gcp-associate-cloud-engineer", { helpful: true }), c("gcp-professional-cloud-developer")],
  },
  {
    id: "devops",
    number: 5,
    title: "DevOps, SRE, and Platform Engineering",
    tone: "violet",
    bestFor: "DevOps engineers, SREs, and platform engineers.",
    summary: "Delivery pipelines, service reliability, monitoring, incident management, and automation.",
    roles: ["DevOps engineer", "SRE", "Platform engineer", "Release manager"],
    topics: ["Cloud Build", "Artifact Registry", "GKE", "Cloud Monitoring", "Terraform and infrastructure as code"],
    flow: [c("gcp-associate-cloud-engineer"), c("gcp-professional-cloud-devops-engineer")],
  },
  {
    id: "data",
    number: 6,
    title: "Data and Analytics",
    tone: "teal",
    bestFor: "Data analysts, data engineers, and analytics professionals.",
    summary: "Collecting, transforming, publishing, securing, and monitoring data for analytics.",
    roles: ["Data analyst", "Data practitioner", "Data engineer", "Analytics engineer", "BI specialist"],
    topics: ["BigQuery", "Dataflow", "Pub/Sub", "Dataplex", "Looker", "Vertex AI for analytics"],
    flow: [
      c("gcp-data-analytics-certificate"),
      c("gcp-associate-data-practitioner"),
      c("gcp-professional-data-engineer"),
    ],
  },
  {
    id: "databases",
    number: 7,
    title: "Databases",
    tone: "pink",
    bestFor: "Database engineers and data platform professionals.",
    summary: "Design, migration, monitoring, and operation of cloud database services.",
    roles: ["Database engineer", "DBA", "Cloud database specialist", "Data platform engineer"],
    topics: ["Cloud SQL", "Spanner", "Firestore", "AlloyDB", "Bigtable"],
    flow: [
      { choice: [c("gcp-associate-cloud-engineer"), c("gcp-associate-data-practitioner")] },
      c("gcp-professional-cloud-database-engineer"),
    ],
  },
  {
    id: "ai",
    number: 8,
    title: "AI, Machine Learning, and Generative AI",
    tone: "blue",
    bestFor: "Machine learning engineers, data scientists, and people building AI features.",
    summary: "Designing, building, operating, and reviewing machine learning and generative AI workloads, including responsible use.",
    roles: ["ML engineer", "AI engineer", "Data scientist", "Generative AI solutions engineer"],
    topics: ["Vertex AI", "Gemini", "AI Studio", "BigQuery ML", "Generative AI", "MLOps"],
    flow: [
      c("gcp-cloud-digital-leader", { optional: true }),
      { choice: [c("gcp-associate-data-practitioner"), c("gcp-associate-cloud-engineer")] },
      c("gcp-professional-machine-learning-engineer"),
    ],
  },
  {
    id: "security",
    number: 9,
    title: "Cybersecurity",
    tone: "orange",
    bestFor: "Security engineers, architects, and risk professionals.",
    summary: "Identity, data protection, network defenses, logging, threat detection, and incident response.",
    roles: ["Cloud security engineer", "SOC or SecOps engineer", "Security architect", "Security analyst"],
    topics: ["IAM", "Security Command Center", "Cloud Armor", "VPC Service Controls", "Chronicle", "Cloud Logging"],
    flow: [
      c("gcp-cybersecurity-certificate"),
      c("gcp-associate-cloud-engineer"),
      { split: [c("gcp-professional-cloud-security-engineer"), c("gcp-professional-security-operations-engineer")] },
    ],
  },
  {
    id: "networking",
    number: 10,
    title: "Networking",
    tone: "blue",
    bestFor: "Network and infrastructure professionals.",
    summary: "VPC design, hybrid and multi-cloud connectivity, application and container networking, and network security.",
    roles: ["Cloud network engineer", "Network architect", "Infrastructure engineer"],
    topics: ["VPC", "Cloud Load Balancing", "Cloud CDN", "Cloud Interconnect", "Network security"],
    flow: [c("gcp-associate-cloud-engineer"), c("gcp-professional-cloud-network-engineer")],
  },
  {
    id: "workspace",
    number: 11,
    title: "Google Workspace",
    tone: "green",
    bestFor: "Collaboration and productivity administrators.",
    summary: "Configuring, managing, and securing Workspace services, users, access, and collaboration tools.",
    roles: ["Workspace administrator", "IT administrator", "Collaboration specialist"],
    topics: ["Gmail", "Drive", "Meet", "Chat", "Calendar", "Admin console"],
    flow: [
      c("gcp-associate-workspace-administrator"),
      c("gcp-professional-workspace-administrator", { dashed: true }),
    ],
  },
];

export const gcpChooser = [
  { question: "New to cloud?", answer: "Foundations or Cloud Digital Leader", pathId: "foundations" },
  { question: "Hands-on cloud admin?", answer: "Associate Cloud Engineer", pathId: "engineering" },
  { question: "Interested in data?", answer: "Associate Data Practitioner, then Data Engineer", pathId: "data" },
  { question: "Like software development?", answer: "Cloud Developer", pathId: "development" },
  { question: "Want to design solutions?", answer: "Cloud Architect", pathId: "architecture" },
  { question: "Focus on DevOps or SRE?", answer: "Cloud DevOps Engineer", pathId: "devops" },
  { question: "Passionate about security?", answer: "Cloud Security Engineer or Security Operations Engineer", pathId: "security" },
  { question: "Interested in networking?", answer: "Cloud Network Engineer", pathId: "networking" },
  { question: "Excited about AI or ML?", answer: "Machine Learning Engineer", pathId: "ai" },
  { question: "Work with databases?", answer: "Cloud Database Engineer", pathId: "databases" },
  { question: "Administer Workspace?", answer: "Workspace Administrator", pathId: "workspace" },
];

export const gcpDisclaimer =
  "These names are Google credentials a learner can study toward. IntelliAfrica does not award them, and completing a course is not a Google certification, skill badge, or career certificate.";

const levelFor: Record<EmblemKind, string> = {
  certificate: "Foundations",
  foundational: "Foundations",
  associate: "Intermediate",
  professional: "Advanced",
};

function modulesFor(title: string, topics: string[]): CourseModule[] {
  return [
    { title: "Module 1 — What this credential is for", lessons: ["Who the role is", "What the exam or certificate is said to cover", "What this IntelliAfrica course does not award"] },
    { title: "Module 2 — The topics on this path", lessons: topics.slice(0, 4).concat(topics.length ? [] : ["Core ideas for this role"]) },
    { title: `Module 3 — Practising ${title}`, lessons: ["A worked scenario", "Trade-offs", "How to explain the design"] },
    { title: "Module 4 — Next step on the path", lessons: ["What to study next", "Hands-on practice", "Exam preparation is separate from an award"] },
  ];
}

const courseImageOverrides: Record<string, string> = {
  "gcp-cybersecurity-certificate": "/images/cloud/courses/gcp-cybersecurity-shield.png",
  "gcp-professional-cloud-architect": "/images/cloud/courses/gcp-cloud-architect-studio.jpg",
  "gcp-professional-cloud-developer": "/images/cloud/courses/gcp-cloud-developer-room.png",
  "gcp-professional-machine-learning-engineer": "/images/cloud/courses/gcp-ml-engineer-robot.jpg",
  "gcp-professional-security-operations-engineer": "/images/cloud/courses/gcp-security-ops-locks.png",
  "gcp-professional-cloud-network-engineer": "/images/cloud/courses/gcp-network-engineer-desk.jpg",
};

function imageFor(slug: string) {
  return courseImageOverrides[slug] ?? `/images/cloud/courses/${slug}.jpg`;
}

export function googleCredentialCourses(): Course[] {
  return gcpCredentials.map((credential, index) => {
    const paths = gcpPaths.filter((path) => pathMentions(path, credential.slug));
    const primary = paths.find((path) => pathEndsWith(path, credential.slug)) ?? paths[0];
    const topics = primary?.topics ?? [];
    const audience = primary?.roles ?? ["Google Cloud learners"];
    return {
      slug: credential.slug,
      title: credential.title,
      category: "Google Cloud",
      level: levelFor[credential.kind],
      platform: "Google Cloud",
      image: imageFor(credential.slug),
      durationLabel: "",
      shortDescription: primary
        ? `Study route toward ${credential.title}. ${primary.summary}`
        : `Study route toward ${credential.title}.`,
      description: `${credential.title} is taught as an IntelliAfrica course on the Google Cloud technology named in that credential. ${gcpDisclaimer}`,
      overview: `${primary?.summary ?? "A structured look at this Google Cloud credential."} Best suited to ${primary?.bestFor ?? "learners following this path."} ${gcpDisclaimer}`,
      learningOutcomes: [
        `Explain what the ${credential.title} credential is for.`,
        "Describe the topics listed on this path in plain language.",
        "Place this credential before or after the neighbouring steps.",
        "Say clearly that this course does not award the Google credential.",
      ],
      industryApplications: topics,
      requirements: ["Comfort with a browser", "Cloud Computing Fundamentals is helpful"],
      targetAudience: audience,
      modules: modulesFor(credential.title, topics),
      materials: [],
    };
  });
}

export function credentialBySlug(slug: string) {
  return gcpCredentials.find((item) => item.slug === slug);
}

export function pathsForCourse(slug: string) {
  const extra: Record<string, string[]> = {
    "google-cloud-fundamentals": ["foundations"],
    "google-cloud-infrastructure": ["engineering", "architecture"],
    "google-cloud-data-and-ai": ["data", "ai"],
  };
  const ids = new Set(extra[slug] ?? []);
  return gcpPaths.filter((path) => ids.has(path.id) || pathMentions(path, slug));
}

function stepsOf(flow: GcpPath["flow"]): PathStep[] {
  return flow.flatMap((item) => {
    if ("split" in item) return item.split;
    if ("choice" in item) return item.choice;
    return [item];
  });
}

function pathMentions(path: GcpPath, slug: string) {
  return stepsOf(path.flow).some((step) => step.slug === slug);
}

function pathEndsWith(path: GcpPath, slug: string) {
  const steps = stepsOf(path.flow);
  return steps[steps.length - 1]?.slug === slug || path.flow.some((item) => "split" in item && item.split.some((step) => step.slug === slug));
}
