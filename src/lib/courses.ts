import { resolveCourseSlug } from "./course-slug-aliases";
import { courseImages } from "./course-images";
import { aliCredentialCourses } from "./alibaba-paths";
import { awsCredentialCourses } from "./aws-paths";
import { azureCredentialCourses } from "./azure-paths";
import { finopsCredentialCourses } from "./finops-paths";
import { googleCredentialCourses } from "./google-paths";

export type CourseModule = {
  title: string;
  lessons: string[];
};

export type CourseMaterial = {
  title: string;
  href?: string;
};

export type Course = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  overview: string;
  image: string;
  previewVideoUrl?: string | null;
  category: string;
  level: string;
  platform: string;
  /** Empty until an administrator enters a confirmed cohort length. */
  durationLabel: string;
  learningOutcomes: string[];
  industryApplications: string[];
  requirements: string[];
  targetAudience: string[];
  modules: CourseModule[];
  materials: CourseMaterial[];
};

export { courseSlugAliases, resolveCourseSlug } from "./course-slug-aliases";

const SCOPE_NOTE =
  " Cohort length and fees are confirmed when a class is scheduled. Completing this course does not by itself award a vendor certification or an accredited qualification.";

type Spec = {
  slug: string;
  title: string;
  category: string;
  level: string;
  platform: string;
  image: string;
  short: string;
  description: string;
  overview: string;
  outcomes: string[];
  technologies: string[];
  requirements: string[];
  audience: string[];
  modules: CourseModule[];
};

function course(spec: Spec): Course {
  return {
    slug: spec.slug,
    title: spec.title,
    category: spec.category,
    level: spec.level,
    platform: spec.platform,
    image: courseImages[spec.slug] ?? spec.image,
    durationLabel: "",
    shortDescription: spec.short,
    description: spec.description,
    overview: `${spec.overview}${SCOPE_NOTE}`,
    learningOutcomes: spec.outcomes,
    industryApplications: spec.technologies,
    requirements: spec.requirements,
    targetAudience: spec.audience,
    modules: spec.modules,
    materials: [],
  };
}

const baseRequirements = [
  "Comfort using a computer and a web browser",
  "Interest in cloud computing or applied technology",
];

export const courses: Course[] = [
  course({
    slug: "cloud-computing-fundamentals",
    title: "Cloud Computing Fundamentals",
    category: "Cloud Fundamentals",
    level: "Foundations",
    platform: "Multi-cloud",
    image: "/images/cloud/data-centre.jpg",
    short: "How public cloud services are organised, consumed, and compared across major platforms.",
    description:
      "A foundations course on cloud computing models, shared responsibility, and the core services used to run applications and data.",
    overview:
      "Learners map the difference between on-premises systems and public cloud, then practise reading a simple architecture in terms of compute, storage, networking, and identity. The course stays vendor-neutral so later AWS, Azure, and Google Cloud study has a common base.",
    outcomes: [
      "Explain IaaS, PaaS, and SaaS with concrete service examples.",
      "Describe regions, availability, and the shared responsibility model.",
      "Identify compute, storage, network, and identity building blocks.",
      "Compare when a workload should stay on-premises or move to cloud.",
    ],
    technologies: ["Cloud computing", "IaaS", "PaaS", "SaaS", "Shared responsibility"],
    requirements: baseRequirements,
    audience: ["Career changers", "IT support staff", "Managers sponsoring cloud training"],
    modules: [
      { title: "Module 1 — What cloud computing is", lessons: ["Service models", "Deployment models", "Why organisations adopt cloud"] },
      { title: "Module 2 — Core building blocks", lessons: ["Compute and storage", "Networking basics", "Identity as the control plane"] },
      { title: "Module 3 — Operating in the cloud", lessons: ["Regions and resilience", "Shared responsibility", "Cost awareness at a basic level"] },
      { title: "Module 4 — Reading a simple architecture", lessons: ["A three-tier example", "Common failure points", "Choosing a first platform to study"] },
    ],
  }),
  course({
    slug: "cloud-architecture-fundamentals",
    title: "Cloud Architecture Fundamentals",
    category: "Cloud Fundamentals",
    level: "Foundations",
    platform: "Multi-cloud",
    image: "/images/cloud/distributed-cloud.jpg",
    short: "Design habits for reliable, secure, and understandable cloud architectures.",
    description:
      "Introduces architectural thinking for cloud systems: boundaries, failure, security, and how to explain a design to both engineers and sponsors.",
    overview:
      "The course treats architecture as a set of decisions rather than a diagram style. Learners practise placing workloads, data, and identity, and they learn how to record trade-offs without claiming a vendor architect credential.",
    outcomes: [
      "Describe the parts of a cloud architecture and how they depend on each other.",
      "Apply basic reliability and security questions to a design.",
      "Separate application, data, and platform concerns.",
      "Explain a design trade-off in plain language.",
    ],
    technologies: ["Cloud architecture", "Reliability", "Security boundaries", "Multi-cloud"],
    requirements: [...baseRequirements, "Cloud Computing Fundamentals, or equivalent workplace exposure"],
    audience: ["Junior engineers", "Solutions analysts", "Technical team leads"],
    modules: [
      { title: "Module 1 — Architecture as decisions", lessons: ["Requirements before tools", "Stakeholders and constraints", "Documenting a decision"] },
      { title: "Module 2 — Structure", lessons: ["Tiers and boundaries", "Synchronous and asynchronous flow", "Where data should live"] },
      { title: "Module 3 — Quality attributes", lessons: ["Availability questions", "Security questions", "Operability questions"] },
      { title: "Module 4 — Review practice", lessons: ["Walking a diagram", "Finding single points of failure", "Preparing for a platform-specific course"] },
    ],
  }),
  course({
    slug: "cloud-infrastructure-fundamentals",
    title: "Cloud Infrastructure Fundamentals",
    category: "Cloud Fundamentals",
    level: "Foundations",
    platform: "Multi-cloud",
    image: "/images/cloud/server-room.jpg",
    short: "Compute, storage, and networking concepts used to run workloads in a cloud data centre.",
    description:
      "Builds practical vocabulary for virtual machines, managed storage, virtual networks, and how infrastructure is requested through a cloud control plane.",
    overview:
      "Learners connect physical data-centre ideas to virtual infrastructure. The course covers how capacity is requested, isolated, and observed, and it prepares students for platform administration courses.",
    outcomes: [
      "Distinguish virtual machines, containers, and managed compute at a conceptual level.",
      "Describe block, object, and file storage roles.",
      "Explain virtual networks, subnets, and basic connectivity.",
      "Relate infrastructure choices to operational responsibility.",
    ],
    technologies: ["Compute", "Storage", "Virtual networks", "Data centres"],
    requirements: baseRequirements,
    audience: ["Infrastructure technicians", "System administrators", "Cloud engineering learners"],
    modules: [
      { title: "Module 1 — From racks to control planes", lessons: ["What a cloud region contains", "Accounts and projects", "Requesting capacity"] },
      { title: "Module 2 — Compute", lessons: ["Virtual machines", "Scaling concepts", "When not to manage a server"] },
      { title: "Module 3 — Storage and networks", lessons: ["Storage types", "Subnets and routing", "Name resolution and access"] },
      { title: "Module 4 — Day-2 thinking", lessons: ["Monitoring signals", "Backup concepts", "Hand-off to a platform course"] },
    ],
  }),
  course({
    slug: "aws-cloud-fundamentals",
    title: "AWS Cloud Fundamentals",
    category: "AWS",
    level: "Foundations",
    platform: "AWS",
    image: "/images/cloud/cloud-console.jpg",
    short: "A first structured look at Amazon Web Services accounts, core services, and the console.",
    description:
      "Introduces the AWS global infrastructure model and the core services learners meet first: compute, storage, networking, and identity.",
    overview:
      "The course is training about AWS, not an official AWS programme. Learners practise navigating an account structure and naming the services that appear in a typical first architecture. Exam vouchers and official certification are outside the scope of this catalogue entry.",
    outcomes: [
      "Describe AWS accounts, regions, and availability zones.",
      "Identify the role of IAM, EC2, S3, and VPC at a foundational level.",
      "Explain how billing awareness starts at account level.",
      "Outline a simple web application placed on AWS.",
    ],
    technologies: ["AWS", "IAM", "EC2", "S3", "VPC"],
    requirements: [...baseRequirements, "Cloud Computing Fundamentals is helpful"],
    audience: ["New AWS learners", "IT professionals adding a first cloud platform"],
    modules: [
      { title: "Module 1 — AWS landscape", lessons: ["Global infrastructure", "Accounts and organisations", "Console and documentation habits"] },
      { title: "Module 2 — Identity and access", lessons: ["IAM users, groups, and roles", "Least privilege idea", "What not to hard-code"] },
      { title: "Module 3 — Core services", lessons: ["EC2 concepts", "S3 concepts", "VPC concepts"] },
      { title: "Module 4 — A first architecture", lessons: ["Public and private placement", "Basic cost questions", "Where to study next"] },
    ],
  }),
  course({
    slug: "aws-cloud-architecture",
    title: "AWS Cloud Architecture",
    category: "AWS",
    level: "Intermediate",
    platform: "AWS",
    image: "/images/cloud/distributed-cloud.jpg",
    short: "Architectural patterns for applications running on Amazon Web Services.",
    description:
      "Covers how to assemble AWS services into designs that consider availability, data, integration, and operational ownership.",
    overview:
      "Learners review common AWS architecture patterns and practise explaining why a service is included. The course does not confer AWS Solutions Architect certification.",
    outcomes: [
      "Compare common AWS architecture patterns for web and data workloads.",
      "Place identity, network, compute, and data in a coherent design.",
      "Identify availability and scaling questions in an AWS design.",
      "Record trade-offs for a design review.",
    ],
    technologies: ["AWS", "Architecture", "Availability", "Integration"],
    requirements: ["AWS Cloud Fundamentals or workplace AWS exposure", "Cloud Architecture Fundamentals is helpful"],
    audience: ["Cloud engineers", "Application developers moving onto AWS"],
    modules: [
      { title: "Module 1 — Design inputs", lessons: ["Workload types", "Constraints and compliance questions", "Service selection habits"] },
      { title: "Module 2 — Application patterns", lessons: ["Web tier patterns", "Decoupling with queues and events", "Static and dynamic content"] },
      { title: "Module 3 — Data and resilience", lessons: ["Choosing a data service conceptually", "Multi-AZ thinking", "Backup and recovery questions"] },
      { title: "Module 4 — Review", lessons: ["Walking an AWS diagram", "Cost and security notes", "Hand-off to deeper study"] },
    ],
  }),
  course({
    slug: "aws-solutions-architecture",
    title: "AWS Solutions Architecture",
    category: "AWS",
    level: "Advanced",
    platform: "AWS",
    image: "/images/cloud/server-room.jpg",
    short: "Deeper design practice for multi-service AWS solutions and design reviews.",
    description:
      "For learners who already know core AWS services and want structured practice assembling solutions and defending design choices.",
    overview:
      "This is advanced training in solutions thinking on AWS. It is not an official AWS certification course and does not include a claim of exam readiness unless an administrator later adds that scope.",
    outcomes: [
      "Assemble a multi-service AWS solution from a written scenario.",
      "Justify compute, data, network, and identity choices.",
      "Identify operational and cost risks in a proposed design.",
      "Present a design review without overstating guarantees.",
    ],
    technologies: ["AWS", "Solutions architecture", "Design review", "Trade-offs"],
    requirements: ["AWS Cloud Architecture or equivalent project experience"],
    audience: ["Practising cloud engineers", "Aspiring solutions architects"],
    modules: [
      { title: "Module 1 — Scenario intake", lessons: ["Reading a business scenario", "Non-functional requirements", "Unknowns to flag"] },
      { title: "Module 2 — Solution shaping", lessons: ["Reference-style patterns", "Integration choices", "Data gravity"] },
      { title: "Module 3 — Hardening the design", lessons: ["Failure modes", "Identity paths", "Observability hooks"] },
      { title: "Module 4 — Review board practice", lessons: ["Presenting the design", "Answering trade-off questions", "Writing the decision record"] },
    ],
  }),
  course({
    slug: "aws-devops",
    title: "AWS DevOps",
    category: "AWS",
    level: "Intermediate",
    platform: "AWS",
    image: "/images/cloud/software-engineering.jpg",
    short: "Delivery workflows on AWS: build, release, infrastructure automation, and feedback.",
    description:
      "Introduces DevOps practices as they are commonly implemented with AWS services for build, deployment, and operational feedback.",
    overview:
      "Learners connect source control, pipelines, and infrastructure change to an AWS account. The course emphasises safe delivery habits. It is not an official AWS DevOps certification.",
    outcomes: [
      "Describe a delivery path from commit to an AWS environment.",
      "Explain the role of pipelines, artefacts, and environment promotion.",
      "Relate infrastructure automation to repeatable AWS changes.",
      "Identify feedback signals after a release.",
    ],
    technologies: ["AWS", "DevOps", "CI/CD", "Infrastructure as code"],
    requirements: ["AWS Cloud Fundamentals", "Basic familiarity with Git is helpful"],
    audience: ["Developers", "Cloud engineers", "Release and platform staff"],
    modules: [
      { title: "Module 1 — DevOps on AWS", lessons: ["What changes between laptop and cloud", "Environments", "Shared responsibility in delivery"] },
      { title: "Module 2 — Pipelines", lessons: ["Build and test", "Artefacts", "Promotion between environments"] },
      { title: "Module 3 — Infrastructure change", lessons: ["Why click-ops drifts", "Templates and stacks conceptually", "Reviewing a change"] },
      { title: "Module 4 — Operate the release", lessons: ["Logs and metrics", "Rollback thinking", "Hand-off to deeper automation study"] },
    ],
  }),
  course({
    slug: "azure-fundamentals",
    title: "Azure Fundamentals",
    category: "Microsoft Azure",
    level: "Foundations",
    platform: "Azure",
    image: "/images/cloud/cloud-console.jpg",
    short: "Microsoft Azure subscriptions, core services, and how the portal is organised.",
    description:
      "A first course on Azure for learners who need the platform vocabulary before administration or architecture study.",
    overview:
      "Training covers Azure subscriptions, resource groups, and foundational services. It does not claim to be an official Microsoft course or to award an Azure certification.",
    outcomes: [
      "Describe subscriptions, resource groups, and regions in Azure.",
      "Identify compute, storage, networking, and identity basics.",
      "Explain how role-based access is organised at a high level.",
      "Sketch a simple workload placed in Azure.",
    ],
    technologies: ["Azure", "Subscriptions", "Resource groups", "Entra ID"],
    requirements: [...baseRequirements, "Cloud Computing Fundamentals is helpful"],
    audience: ["New Azure learners", "Microsoft-estate IT staff"],
    modules: [
      { title: "Module 1 — Azure map", lessons: ["Subscriptions and management groups", "Regions", "Portal habits"] },
      { title: "Module 2 — Identity", lessons: ["Entra ID concepts", "RBAC idea", "Separating people and workloads"] },
      { title: "Module 3 — Core services", lessons: ["Virtual machines", "Storage accounts", "Virtual networks"] },
      { title: "Module 4 — First workload", lessons: ["Resource group design", "Basic cost questions", "Next courses"] },
    ],
  }),
  course({
    slug: "azure-cloud-administration",
    title: "Azure Cloud Administration",
    category: "Microsoft Azure",
    level: "Intermediate",
    platform: "Azure",
    image: "/images/cloud/server-room.jpg",
    short: "Day-to-day administration of Azure resources, access, and operational hygiene.",
    description:
      "Focuses on how administrators organise subscriptions, access, monitoring, and routine change in Azure.",
    overview:
      "Learners practise the administrator’s questions: who can change what, how resources are grouped, and which signals show that a service is unhealthy. This is not an official Microsoft administrator certification.",
    outcomes: [
      "Organise Azure resources for administration.",
      "Apply least-privilege thinking to role assignments.",
      "Describe monitoring and backup questions for common resources.",
      "Plan a routine change without uncontrolled portal edits.",
    ],
    technologies: ["Azure", "Administration", "RBAC", "Monitoring"],
    requirements: ["Azure Fundamentals or equivalent exposure"],
    audience: ["System administrators", "Cloud operations staff"],
    modules: [
      { title: "Module 1 — Operating model", lessons: ["Subscriptions as boundaries", "Naming and tagging", "Change windows"] },
      { title: "Module 2 — Access", lessons: ["Roles and scopes", "Privileged access habits", "Joining identity to resources"] },
      { title: "Module 3 — Health", lessons: ["Metrics and logs", "Alerts conceptually", "Backup questions"] },
      { title: "Module 4 — Controlled change", lessons: ["Portal versus automation", "Reviewing a change", "Handover notes"] },
    ],
  }),
  course({
    slug: "azure-architecture",
    title: "Azure Architecture",
    category: "Microsoft Azure",
    level: "Advanced",
    platform: "Azure",
    image: "/images/cloud/distributed-cloud.jpg",
    short: "Architecture practice for workloads designed on Microsoft Azure.",
    description:
      "Covers how to shape Azure solutions across compute, data, identity, and network boundaries.",
    overview:
      "Learners work from scenarios to Azure designs and practise design reviews. The course does not award Microsoft architecture certification.",
    outcomes: [
      "Shape an Azure solution from a scenario.",
      "Place identity, network, and data deliberately.",
      "Call out resilience and operations risks.",
      "Present trade-offs in a design review.",
    ],
    technologies: ["Azure", "Architecture", "Resilience", "Identity"],
    requirements: ["Azure Cloud Administration or equivalent experience"],
    audience: ["Cloud engineers", "Architects working in Microsoft estates"],
    modules: [
      { title: "Module 1 — Scenario to services", lessons: ["Workload patterns", "Landing zone awareness", "Constraints"] },
      { title: "Module 2 — Application and data", lessons: ["Compute choices", "Data service choices", "Integration"] },
      { title: "Module 3 — Trust boundaries", lessons: ["Network segmentation", "Identity paths", "Secrets handling concepts"] },
      { title: "Module 4 — Review", lessons: ["Diagram walkthrough", "Risk log", "Decision record"] },
    ],
  }),
  course({
    slug: "azure-ai-services",
    title: "Azure AI Services",
    category: "Microsoft Azure",
    level: "Intermediate",
    platform: "Azure",
    image: "/images/cloud/circuit.jpg",
    short: "How Azure is used to host and consume AI capabilities inside an application.",
    description:
      "Introduces the kinds of AI services available on Azure and the engineering questions around identity, data, and responsible use.",
    overview:
      "Learners look at how applications call Azure AI capabilities, what data leaves the application boundary, and how teams evaluate outputs. The course does not claim an official Microsoft AI credential.",
    outcomes: [
      "Distinguish common classes of Azure AI capability.",
      "Describe how an application authenticates to an AI service.",
      "Identify data-handling questions before sending content to a model.",
      "Explain responsible-use checks for a simple AI feature.",
    ],
    technologies: ["Azure", "AI services", "APIs", "Responsible AI"],
    requirements: ["Azure Fundamentals", "Interest in applied AI"],
    audience: ["Developers", "Cloud engineers adding AI features"],
    modules: [
      { title: "Module 1 — AI on Azure", lessons: ["Service categories", "When to call an API versus train a model", "Account and region questions"] },
      { title: "Module 2 — Application integration", lessons: ["Keys and managed identity concepts", "Request and response shape", "Failure handling"] },
      { title: "Module 3 — Data and responsibility", lessons: ["What is sent to the service", "Retention questions", "Human review"] },
      { title: "Module 4 — A small feature", lessons: ["Scoping one feature", "Evaluation habits", "What this course does not certify"] },
    ],
  }),
  course({
    slug: "google-cloud-fundamentals",
    title: "Google Cloud Fundamentals",
    category: "Google Cloud",
    level: "Foundations",
    platform: "Google Cloud",
    image: "/images/cloud/distributed-cloud.jpg",
    short: "Projects, core services, and the operating model of Google Cloud.",
    description:
      "Introduces Google Cloud projects, IAM, and the compute, storage, and network services learners meet first.",
    overview:
      "The course teaches Google Cloud as a platform. It is not an official Google Cloud training product and does not award a Google certification.",
    outcomes: [
      "Describe projects, folders, and organisation structure at a basic level.",
      "Identify compute, storage, and network building blocks.",
      "Explain IAM on Google Cloud in plain language.",
      "Outline a simple workload in a project.",
    ],
    technologies: ["Google Cloud", "Projects", "IAM", "Compute"],
    requirements: [...baseRequirements, "Cloud Computing Fundamentals is helpful"],
    audience: ["New Google Cloud learners", "Engineers comparing platforms"],
    modules: [
      { title: "Module 1 — Google Cloud map", lessons: ["Projects and billing", "Regions and zones", "Console habits"] },
      { title: "Module 2 — Identity", lessons: ["Principals and roles", "Least privilege", "Service accounts conceptually"] },
      { title: "Module 3 — Core services", lessons: ["Compute options", "Cloud storage concepts", "VPC concepts"] },
      { title: "Module 4 — First project", lessons: ["Placing a small workload", "Cost questions", "Next study"] },
    ],
  }),
  course({
    slug: "google-cloud-infrastructure",
    title: "Google Cloud Infrastructure",
    category: "Google Cloud",
    level: "Intermediate",
    platform: "Google Cloud",
    image: "/images/cloud/data-centre.jpg",
    short: "Infrastructure patterns for compute, networking, and operations on Google Cloud.",
    description:
      "Extends fundamentals into how teams design and operate infrastructure on Google Cloud.",
    overview:
      "Learners focus on infrastructure boundaries, operations, and change. Official Google certification is not included.",
    outcomes: [
      "Describe infrastructure building blocks used together on Google Cloud.",
      "Explain network and identity boundaries for a workload.",
      "Identify operational signals for infrastructure.",
      "Compare managed and self-managed compute at a design level.",
    ],
    technologies: ["Google Cloud", "Infrastructure", "Networking", "Operations"],
    requirements: ["Google Cloud Fundamentals or equivalent exposure"],
    audience: ["Cloud engineers", "Infrastructure administrators"],
    modules: [
      { title: "Module 1 — Infrastructure baseline", lessons: ["Projects as boundaries", "Shared networking concepts", "Naming"] },
      { title: "Module 2 — Compute and scale", lessons: ["Instance groups conceptually", "Serverless contrast", "Capacity questions"] },
      { title: "Module 3 — Connect and protect", lessons: ["VPC design questions", "Firewall thinking", "Private access ideas"] },
      { title: "Module 4 — Operate", lessons: ["Logging and monitoring", "Change review", "Hand-off"] },
    ],
  }),
  course({
    slug: "google-cloud-data-and-ai",
    title: "Google Cloud Data & AI",
    category: "Google Cloud",
    level: "Intermediate",
    platform: "Google Cloud",
    image: "/images/cloud/data-streams.jpg",
    short: "How data platforms and AI workloads are approached on Google Cloud.",
    description:
      "Introduces data storage, analytics, and AI placement decisions on Google Cloud without treating a specific product stack as mandatory.",
    overview:
      "Learners connect data pipelines and AI use cases to Google Cloud projects. The course does not claim an official Google data or AI credential.",
    outcomes: [
      "Describe data and AI workload types on Google Cloud.",
      "Separate storage, processing, and model-serving concerns.",
      "Identify governance questions for analytical data.",
      "Scope a small analytics or AI use case.",
    ],
    technologies: ["Google Cloud", "Data", "Analytics", "AI"],
    requirements: ["Google Cloud Fundamentals", "Interest in data or AI"],
    audience: ["Data practitioners", "Cloud engineers supporting analytics"],
    modules: [
      { title: "Module 1 — Data on Google Cloud", lessons: ["Storage versus warehouse concepts", "Batch and streaming ideas", "Project boundaries"] },
      { title: "Module 2 — Analytics path", lessons: ["Ingestion", "Transformation", "Consumption"] },
      { title: "Module 3 — AI path", lessons: ["Using a hosted model", "Data sent to a service", "Evaluation"] },
      { title: "Module 4 — A scoped use case", lessons: ["Problem statement", "Architecture sketch", "Risks and next study"] },
    ],
  }),
  course({
    slug: "artificial-intelligence-fundamentals",
    title: "Artificial Intelligence Fundamentals",
    category: "AI & Machine Learning",
    level: "Foundations",
    platform: "AI",
    image: "/images/cloud/circuit.jpg",
    short: "What AI systems do, where they fail, and how teams introduce them responsibly.",
    description:
      "A non-vendor introduction to artificial intelligence for professionals who need accurate vocabulary before a specialist course.",
    overview:
      "Learners separate rules, machine learning, and generative systems, and they practise asking what data, evaluation, and human oversight a use case needs. No professional AI qualification is awarded.",
    outcomes: [
      "Distinguish major families of AI systems.",
      "Describe data, model, and application layers in plain language.",
      "Identify failure modes such as bias, drift, and over-trust.",
      "Frame a use case that is suitable for a later technical course.",
    ],
    technologies: ["Artificial intelligence", "Machine learning", "Evaluation", "Responsible AI"],
    requirements: baseRequirements,
    audience: ["Professionals new to AI", "Analysts", "Managers commissioning AI work"],
    modules: [
      { title: "Module 1 — AI without the hype", lessons: ["What counts as an AI system", "Rules, learning, and generation", "What software still does"] },
      { title: "Module 2 — How learning systems behave", lessons: ["Training and inference", "Data dependence", "Metrics in plain language"] },
      { title: "Module 3 — Risk and responsibility", lessons: ["Bias and error", "Human oversight", "Data protection questions"] },
      { title: "Module 4 — Choosing a next course", lessons: ["Machine learning versus generative AI", "Cloud hosting questions", "Scoping a pilot"] },
    ],
  }),
  course({
    slug: "machine-learning-fundamentals",
    title: "Machine Learning Fundamentals",
    category: "AI & Machine Learning",
    level: "Foundations",
    platform: "AI",
    image: "/images/cloud/data-streams.jpg",
    short: "The machine learning workflow from problem framing to evaluation.",
    description:
      "Covers supervised learning ideas, datasets, features, training, and how to judge whether a model is useful.",
    overview:
      "Learners follow a workflow rather than a single library. The course explains training and evaluation well enough to collaborate with engineers. It does not claim a machine learning qualification.",
    outcomes: [
      "Frame a prediction problem and its data needs.",
      "Describe features, labels, training, and inference.",
      "Explain why a held-out evaluation matters.",
      "Recognise overfitting and data leakage at a conceptual level.",
    ],
    technologies: ["Machine learning", "Datasets", "Evaluation", "Features"],
    requirements: ["Artificial Intelligence Fundamentals is helpful", "Comfort with basic charts and spreadsheets"],
    audience: ["Analysts moving into ML", "Developers starting ML study", "Data practitioners"],
    modules: [
      { title: "Module 1 — Problem framing", lessons: ["Prediction versus rules", "Labels and examples", "What success means"] },
      { title: "Module 2 — Data", lessons: ["Datasets", "Features", "Leakage risks"] },
      { title: "Module 3 — Models", lessons: ["Training", "Parameters at a conceptual level", "Inference"] },
      { title: "Module 4 — Evaluation", lessons: ["Train and test splits", "Error types", "When not to deploy"] },
    ],
  }),
  course({
    slug: "generative-ai",
    title: "Generative AI",
    category: "AI & Machine Learning",
    level: "Intermediate",
    platform: "AI",
    image: "/images/cloud/software-engineering.jpg",
    short: "How generative models are used in products, including prompts, retrieval, and review.",
    description:
      "Covers large language and generative systems from a builder’s point of view: capability, limits, grounding, and human review.",
    overview:
      "Learners study how teams add generative features without treating model output as ground truth. Retrieval, evaluation, and data handling are included. No vendor generative-AI certification is claimed.",
    outcomes: [
      "Explain what a generative model does and does not know.",
      "Describe prompting, retrieval, and tool use at a design level.",
      "Identify hallucination, privacy, and evaluation risks.",
      "Scope a generative feature with a human review step.",
    ],
    technologies: ["Generative AI", "LLMs", "RAG", "Evaluation"],
    requirements: ["Artificial Intelligence Fundamentals", "Machine Learning Fundamentals is helpful"],
    audience: ["Developers", "Product and engineering teams adding AI features"],
    modules: [
      { title: "Module 1 — Generative systems", lessons: ["Tokens and context", "Why outputs vary", "Capability versus reliability"] },
      { title: "Module 2 — Using a model", lessons: ["Prompts as interface", "Retrieval for grounding", "Tools and actions conceptually"] },
      { title: "Module 3 — Risk", lessons: ["Hallucination", "Sensitive data", "Abuse and misuse"] },
      { title: "Module 4 — A reviewed feature", lessons: ["Scope", "Evaluation set", "Human oversight"] },
    ],
  }),
  course({
    slug: "ai-engineering",
    title: "AI Engineering",
    category: "AI & Machine Learning",
    level: "Advanced",
    platform: "AI",
    image: "/images/cloud/code-terminal.jpg",
    short: "Engineering practices for putting AI features into cloud applications.",
    description:
      "Focuses on interfaces, evaluation, deployment concerns, and operational ownership of AI-enabled software.",
    overview:
      "This is an engineering course about building and running AI features. It assumes earlier AI study. It does not award an AI engineer credential.",
    outcomes: [
      "Design the boundary between an application and a model.",
      "Plan evaluation before and after release.",
      "Describe logging, cost, and failure handling for AI calls.",
      "Write an operating checklist for a small AI feature.",
    ],
    technologies: ["AI engineering", "APIs", "Evaluation", "Cloud deployment"],
    requirements: ["Generative AI or Machine Learning Fundamentals", "Software delivery experience is helpful"],
    audience: ["Software engineers", "Cloud engineers shipping AI features"],
    modules: [
      { title: "Module 1 — Feature boundary", lessons: ["Application versus model", "Contracts and schemas", "Fallbacks"] },
      { title: "Module 2 — Evaluation", lessons: ["Golden sets", "Regression checks", "Human review sampling"] },
      { title: "Module 3 — Runtime", lessons: ["Latency and cost", "Secrets and identity", "Observability"] },
      { title: "Module 4 — Operate", lessons: ["Incident questions", "Change control", "Retirement of a feature"] },
    ],
  }),
  course({
    slug: "computer-vision",
    title: "Computer Vision",
    category: "AI & Machine Learning",
    level: "Intermediate",
    platform: "AI",
    image: "/images/cloud/circuit.jpg",
    short: "How vision models detect and classify visual data, and how teams evaluate them.",
    description:
      "Introduces image data, detection and classification tasks, and the data and evaluation work behind computer vision systems.",
    overview:
      "Learners study vision as a machine learning problem: datasets, labels, models, and error analysis. The course does not claim a computer vision qualification.",
    outcomes: [
      "Describe classification, detection, and segmentation at a task level.",
      "Explain how labelled images are used in training.",
      "Identify dataset bias and evaluation gaps.",
      "Scope a vision feature with a clear success measure.",
    ],
    technologies: ["Computer vision", "Image data", "Detection", "Evaluation"],
    requirements: ["Machine Learning Fundamentals is helpful", "Comfort with visual examples"],
    audience: ["Developers", "Analysts working with image data", "Engineers evaluating vision APIs"],
    modules: [
      { title: "Module 1 — Vision tasks", lessons: ["Classification", "Detection", "Where vision is the wrong tool"] },
      { title: "Module 2 — Image data", lessons: ["Labels", "Splits", "Quality problems"] },
      { title: "Module 3 — Models and APIs", lessons: ["Train versus call a service", "Outputs and thresholds", "Failure cases"] },
      { title: "Module 4 — Evaluation", lessons: ["Error review", "Bias checks", "A scoped feature"] },
    ],
  }),
  course({
    slug: "ai-applications-in-the-cloud",
    title: "AI Applications in the Cloud",
    category: "AI & Machine Learning",
    level: "Intermediate",
    platform: "Multi-cloud",
    image: "/images/cloud/cloud-console.jpg",
    short: "Where AI workloads run in the cloud and how teams choose a hosting pattern.",
    description:
      "Connects AI use cases to cloud hosting patterns: APIs, data stores, identity, and cost.",
    overview:
      "Learners compare hosting an AI feature as a managed API versus running more of the stack themselves. Platform names are used as examples, not as a partnership. No certification is awarded.",
    outcomes: [
      "Map an AI use case to a cloud hosting pattern.",
      "Identify identity, data, and network questions.",
      "Describe cost drivers for AI API calls.",
      "Choose a follow-on platform course deliberately.",
    ],
    technologies: ["Cloud", "AI applications", "APIs", "Cost"],
    requirements: ["Artificial Intelligence Fundamentals", "Cloud Computing Fundamentals"],
    audience: ["Cloud engineers", "Application teams adding AI"],
    modules: [
      { title: "Module 1 — Placement options", lessons: ["Managed API", "Your cloud account", "Data stays or moves"] },
      { title: "Module 2 — Application shape", lessons: ["Sync calls", "Async jobs", "Human review queues"] },
      { title: "Module 3 — Controls", lessons: ["Identity", "Logging", "Spend limits conceptually"] },
      { title: "Module 4 — Platform choice", lessons: ["AWS, Azure, and Google Cloud as options", "What to study next", "Pilot checklist"] },
    ],
  }),
  course({
    slug: "data-engineering",
    title: "Data Engineering",
    category: "Data & Analytics",
    level: "Intermediate",
    platform: "Data",
    image: "/images/cloud/data-streams.jpg",
    short: "How data is ingested, modelled, and prepared for analytics in the cloud.",
    description:
      "Introduces data engineering work: sources, pipelines, storage layouts, and quality checks.",
    overview:
      "Learners follow data from a source system into an analytical store and practise naming quality problems. The course does not award a data engineering qualification.",
    outcomes: [
      "Describe ingestion, storage, and serving stages.",
      "Explain batch and incremental processing at a conceptual level.",
      "Identify data quality checks a pipeline should have.",
      "Sketch a small cloud data flow.",
    ],
    technologies: ["Data engineering", "Pipelines", "Warehouses", "Data quality"],
    requirements: ["Cloud Computing Fundamentals is helpful", "Comfort with tables and files"],
    audience: ["Analysts growing into engineering", "Software engineers supporting data", "Cloud engineers"],
    modules: [
      { title: "Module 1 — Data flow", lessons: ["Sources", "Landing data", "Consumers"] },
      { title: "Module 2 — Modelling", lessons: ["Tables and grains", "Facts and dimensions conceptually", "Naming"] },
      { title: "Module 3 — Pipelines", lessons: ["Batch jobs", "Dependencies", "Failure and reruns"] },
      { title: "Module 4 — Quality", lessons: ["Checks", "Lineage questions", "Hand-off to analytics"] },
    ],
  }),
  course({
    slug: "cloud-databases",
    title: "Cloud Databases",
    category: "Data & Analytics",
    level: "Intermediate",
    platform: "Data",
    image: "/images/cloud/server-room.jpg",
    short: "How to choose and operate database services in the cloud.",
    description:
      "Compares relational, document, and analytical stores and the operational questions that come with managed databases.",
    overview:
      "Learners study database choices as design decisions: consistency, query shape, backup, and access. No vendor database certification is claimed.",
    outcomes: [
      "Match a data shape to a database style.",
      "Describe backup, restore, and access questions.",
      "Explain managed database responsibility at a high level.",
      "Identify when a warehouse is a better fit than an operational database.",
    ],
    technologies: ["Databases", "SQL", "Managed services", "Backup"],
    requirements: ["Cloud Infrastructure Fundamentals or equivalent", "Basic SQL familiarity is helpful"],
    audience: ["Developers", "Database-curious administrators", "Data engineers"],
    modules: [
      { title: "Module 1 — Database types", lessons: ["Relational", "Document", "Analytical stores"] },
      { title: "Module 2 — Access", lessons: ["Connections", "Identity", "Least privilege"] },
      { title: "Module 3 — Operations", lessons: ["Backups", "Scaling concepts", "Maintenance windows"] },
      { title: "Module 4 — Choice", lessons: ["Workload fit", "Cost questions", "A selection note"] },
    ],
  }),
  course({
    slug: "data-analytics",
    title: "Data Analytics",
    category: "Data & Analytics",
    level: "Foundations",
    platform: "Data",
    image: "/images/cloud/analytics.jpg",
    short: "Analytical thinking, metrics, and how cloud data is turned into a decision.",
    description:
      "Covers questions, metrics, dashboards, and the limits of a chart when the underlying data is weak.",
    overview:
      "Learners practise defining a metric and tracing it back to a dataset. Tool brands are secondary to method. No analytics accreditation is claimed.",
    outcomes: [
      "Turn a business question into a metric definition.",
      "Describe dimensions, filters, and time grain.",
      "Read a dashboard without overstating certainty.",
      "Identify when the data cannot support the decision.",
    ],
    technologies: ["Analytics", "Metrics", "Dashboards", "Data quality"],
    requirements: baseRequirements,
    audience: ["Analysts", "Managers using dashboards", "New data practitioners"],
    modules: [
      { title: "Module 1 — Questions", lessons: ["Decision first", "Metric definitions", "Vanity numbers"] },
      { title: "Module 2 — Data shape", lessons: ["Tables", "Grain", "Missing data"] },
      { title: "Module 3 — Presentation", lessons: ["Charts that match the question", "Dashboards", "Narrative"] },
      { title: "Module 4 — Limits", lessons: ["Correlation and cause", "Refresh and ownership", "Next engineering course"] },
    ],
  }),
  course({
    slug: "data-pipelines",
    title: "Data Pipelines",
    category: "Data & Analytics",
    level: "Intermediate",
    platform: "Data",
    image: "/images/cloud/data-streams.jpg",
    short: "Design and failure handling for pipelines that move and transform data.",
    description:
      "Focuses on pipeline stages, scheduling, idempotence, and how teams notice a broken data flow.",
    overview:
      "Learners design a pipeline on paper and then stress it with late data and failed jobs. The course is conceptual and practical in method. It does not certify a specific orchestration product.",
    outcomes: [
      "Break a pipeline into extract, transform, and load stages.",
      "Explain idempotence and reruns.",
      "Describe alerts for freshness and volume.",
      "Document a pipeline so another engineer can operate it.",
    ],
    technologies: ["Data pipelines", "ETL", "Orchestration", "Data quality"],
    requirements: ["Data Engineering or equivalent exposure"],
    audience: ["Data engineers", "Analytics engineers", "Cloud engineers supporting data"],
    modules: [
      { title: "Module 1 — Stages", lessons: ["Extract", "Transform", "Load and serve"] },
      { title: "Module 2 — Time", lessons: ["Schedules", "Late data", "Backfills"] },
      { title: "Module 3 — Failure", lessons: ["Partial runs", "Idempotence", "Dead letters conceptually"] },
      { title: "Module 4 — Operate", lessons: ["Freshness checks", "Ownership", "Runbook notes"] },
    ],
  }),
  course({
    slug: "big-data-and-cloud-analytics",
    title: "Big Data & Cloud Analytics",
    category: "Data & Analytics",
    level: "Advanced",
    platform: "Data",
    image: "/images/cloud/analytics.jpg",
    short: "How large analytical workloads are approached on cloud data platforms.",
    description:
      "Covers scale, storage layout, processing choices, and governance questions for large analytical datasets.",
    overview:
      "Learners study when data volume changes the design, and how cloud analytics platforms separate storage and compute. No big-data vendor certification is claimed.",
    outcomes: [
      "Explain when scale changes an analytics design.",
      "Describe storage and compute separation conceptually.",
      "Identify governance needs for shared analytical data.",
      "Review a large analytics architecture for bottlenecks.",
    ],
    technologies: ["Big data", "Cloud analytics", "Governance", "Scale"],
    requirements: ["Data Engineering and Data Analytics, or equivalent experience"],
    audience: ["Data engineers", "Analytics leads", "Cloud architects supporting data"],
    modules: [
      { title: "Module 1 — Scale", lessons: ["Volume, variety, and velocity in practice", "When a warehouse is enough", "Cost of scanning data"] },
      { title: "Module 2 — Platform shape", lessons: ["Storage and compute", "Batch and interactive", "Sharing datasets"] },
      { title: "Module 3 — Governance", lessons: ["Access", "Catalogue ideas", "Retention"] },
      { title: "Module 4 — Review", lessons: ["Bottlenecks", "Spend", "Operating model"] },
    ],
  }),
  course({
    slug: "devops-fundamentals",
    title: "DevOps Fundamentals",
    category: "DevOps & Automation",
    level: "Foundations",
    platform: "DevOps",
    image: "/images/cloud/software-engineering.jpg",
    short: "The delivery culture and workflow behind modern cloud engineering teams.",
    description:
      "Introduces version control, environments, automation, and feedback as the core of DevOps.",
    overview:
      "Learners study DevOps as a way of delivering change safely. Tool names are examples. No DevOps certification is claimed.",
    outcomes: [
      "Describe the path from change to production.",
      "Explain environments and promotion.",
      "Identify why manual production edits cause drift.",
      "Name the feedback loops a team needs.",
    ],
    technologies: ["DevOps", "Git", "CI/CD", "Automation"],
    requirements: baseRequirements,
    audience: ["Developers", "Operators", "Team leads new to DevOps"],
    modules: [
      { title: "Module 1 — Flow of change", lessons: ["Source control", "Review", "Small batches"] },
      { title: "Module 2 — Environments", lessons: ["Dev, test, production", "Configuration", "Secrets conceptually"] },
      { title: "Module 3 — Automation", lessons: ["Why pipelines exist", "Repeatability", "What stays manual"] },
      { title: "Module 4 — Feedback", lessons: ["Tests", "Monitoring", "Blameless review habits"] },
    ],
  }),
  course({
    slug: "cicd",
    title: "CI/CD",
    category: "DevOps & Automation",
    level: "Intermediate",
    platform: "DevOps",
    image: "/images/cloud/code-terminal.jpg",
    short: "Continuous integration and delivery: pipelines, quality gates, and releases.",
    description:
      "Covers how builds, tests, artefacts, and deployments are structured so a change can be released with a known history.",
    overview:
      "Learners design a pipeline on paper, including failure stops and promotion rules. Product-specific certification is not included.",
    outcomes: [
      "Separate continuous integration from continuous delivery.",
      "Place tests and approvals in a pipeline.",
      "Explain artefacts and environment promotion.",
      "Describe a rollback when a release fails.",
    ],
    technologies: ["CI/CD", "Pipelines", "Testing", "Release"],
    requirements: ["DevOps Fundamentals", "Git familiarity is helpful"],
    audience: ["Developers", "Release engineers", "Platform engineers"],
    modules: [
      { title: "Module 1 — Integration", lessons: ["Build on every change", "Fast tests", "Broken main branch"] },
      { title: "Module 2 — Artefacts", lessons: ["What is released", "Versioning", "Promotion"] },
      { title: "Module 3 — Delivery", lessons: ["Deploy steps", "Approvals", "Feature controls conceptually"] },
      { title: "Module 4 — When it fails", lessons: ["Stop conditions", "Rollback", "After-action notes"] },
    ],
  }),
  course({
    slug: "infrastructure-as-code",
    title: "Infrastructure as Code",
    category: "DevOps & Automation",
    level: "Intermediate",
    platform: "DevOps",
    image: "/images/cloud/code-terminal.jpg",
    short: "Describing cloud infrastructure in reviewed code instead of one-off console edits.",
    description:
      "Introduces infrastructure as code: desired state, review, plans, and the risks of applying a change.",
    overview:
      "Learners practise reading a change plan and asking what it will create, alter, or destroy. The course is tool-aware but not a vendor certification.",
    outcomes: [
      "Explain desired state versus manual configuration.",
      "Read a plan for create, update, and destroy actions.",
      "Describe review and environment separation for infrastructure code.",
      "Identify dangerous changes before they are applied.",
    ],
    technologies: ["Infrastructure as code", "Desired state", "Review", "Cloud automation"],
    requirements: ["Cloud Infrastructure Fundamentals", "DevOps Fundamentals is helpful"],
    audience: ["Cloud engineers", "Platform engineers", "Administrators reducing click-ops"],
    modules: [
      { title: "Module 1 — Why code", lessons: ["Drift", "Review", "Reuse"] },
      { title: "Module 2 — Desired state", lessons: ["Resources", "Dependencies", "State conceptually"] },
      { title: "Module 3 — Change", lessons: ["Plans", "Apply", "What can be destroyed"] },
      { title: "Module 4 — Team practice", lessons: ["Modules and reuse", "Environments", "Secrets stay out of code"] },
    ],
  }),
  course({
    slug: "cloud-automation",
    title: "Cloud Automation",
    category: "DevOps & Automation",
    level: "Intermediate",
    platform: "DevOps",
    image: "/images/cloud/software-engineering.jpg",
    short: "Automating repeatable cloud operations without hiding who is accountable.",
    description:
      "Covers scripts, events, and scheduled jobs used to operate cloud environments, plus the controls around them.",
    overview:
      "Learners identify tasks worth automating and the identity those automations should use. No automation-product certification is claimed.",
    outcomes: [
      "Choose tasks that benefit from automation.",
      "Describe event-driven and scheduled automation.",
      "Assign least-privilege identity to an automation.",
      "Log and review what an automation changed.",
    ],
    technologies: ["Automation", "Scripting", "Events", "Identity"],
    requirements: ["DevOps Fundamentals", "A cloud fundamentals course"],
    audience: ["Cloud operators", "Engineers", "Platform teams"],
    modules: [
      { title: "Module 1 — What to automate", lessons: ["Repetition and risk", "What should stay manual", "Success criteria"] },
      { title: "Module 2 — Triggers", lessons: ["Schedules", "Events", "Manual run with a record"] },
      { title: "Module 3 — Identity", lessons: ["Workload identity", "Least privilege", "Break-glass contrast"] },
      { title: "Module 4 — Evidence", lessons: ["Logs", "Change records", "Stopping a bad automation"] },
    ],
  }),
  course({
    slug: "containerization",
    title: "Containerization",
    category: "DevOps & Automation",
    level: "Intermediate",
    platform: "DevOps",
    image: "/images/cloud/server-room.jpg",
    short: "Containers, images, and how teams run them on cloud platforms.",
    description:
      "Introduces container images, registries, and orchestration concepts used to run services consistently.",
    overview:
      "Learners study what a container standardises and what it does not. Kubernetes is introduced as an orchestrator, not as a certified credential.",
    outcomes: [
      "Explain images, containers, and registries.",
      "Describe why configuration stays outside the image.",
      "Outline orchestration responsibilities at a conceptual level.",
      "Identify security basics for images and runtime identity.",
    ],
    technologies: ["Containers", "Images", "Kubernetes", "Registries"],
    requirements: ["Cloud Infrastructure Fundamentals", "DevOps Fundamentals is helpful"],
    audience: ["Developers", "Cloud engineers", "Platform engineers"],
    modules: [
      { title: "Module 1 — The unit of run", lessons: ["Image versus container", "What is inside", "What is not"] },
      { title: "Module 2 — Build and store", lessons: ["Registries", "Tags", "Scanning conceptually"] },
      { title: "Module 3 — Run in the cloud", lessons: ["Single service", "Orchestration ideas", "Scaling concepts"] },
      { title: "Module 4 — Operate", lessons: ["Config and secrets", "Health checks", "Image update path"] },
    ],
  }),
  course({
    slug: "cloud-security-fundamentals",
    title: "Cloud Security Fundamentals",
    category: "Cloud Security",
    level: "Foundations",
    platform: "Security",
    image: "/images/cloud/cybersecurity.jpg",
    short: "Identity, network boundaries, and shared responsibility for cloud security.",
    description:
      "A foundations course on how security changes when systems move to a cloud control plane.",
    overview:
      "Learners study identity-first security, logging, and the split of responsibility between provider and customer. The course does not award a security certification or imply a SOC partnership.",
    outcomes: [
      "Explain shared responsibility with examples.",
      "Describe identity as the primary control.",
      "Identify network and data protection questions.",
      "List the logs a team should be able to review.",
    ],
    technologies: ["Cloud security", "Identity", "Logging", "Shared responsibility"],
    requirements: ["Cloud Computing Fundamentals"],
    audience: ["IT and security staff new to cloud", "Engineers who own production access"],
    modules: [
      { title: "Module 1 — A different perimeter", lessons: ["Control plane and data plane", "Shared responsibility", "Common mistakes"] },
      { title: "Module 2 — Identity", lessons: ["People and workloads", "Least privilege", "MFA conceptually"] },
      { title: "Module 3 — Protect data and paths", lessons: ["Encryption questions", "Network exposure", "Secrets"] },
      { title: "Module 4 — See what happened", lessons: ["Audit logs", "Detection ideas", "Next security courses"] },
    ],
  }),
  course({
    slug: "identity-and-access-management",
    title: "Identity & Access Management",
    category: "Cloud Security",
    level: "Intermediate",
    platform: "Security",
    image: "/images/cloud/identity-security.jpg",
    short: "Designing access for people and workloads across cloud accounts.",
    description:
      "Covers roles, federation concepts, privileged access, and how to review who can change production.",
    overview:
      "Learners design an access model and then try to break it with overly broad roles. No IAM vendor certification is claimed.",
    outcomes: [
      "Separate human identities from workload identities.",
      "Write access as roles and scopes rather than shared passwords.",
      "Describe privileged-access risks.",
      "Plan an access review.",
    ],
    technologies: ["IAM", "RBAC", "Federation", "Least privilege"],
    requirements: ["Cloud Security Fundamentals"],
    audience: ["Cloud administrators", "Security analysts", "Platform engineers"],
    modules: [
      { title: "Module 1 — Identities", lessons: ["Users", "Groups", "Workload identities"] },
      { title: "Module 2 — Authorisation", lessons: ["Roles", "Scopes", "Deny and allow thinking"] },
      { title: "Module 3 — Privilege", lessons: ["Standing admin access", "Just-in-time ideas", "Break glass"] },
      { title: "Module 4 — Review", lessons: ["Who can change production", "Stale access", "Evidence"] },
    ],
  }),
  course({
    slug: "secure-cloud-architecture",
    title: "Secure Cloud Architecture",
    category: "Cloud Security",
    level: "Advanced",
    platform: "Security",
    image: "/images/cloud/cybersecurity.jpg",
    short: "Security decisions inside cloud architecture: boundaries, data, and operations.",
    description:
      "For learners who can already read a cloud design and need to harden it without blocking delivery.",
    overview:
      "Learners review architectures for trust boundaries, data flow, and detective controls. This is not a compliance certification and does not claim a framework attestation.",
    outcomes: [
      "Mark trust boundaries on a cloud design.",
      "Trace sensitive data through a system.",
      "Place preventive and detective controls.",
      "Record residual risk in plain language.",
    ],
    technologies: ["Secure architecture", "Trust boundaries", "Data flow", "Controls"],
    requirements: ["Cloud Architecture Fundamentals", "Cloud Security Fundamentals"],
    audience: ["Cloud architects", "Security engineers", "Senior platform engineers"],
    modules: [
      { title: "Module 1 — Boundaries", lessons: ["Accounts and networks", "Identity boundaries", "Third parties"] },
      { title: "Module 2 — Data flow", lessons: ["Where data rests", "Where data moves", "Encryption questions"] },
      { title: "Module 3 — Controls", lessons: ["Prevent", "Detect", "Respond at a design level"] },
      { title: "Module 4 — Residual risk", lessons: ["What remains", "Who accepts it", "Review notes"] },
    ],
  }),
  course({
    slug: "cloud-security-operations",
    title: "Cloud Security Operations",
    category: "Cloud Security",
    level: "Intermediate",
    platform: "Security",
    image: "/images/cloud/identity-security.jpg",
    short: "Monitoring, alert handling, and routine security operations in cloud environments.",
    description:
      "Introduces how teams watch cloud logs, triage alerts, and keep an operating rhythm.",
    overview:
      "Learners practise alert triage and evidence collection at a training level. The course does not claim SOC accreditation or a managed-security partnership.",
    outcomes: [
      "Name the log sources used in cloud security operations.",
      "Triage an alert without assuming it is an incident.",
      "Describe containment questions for a cloud account.",
      "Write a short operational note another analyst can follow.",
    ],
    technologies: ["Security operations", "Logging", "Alerts", "Incident notes"],
    requirements: ["Cloud Security Fundamentals"],
    audience: ["Security operations staff", "Cloud administrators on call"],
    modules: [
      { title: "Module 1 — Signals", lessons: ["Audit logs", "Network and identity signals", "Noise"] },
      { title: "Module 2 — Triage", lessons: ["Severity", "Context", "False positives"] },
      { title: "Module 3 — Containment questions", lessons: ["Access", "Keys", "Exposed resources"] },
      { title: "Module 4 — Rhythm", lessons: ["Handover", "Tuning", "After-action habits"] },
    ],
  }),
  course({
    slug: "finops-fundamentals",
    title: "FinOps Fundamentals",
    category: "FinOps",
    level: "Foundations",
    platform: "FinOps",
    image: "/images/cloud/analytics.jpg",
    short: "A shared language for cloud cost: ownership, visibility, and decisions.",
    description:
      "Introduces FinOps as a collaboration practice between engineering, finance, and leadership.",
    overview:
      "Learners study how cloud spend is seen, owned, and discussed. The course does not claim FinOps Foundation certification or a partnership.",
    outcomes: [
      "Explain why cloud cost is an engineering and finance topic.",
      "Describe showback and ownership.",
      "Read a simple cost breakdown.",
      "Separate waste from intentional spend.",
    ],
    technologies: ["FinOps", "Cloud cost", "Showback", "Tagging"],
    requirements: ["Cloud Computing Fundamentals is helpful"],
    audience: ["Engineers", "Finance partners", "Team leads responsible for cloud spend"],
    modules: [
      { title: "Module 1 — Why FinOps", lessons: ["Variable spend", "Who decides", "Shared language"] },
      { title: "Module 2 — See the spend", lessons: ["Accounts and tags", "Services that cost money", "Allocation"] },
      { title: "Module 3 — Decide", lessons: ["Waste versus investment", "Unit cost ideas", "Conversations with finance"] },
      { title: "Module 4 — Operate", lessons: ["Cadence", "Anomalies", "Next optimisation course"] },
    ],
  }),
  course({
    slug: "cloud-cost-management",
    title: "Cloud Cost Management",
    category: "FinOps",
    level: "Foundations",
    platform: "FinOps",
    image: "/images/cloud/analytics.jpg",
    short: "Practical habits for tagging, budgets, and reading a cloud bill.",
    description:
      "Focuses on the mechanics of cost visibility: tags, budgets, and the questions to ask of a monthly bill.",
    overview:
      "Learners practise interpreting cost data and setting expectations with a team. Figures in class are examples, not a quote for Intelliafrica services. No certification is claimed.",
    outcomes: [
      "Read the main sections of a cloud cost report.",
      "Explain tagging as a prerequisite for allocation.",
      "Describe budgets and anomaly alerts conceptually.",
      "Prepare a short cost note for a team.",
    ],
    technologies: ["Cloud cost", "Tagging", "Budgets", "Billing"],
    requirements: ["A cloud fundamentals course"],
    audience: ["Cloud administrators", "Engineering managers", "FinOps beginners"],
    modules: [
      { title: "Module 1 — The bill", lessons: ["Services and accounts", "Time ranges", "Credits and discounts conceptually"] },
      { title: "Module 2 — Allocation", lessons: ["Tags", "Missing tags", "Shared costs"] },
      { title: "Module 3 — Guardrails", lessons: ["Budgets", "Alerts", "Who gets notified"] },
      { title: "Module 4 — The note", lessons: ["What changed", "What is expected", "What to investigate"] },
    ],
  }),
  course({
    slug: "cloud-cost-optimization",
    title: "Cloud Cost Optimization",
    category: "FinOps",
    level: "Intermediate",
    platform: "FinOps",
    image: "/images/cloud/analytics.jpg",
    short: "Finding waste and making optimisation choices without harming reliability.",
    description:
      "Covers rightsizing, idle resources, storage lifecycle, and how to judge a saving against operational risk.",
    overview:
      "Learners review example estates for waste and practise writing a change that saves money without pretending the saving is guaranteed. No certification is claimed.",
    outcomes: [
      "Identify common sources of cloud waste.",
      "Compare a saving with its reliability impact.",
      "Describe commitment and discount options without prescribing a purchase.",
      "Write an optimisation proposal a team can accept or reject.",
    ],
    technologies: ["FinOps", "Rightsizing", "Idle resources", "Optimization"],
    requirements: ["FinOps Fundamentals or Cloud Cost Management"],
    audience: ["Cloud engineers", "FinOps practitioners", "Platform teams"],
    modules: [
      { title: "Module 1 — Waste patterns", lessons: ["Idle compute", "Unattached storage", "Over-provisioning"] },
      { title: "Module 2 — Safe change", lessons: ["Measure first", "Reliability constraints", "Rollback"] },
      { title: "Module 3 — Commercial levers", lessons: ["Commitments conceptually", "What not to promise", "Approval"] },
      { title: "Module 4 — Proposal", lessons: ["Evidence", "Risk", "Follow-up measure"] },
    ],
  }),
  ...googleCredentialCourses(),
  ...azureCredentialCourses(),
  ...awsCredentialCourses(),
  ...finopsCredentialCourses(),
  ...aliCredentialCourses(),
];

export const legacyDroneCourseSlugs = [
  "agricultural-drone-training",
  "multispectral-imaging-precision-agriculture",
  "mapping-and-surveying",
  "powerline-and-solar-inspection",
  "surveillance-and-monitoring",
  "drone-technical-engineering-and-maintenance",
  "computer-vision-based-drone-control",
  "drone-light-show",
  "real-estate-infrastructure-inspection",
] as const;

export function getCourseBySlug(slug: string) {
  const resolved = resolveCourseSlug(slug);
  return courses.find((item) => item.slug === resolved);
}

export function getCourseCategories() {
  return Array.from(new Set(courses.map((item) => item.category)));
}
