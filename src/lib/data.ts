export type {
  Course,
  CourseMaterial,
  CourseModule,
} from "@/lib/courses";

export const site = {
  name: "Intelliafrica Cloud & AI",
  shortName: "Intelliafrica",
  tagline: "Cloud, AI and digital skills transformation",
  description:
    "Intelliafrica Cloud & AI helps organisations design, migrate, secure, and operate AWS, Microsoft Azure, and Google Cloud environments, and trains the people who work with those platforms. Vendor names are the technology taught, not a partnership, and a course does not award a vendor certification.",
};

export const contactInfo = {
  phone: "+27 83 284 9549",
  email: "info@cxi-africa.com",
  address: "777 14th Rd, Noordwyk, Midrand, 1687",
  website: "www.intelliafricadrone.co.za",
  socials: {
    facebook: "https://www.facebook.com/cxiaXR",
    instagram: "https://www.instagram.com/cxi_africa/",
    linkedin: "https://www.linkedin.com/in/cxi-africa-00a65120b/",
  },
};

export const focusAreas = [
  {
    id: "cloud",
    icon: "fa-cloud",
    title: "Cloud platforms",
    summary: "AWS, Azure, and Google Cloud foundations",
    detail:
      "Courses start with how public cloud services are organised, then move into compute, storage, networking, and architecture on AWS, Microsoft Azure, and Google Cloud. Those names describe the technology taught. They are not a claim of official partnership.",
    topics: ["Accounts and core services", "Architecture and design review", "Day-to-day administration"],
  },
  {
    id: "ai",
    icon: "fa-lightbulb-o",
    title: "AI and data",
    summary: "Machine learning, analytics, and engineering",
    detail:
      "Study covers AI systems, machine learning, generative models, and computer vision, including how teams evaluate them. Data courses follow ingestion, databases, pipelines, and analytics on cloud platforms.",
    topics: ["Machine learning and generative AI", "Data engineering and pipelines", "Analytics and cloud databases"],
  },
  {
    id: "delivery",
    icon: "fa-cogs",
    title: "DevOps",
    summary: "Pipelines, automation, and containers",
    detail:
      "Delivery practice for teams that build and run cloud software: workflows, continuous integration, infrastructure described in code, and containers.",
    topics: ["CI/CD and release habits", "Infrastructure as code", "Automation and containers"],
  },
  {
    id: "security",
    icon: "fa-shield",
    title: "Security and cost",
    summary: "Identity, operations, and FinOps",
    detail:
      "Security courses cover identity, architecture boundaries, and routine operations. FinOps courses cover cost visibility, allocation, and optimisation. Completing a course does not award a vendor certification.",
    topics: ["Identity and access", "Secure architecture and operations", "Budgets, tagging, and cost choices"],
  },
];

export const applications = [
  {
    slug: "cloud-platforms",
    title: "Cloud Platforms",
    category: "Cloud",
    image: "/images/areas/cloud-providers.png",
    shortDescription:
      "Training on AWS, Microsoft Azure, and Google Cloud, from foundations through architecture.",
  },
  {
    slug: "ai",
    title: "Artificial Intelligence",
    category: "AI",
    image: "/images/areas/ai.jpg",
    shortDescription:
      "AI systems, machine learning, generative models, and how teams evaluate them.",
  },
  {
    slug: "data",
    title: "Data and Analytics",
    category: "Data",
    image: "/images/cloud/analytics.jpg",
    shortDescription:
      "Data engineering, pipelines, databases, and analytics on cloud platforms.",
  },
  {
    slug: "devops",
    title: "DevOps and Automation",
    category: "DevOps",
    image: "/images/areas/devops.jpg",
    shortDescription:
      "Delivery workflows, infrastructure as code, automation, and containers.",
  },
  {
    slug: "security",
    title: "Cloud Security",
    category: "Security",
    image: "/images/areas/security.jpg",
    shortDescription:
      "Identity, secure architecture, and day-to-day cloud security operations.",
  },
  {
    slug: "finops",
    title: "FinOps",
    category: "FinOps",
    image: "/images/areas/finops.jpg",
    shortDescription:
      "Cloud cost visibility, allocation, and optimisation without a certification claim.",
  },
];

export const enquirySubjects = [
  "Cloud assessment",
  "Cloud migration",
  "Managed cloud",
  "Cybersecurity",
  "AI and data",
  "FinOps",
  "Course enquiry",
  "Corporate training",
  "University or government training",
  "Talent introduction",
  "General enquiry",
] as const;

export const aboutContent = {
  eyebrow: "Cloud & AI academy",
  title: "About Intelliafrica Cloud & AI",
  intro:
    "Intelliafrica Cloud & AI trains professionals to design, build, and operate cloud and AI systems. The public catalogue is organised around cloud platforms, data, machine learning, delivery, security, and cost.",
  sections: [
    {
      title: "Who we are",
      body: "Intelliafrica provides technology training from Midrand, South Africa. This website is the course catalogue, enrolment path, and learning space for that training.",
    },
    {
      title: "What we teach",
      body: "Courses cover cloud fundamentals, Amazon Web Services, Microsoft Azure, Google Cloud, artificial intelligence, machine learning, data engineering, analytics, DevOps, cloud security, and FinOps. Vendor names describe the technology being taught. They are not a claim of official partnership or accredited certification.",
    },
    {
      title: "How learning is structured",
      body: "A suggested path is Assess, Learn, Practice, Prepare, Validate, and Advance. Each course lists outcomes, modules, and starting requirements. Cohort length and fees are confirmed when a class is scheduled.",
    },
    {
      title: "Enterprise and government training",
      body: "Organisations can enquire about group training. The contact form records the request. A private academy, custom cohort, or public-sector programme is scoped in that conversation rather than assumed on this website.",
    },
    {
      title: "Careers",
      body: "Career paths suggest a sequence of courses for roles such as cloud engineer, data engineer, and AI engineer. They are study routes, not job guarantees or professional licences.",
    },
  ],
};

export const platforms = [
  {
    id: "aws",
    name: "AWS",
    title: "Amazon Web Services",
    summary:
      "Training on AWS accounts, core services, architecture, and delivery workflows.",
    topics: ["Fundamentals", "Architecture", "Solutions design", "DevOps"],
    href: "/platforms/aws",
  },
  {
    id: "azure",
    name: "Azure",
    title: "Microsoft Azure",
    summary:
      "Training on Azure subscriptions, administration, architecture, and AI services.",
    topics: ["Fundamentals", "Administration", "Architecture", "AI services"],
    href: "/platforms/azure",
  },
  {
    id: "google-cloud",
    name: "Google Cloud",
    title: "Google Cloud",
    summary:
      "Training on Google Cloud projects, infrastructure, and data and AI placement.",
    topics: ["Fundamentals", "Infrastructure", "Data", "AI"],
    href: "/platforms/google-cloud",
  },
  {
    id: "finops",
    name: "FinOps",
    title: "FinOps",
    summary:
      "Training on the FinOps practice and the Foundation study targets for cost, engineering, data, and AI value.",
    topics: ["Practitioner", "Engineer", "FOCUS", "AI value"],
    href: "/platforms/finops",
  },
  {
    id: "alibaba-cloud",
    name: "Alibaba Cloud",
    title: "Alibaba Cloud",
    summary:
      "Training on the Alibaba Cloud Academy study targets for computing, security, operations, generative AI, cloud native, and data.",
    topics: ["Practitioner", "Associate", "Professional", "Expert"],
    href: "/platforms/alibaba-cloud",
  },
] as const;

export const topicGroups = {
  aiData: [
    { title: "Artificial Intelligence", text: "Vocabulary, limits, and responsible use of AI systems.", href: "/courses/artificial-intelligence-fundamentals" },
    { title: "Machine Learning", text: "Problem framing, data, training, and evaluation.", href: "/courses/machine-learning-fundamentals" },
    { title: "Generative AI", text: "Prompts, retrieval, and review of generated output.", href: "/courses/generative-ai" },
    { title: "Data Engineering", text: "Ingestion, models, pipelines, and quality.", href: "/courses/data-engineering" },
    { title: "Data Analytics", text: "Metrics, dashboards, and decisions grounded in data.", href: "/courses/data-analytics" },
    { title: "Computer Vision", text: "Image tasks, labels, and evaluation.", href: "/courses/computer-vision" },
    { title: "AI Engineering", text: "Interfaces, evaluation, and operating AI features.", href: "/courses/ai-engineering" },
  ],
  engineering: [
    { title: "Cloud Infrastructure", text: "Compute, storage, and virtual networks.", href: "/courses/cloud-infrastructure-fundamentals" },
    { title: "DevOps", text: "Flow of change, environments, and feedback.", href: "/courses/devops-fundamentals" },
    { title: "Automation", text: "Repeatable operations with accountable identity.", href: "/courses/cloud-automation" },
    { title: "Containers", text: "Images, registries, and orchestrated runtime.", href: "/courses/containerization" },
    { title: "Infrastructure as Code", text: "Reviewed desired state instead of one-off edits.", href: "/courses/infrastructure-as-code" },
  ],
  security: [
    { title: "Identity", text: "People, workloads, and least privilege.", href: "/courses/identity-and-access-management" },
    { title: "Security", text: "Shared responsibility and cloud controls.", href: "/courses/cloud-security-fundamentals" },
    { title: "Governance", text: "Boundaries, data flow, and residual risk.", href: "/courses/secure-cloud-architecture" },
    { title: "Operations", text: "Signals, triage, and operating rhythm.", href: "/courses/cloud-security-operations" },
  ],
};

export const pathwaySteps = [
  { title: "Assess", text: "Choose a role or a gap, then start from the matching foundations course." },
  { title: "Learn", text: "Work through outcomes, modules, and the technologies named on the course." },
  { title: "Practice", text: "Apply the workflow in exercises and, where enrolled, in lesson material." },
  { title: "Prepare", text: "Use the curriculum as preparation. Vendor exams are separate unless a cohort states otherwise." },
  { title: "Validate", text: "Check understanding against the learning outcomes. This site does not issue an accredited award by default." },
  { title: "Advance", text: "Move along a career path into architecture, engineering, security, or cost." },
];

export const featuredCourseSlugs = [
  "cloud-computing-fundamentals",
  "aws-cloud-fundamentals",
  "azure-fundamentals",
  "google-cloud-fundamentals",
  "artificial-intelligence-fundamentals",
  "devops-fundamentals",
];
