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

export type AwsGroup = {
  group: AwsStep[];
  stack?: boolean;
};

export type AwsNode = AwsStep | AwsGroup;

export function isAwsGroup(node: AwsNode): node is AwsGroup {
  return "group" in node;
}

export function awsNodes(flow: AwsNode[]) {
  return flow.flatMap((node) => (isAwsGroup(node) ? node.group : [node]));
}

export type AwsPath = {
  id: string;
  number: number;
  title: string;
  tone: string;
  bestFor: string;
  summary: string;
  roles: string[];
  topics: string[];
  flow: AwsNode[];
};

const step = (slug: string, extra?: Partial<AwsStep>): AwsStep => ({ slug, ...extra });
const side = (group: AwsStep[], stack = false): AwsGroup => ({ group, stack });

const optionalIt = "Optional for IT or cloud professionals";
const recommendAi = "Recommended to leverage AI";
const recommendSecure = "Recommended to secure AI/ML systems";
const optionalAiml = "Optional for AI/ML professionals";
const recommendAiml = "Recommended for AI/ML projects";
const dive = "Dive Deep";

const cp = () => step("aws-cloud-practitioner", { optional: true, note: optionalIt });
const ai = (note = recommendAi) => step("aws-ai-practitioner", { note });

export const awsPaths: AwsPath[] = [
  {
    id: "line-of-business",
    number: 1,
    title: "Line-of-Business Roles",
    tone: "violet",
    bestFor: "Sales, marketing, and other business roles that use AI and cloud in decisions.",
    summary: "Leverage AI and cloud technologies to inform decisions, solve business problems, and drive outcomes.",
    roles: ["Line-of-business lead", "Sales", "Marketing"],
    topics: ["AI strategy", "Business decisions", "Cloud outcomes"],
    flow: [
      step("aws-ai-business-strategist", {
        optional: true,
        note: "Optional for any technical role adding business strategy",
      }),
    ],
  },
  {
    id: "solutions-architect",
    number: 2,
    title: "Solutions Architect",
    tone: "blue",
    bestFor: "People who design, develop, and manage cloud infrastructure and assets.",
    summary: "Work with DevOps to migrate applications to the cloud. Security is a Dive Deep step beside the main sequence.",
    roles: ["Solutions architect"],
    topics: ["Cloud infrastructure", "Migration", "Security"],
    flow: [
      cp(),
      ai(),
      step("aws-solutions-architect-associate"),
      step("aws-solutions-architect-professional"),
      side([step("aws-security-specialty", { note: dive })]),
    ],
  },
  {
    id: "application-architect",
    number: 3,
    title: "Application Architect",
    tone: "blue",
    bestFor: "People designing application architecture across interface, middleware, and infrastructure.",
    summary: "Aim for enterprise-wide systems that stay scalable, reliable, and manageable.",
    roles: ["Application architect"],
    topics: ["User interface", "Middleware", "Infrastructure", "Reliability"],
    flow: [
      cp(),
      ai(),
      step("aws-solutions-architect-associate"),
      step("aws-developer-associate"),
      step("aws-devops-engineer-professional"),
      side(
        [
          step("aws-solutions-architect-professional", { note: dive }),
          step("aws-generative-ai-developer", { note: dive }),
        ],
        true,
      ),
    ],
  },
  {
    id: "cloud-data-engineer",
    number: 4,
    title: "Cloud Data Engineer",
    tone: "teal",
    bestFor: "People who automate collection and processing of structured and semi-structured data.",
    summary: "Monitor data pipeline performance. Machine learning and security sit beside the main sequence.",
    roles: ["Cloud data engineer"],
    topics: ["Data collection", "Pipelines", "Machine learning", "Security"],
    flow: [
      cp(),
      step("aws-solutions-architect-associate"),
      step("aws-data-engineer-associate"),
      side([
        step("aws-machine-learning-engineer", { note: recommendAiml }),
        step("aws-security-specialty", { note: dive }),
      ]),
    ],
  },
  {
    id: "software-development",
    number: 5,
    title: "Software Development Engineer",
    tone: "orange",
    bestFor: "People who develop, construct, and maintain software across platforms and devices.",
    summary: "Move from application development into DevOps, then generative AI as the Dive Deep step.",
    roles: ["Software development engineer"],
    topics: ["Application development", "DevOps", "Generative AI"],
    flow: [
      cp(),
      ai(),
      step("aws-developer-associate"),
      step("aws-devops-engineer-professional"),
      step("aws-generative-ai-developer", { note: dive }),
    ],
  },
  {
    id: "cloud-administrator",
    number: 6,
    title: "Cloud Administrator",
    tone: "green",
    bestFor: "People who install, upgrade, and maintain computer components and software.",
    summary: "Integrate automation processes. DevOps Engineer is the Dive Deep step.",
    roles: ["Cloud administrator"],
    topics: ["Operations", "Software maintenance", "Automation"],
    flow: [
      cp(),
      step("aws-cloudops-engineer"),
      step("aws-devops-engineer-professional", { note: dive }),
    ],
  },
  {
    id: "cloud-engineer",
    number: 7,
    title: "Cloud Engineer",
    tone: "green",
    bestFor: "People who implement and operate an organisation's networked computing infrastructure.",
    summary: "Implement security systems to maintain data safety. DevOps and networking are the Dive Deep steps.",
    roles: ["Cloud engineer"],
    topics: ["Infrastructure", "Security", "Networking"],
    flow: [
      cp(),
      step("aws-cloudops-engineer"),
      step("aws-security-specialty"),
      side([
        step("aws-devops-engineer-professional", { note: dive }),
        step("aws-advanced-networking", { note: dive }),
      ]),
    ],
  },
  {
    id: "test-engineer",
    number: 8,
    title: "Test Engineer",
    tone: "pink",
    bestFor: "People who embed testing and quality practices from design through release.",
    summary: "Carry quality through the product life cycle, from development into DevOps.",
    roles: ["Test engineer"],
    topics: ["Testing", "Quality", "Release"],
    flow: [cp(), step("aws-developer-associate"), step("aws-devops-engineer-professional")],
  },
  {
    id: "cloud-devops",
    number: 9,
    title: "Cloud DevOps Engineer",
    tone: "pink",
    bestFor: "People who design, deploy, and operate large-scale hybrid cloud environments.",
    summary: "Advocate for end-to-end automated CI/CD pipelines. CloudOps is optional, and machine learning is for AI/ML work.",
    roles: ["Cloud DevOps engineer"],
    topics: ["CI/CD", "Hybrid cloud", "Automation"],
    flow: [
      cp(),
      step("aws-developer-associate"),
      side([
        step("aws-cloudops-engineer", { optional: true, note: "Optional" }),
        step("aws-machine-learning-engineer", { note: recommendAiml }),
        step("aws-devops-engineer-professional", { note: dive }),
      ]),
    ],
  },
  {
    id: "devsecops",
    number: 10,
    title: "DevSecOps Engineer",
    tone: "pink",
    bestFor: "People accelerating cloud adoption while keeping delivery rapid and stable.",
    summary: "Use CI/CD principles, methodologies, and technologies. Security is the Dive Deep step.",
    roles: ["DevSecOps engineer"],
    topics: ["CI/CD", "Security", "Delivery"],
    flow: [
      cp(),
      step("aws-developer-associate"),
      step("aws-machine-learning-engineer", { note: recommendAiml }),
      step("aws-devops-engineer-professional"),
      step("aws-security-specialty", { note: dive }),
    ],
  },
  {
    id: "cloud-security-engineer",
    number: 11,
    title: "Cloud Security Engineer",
    tone: "red",
    bestFor: "People who design security architecture and detailed cyber security designs.",
    summary: "Develop, execute, and track security measures that protect information, including AI/ML systems.",
    roles: ["Cloud security engineer"],
    topics: ["Security architecture", "Controls", "AI/ML systems"],
    flow: [
      cp(),
      ai(recommendSecure),
      step("aws-cloudops-engineer"),
      step("aws-security-specialty"),
      side([
        step("aws-devops-engineer-professional", { note: dive }),
        step("aws-advanced-networking", { note: dive }),
      ]),
    ],
  },
  {
    id: "cloud-security-architect",
    number: 12,
    title: "Cloud Security Architect",
    tone: "red",
    bestFor: "People who design enterprise cloud solutions and apply governance.",
    summary: "Identify, communicate, and minimize business and technical risks. Solutions Architect Professional is the Dive Deep step.",
    roles: ["Cloud security architect"],
    topics: ["Governance", "Risk", "Enterprise security"],
    flow: [
      cp(),
      ai(recommendSecure),
      step("aws-solutions-architect-associate"),
      step("aws-security-specialty"),
      side([step("aws-solutions-architect-professional", { note: dive })]),
    ],
  },
  {
    id: "network-engineer",
    number: 13,
    title: "Network Engineer",
    tone: "navy",
    bestFor: "People who design and implement computer and information networks.",
    summary: "Cover local networks, wide area networks, intranets, and extranets. Security is the Dive Deep step.",
    roles: ["Network engineer"],
    topics: ["LAN", "WAN", "Intranets", "Extranets"],
    flow: [
      cp(),
      step("aws-solutions-architect-associate"),
      step("aws-advanced-networking"),
      side([step("aws-security-specialty", { note: dive })]),
    ],
  },
  {
    id: "prompt-engineer",
    number: 14,
    title: "Prompt Engineer",
    tone: "gold",
    bestFor: "People who design, test, and refine text prompts for AI language models.",
    summary: "Optimise how AI language models perform. Generative AI Developer is the Dive Deep step.",
    roles: ["Prompt engineer"],
    topics: ["Prompts", "Language models", "Generative AI"],
    flow: [
      cp(),
      step("aws-ai-practitioner"),
      step("aws-machine-learning-engineer"),
      step("aws-generative-ai-developer", { note: dive }),
    ],
  },
  {
    id: "machine-learning",
    number: 15,
    title: "Machine Learning Engineer",
    tone: "gold",
    bestFor: "People who research, build, and design AI systems that automate predictive models.",
    summary: "Design machine learning systems, models, and schemes. Generative AI Developer is the Dive Deep step.",
    roles: ["Machine learning engineer"],
    topics: ["Predictive models", "Machine learning systems", "Generative AI"],
    flow: [
      cp(),
      step("aws-ai-practitioner", { optional: true, note: optionalAiml }),
      step("aws-solutions-architect-associate"),
      step("aws-data-engineer-associate"),
      step("aws-machine-learning-engineer"),
      step("aws-generative-ai-developer", { note: dive }),
    ],
  },
  {
    id: "mlops",
    number: 16,
    title: "Machine Learning Ops Engineer",
    tone: "gold",
    bestFor: "People who build and maintain AI and ML platforms and infrastructure.",
    summary: "Design, implement, and operationally support model activity and deployment infrastructure.",
    roles: ["Machine learning ops engineer"],
    topics: ["ML platforms", "Model deployment", "Operations"],
    flow: [
      cp(),
      step("aws-ai-practitioner", { optional: true, note: optionalAiml }),
      step("aws-solutions-architect-associate"),
      step("aws-machine-learning-engineer"),
      side([
        step("aws-data-engineer-associate"),
        step("aws-devops-engineer-professional"),
      ]),
    ],
  },
  {
    id: "data-scientist",
    number: 17,
    title: "Data Scientist",
    tone: "gold",
    bestFor: "People who develop and implement AI/ML models to solve business problems.",
    summary: "Train and fine-tune models, then evaluate their performance. Generative AI Developer is the Dive Deep step.",
    roles: ["Data scientist"],
    topics: ["AI/ML models", "Fine-tuning", "Evaluation"],
    flow: [
      cp(),
      step("aws-ai-practitioner", { optional: true, note: optionalAiml }),
      step("aws-solutions-architect-associate"),
      step("aws-machine-learning-engineer"),
      step("aws-generative-ai-developer", { note: dive }),
    ],
  },
];

export const awsChooser = [
  { question: "In a business role?", answer: "AI Business Strategist", pathId: "line-of-business" },
  { question: "Designing infrastructure?", answer: "Solutions Architect", pathId: "solutions-architect" },
  { question: "Designing applications?", answer: "Application Architect", pathId: "application-architect" },
  { question: "Data pipelines?", answer: "Cloud Data Engineer", pathId: "cloud-data-engineer" },
  { question: "Building software?", answer: "Software Development Engineer", pathId: "software-development" },
  { question: "Running systems?", answer: "Cloud Administrator", pathId: "cloud-administrator" },
  { question: "Operating infrastructure?", answer: "Cloud Engineer", pathId: "cloud-engineer" },
  { question: "Testing software?", answer: "Test Engineer", pathId: "test-engineer" },
  { question: "CI/CD pipelines?", answer: "Cloud DevOps Engineer", pathId: "cloud-devops" },
  { question: "Security in delivery?", answer: "DevSecOps Engineer", pathId: "devsecops" },
  { question: "Security engineering?", answer: "Cloud Security Engineer", pathId: "cloud-security-engineer" },
  { question: "Security architecture?", answer: "Cloud Security Architect", pathId: "cloud-security-architect" },
  { question: "Networks?", answer: "Network Engineer", pathId: "network-engineer" },
  { question: "Prompts and models?", answer: "Prompt Engineer", pathId: "prompt-engineer" },
  { question: "Machine learning?", answer: "Machine Learning Engineer", pathId: "machine-learning" },
  { question: "ML platforms?", answer: "Machine Learning Ops Engineer", pathId: "mlops" },
  { question: "Data science?", answer: "Data Scientist", pathId: "data-scientist" },
];

export const awsUpdates = [
  "These role paths are recommended. They are not a required sequence.",
  "Cloud Practitioner is optional for candidates with an IT or STEM background.",
  "AI Practitioner is recommended for people who want to use AI at work.",
  "AI Business Strategist is optional for any role that wants AI strategy next to technical skills.",
  "CloudOps Engineer Associate is the current name. It was formerly SysOps Administrator.",
  "Developer Associate (DVA-C03) registration opens on 27 October 2026. General availability is 1 December 2026.",
  "Machine Learning Engineer Associate (MLA-C02) beta opened on 29 September 2026. General availability is 14 January 2027.",
  "Advanced Networking Specialty retires on 31 December 2026. The chart still shows it, and no replacement is listed.",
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
    const paths = awsPaths.filter((path) => awsNodes(path.flow).some((item) => item.slug === credential.slug));
    const primary = paths.find((path) => awsNodes(path.flow).at(-1)?.slug === credential.slug) ?? paths[0];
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
    "aws-cloud-fundamentals": ["line-of-business", "software-development"],
    "aws-cloud-architecture": ["solutions-architect"],
    "aws-solutions-architecture": ["solutions-architect"],
    "aws-devops": ["cloud-devops", "software-development"],
  };
  const ids = new Set(extra[slug] ?? []);
  return awsPaths.filter((path) => ids.has(path.id) || awsNodes(path.flow).some((item) => item.slug === slug));
}
