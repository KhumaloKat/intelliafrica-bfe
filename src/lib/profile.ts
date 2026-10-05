export const profile = {
  positioning: "Africa's Cloud, AI and Digital Skills Transformation Partner",
  statement: "Cloud transformation. AI innovation. African talent.",
  overview:
    "IntelliAfrica Cloud & AI helps organisations design, migrate, modernise, secure, operate, and optimise technology on Amazon Web Services, Microsoft Azure, and Google Cloud, and trains the people who need to work with those platforms.",
  vision:
    "To become Africa's leading integrated cloud, AI, and digital-skills transformation company, so organisations and people can compete with world-class technology and practical expertise.",
  mission:
    "To accelerate digital transformation with secure, scalable, and cost-aware cloud work, while developing the next generation of African cloud, AI, cybersecurity, and data professionals.",
  disclaimer:
    "AWS, Microsoft Azure, and Google Cloud name the technology in the work and in the courses. They are not a claim of official partnership. Completing a course does not award a vendor certification or an accredited qualification. Duration and fees are confirmed when an engagement or a class is scheduled.",
};

export const deliveryLoop = [
  "Assess",
  "Transform",
  "Operate",
  "Optimise",
  "Upskill",
  "Prepare",
  "Develop talent",
];

export const pillars = [
  {
    title: "Cloud advisory and transformation",
    href: "/services/cloud360",
    text: "Readiness, strategy, architecture, governance, and a practical order of work.",
  },
  {
    title: "Cloud engineering and migration",
    href: "/services/cloudmove",
    text: "Infrastructure, migration patterns, and modernisation of applications and data.",
  },
  {
    title: "Managed cloud",
    href: "/services/cloudcare",
    text: "Monitoring, support, backup, and ongoing operations after go-live.",
  },
  {
    title: "Security and resilience",
    href: "/cybersecurity",
    text: "Identity, workload protection, detection, recovery, and jurisdiction-specific governance.",
  },
  {
    title: "Data, AI, and FinOps",
    href: "/ai-data",
    text: "Data platforms, applied AI, and cost visibility without a savings guarantee.",
  },
  {
    title: "Cloud Academy",
    href: "/academy",
    text: "Courses, career paths, corporate cohorts, and practical project work.",
  },
];

export type Offering = {
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  lede: string;
  points: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  groups?: { title: string; items: string[] }[];
};

export const offerings: Offering[] = [
  {
    slug: "cloud360",
    title: "Cloud360",
    kicker: "Cloud advisory",
    summary: "A six-stage way to look at a cloud move before anyone builds it.",
    lede: "Cloud360 is IntelliAfrica's conversation for organisations that need a current-state view, a target shape, and a sequence of work. Scope is agreed per engagement.",
    steps: [
      {
        title: "Discover",
        text: "Infrastructure, applications, network, security, skills, and current cloud spend.",
      },
      {
        title: "Strategise",
        text: "Business case, platform choice, hybrid or multi-cloud decision, and a migration roadmap.",
      },
      {
        title: "Design",
        text: "Landing zones, networking, identity, security, data, governance, and recovery.",
      },
      {
        title: "Transform",
        text: "Migration, modernisation, data movement, automation, and testing.",
      },
      {
        title: "Operate",
        text: "Monitoring, a service desk, incidents, backup, and security operations.",
      },
      {
        title: "Optimise",
        text: "Cost, performance, security posture, and architecture reviews.",
      },
    ],
    points: [
      {
        title: "Discovery",
        text: "A current-state note, an application inventory, a readiness view, a security baseline, a cost baseline, and an initial roadmap.",
      },
      {
        title: "Migration assessment",
        text: "Workload dependencies, a wave plan, a target sketch, a risk register, and a schedule.",
      },
      {
        title: "Well-architected review",
        text: "Reliability, security, performance, cost, operations, and sustainability, using the questions that fit the chosen platform.",
      },
      {
        title: "FinOps assessment",
        text: "Spend, utilisation, commitments, tagging, ownership, and anomalies. No savings figure is promised in advance.",
      },
    ],
    groups: [
      {
        title: "Topics a strategy conversation can cover",
        items: [
          "Cloud readiness and adoption",
          "Total cost and workload review",
          "Landing zone and governance",
          "Hybrid and multi-cloud choices",
          "Data-residency questions for the relevant country",
          "A cloud centre of excellence",
        ],
      },
    ],
  },
  {
    slug: "cloudmove",
    title: "CloudMove",
    kicker: "Migration and modernisation",
    summary: "Move and reshape workloads with a named pattern, not a vague migration.",
    lede: "CloudMove is the engineering side of a move to AWS, Microsoft Azure, or Google Cloud. The pattern is chosen per workload.",
    points: [
      { title: "Rehost", text: "Move largely as it is." },
      { title: "Replatform", text: "Move and make a limited set of cloud improvements." },
      { title: "Refactor", text: "Redesign an application for a cloud-native shape." },
      { title: "Repurchase", text: "Replace a legacy system with a cloud service." },
      { title: "Retain", text: "Keep a workload where it is for now." },
      { title: "Retire", text: "Turn off a system that is no longer needed." },
    ],
    steps: [
      { title: "Discover", text: "What exists, and what depends on what." },
      { title: "Assess", text: "Which pattern fits each workload." },
      { title: "Mobilise", text: "Landing zone, access, and a pilot scope." },
      { title: "Pilot", text: "One representative workload before a wider wave." },
      { title: "Migrate", text: "The agreed wave, with a rollback path." },
      { title: "Validate", text: "The workload works, and the operators can run it." },
      { title: "Optimise", text: "Cost, performance, and the next wave." },
    ],
    groups: [
      {
        title: "Moves we can scope",
        items: [
          "Virtual machines and databases",
          "Application and Microsoft workload moves",
          "Data-centre exit planning",
          "VMware-to-cloud and cloud-to-cloud moves",
          "Containers, serverless, and infrastructure as code",
        ],
      },
    ],
  },
  {
    slug: "cloudcare",
    title: "CloudCare",
    kicker: "Managed cloud",
    summary: "Ongoing operations for teams that want IntelliAfrica in the run state.",
    lede: "CloudCare is a managed-service conversation for monitoring, incidents, backup, and improvement. Hours, coverage, and fees are set in the proposal. Nothing on this page is a published price.",
    points: [
      { title: "Essential", text: "A starting shape for a smaller team: monitoring, backup, and a monthly note." },
      { title: "Professional", text: "Adds deeper cost and engineering support, with a wider support window." },
      { title: "Enterprise", text: "A named manager, stronger security monitoring, and recovery in the scope." },
      { title: "Government", text: "Public-sector constraints, residency, and procurement, scoped country by country." },
      { title: "Education", text: "Universities and colleges that need a shared cloud operations conversation." },
      { title: "Mission critical", text: "Always-on workloads, with a custom support arrangement." },
    ],
    groups: [
      {
        title: "What an operations scope can include",
        items: [
          "Health, availability, and performance",
          "Incident handling and patching",
          "Backup and disaster recovery",
          "Security monitoring and configuration",
          "Cost visibility and a regular architecture review",
          "One view across AWS, Azure, Google Cloud, and hybrid infrastructure",
        ],
      },
    ],
  },
  {
    slug: "cloudcost360",
    title: "CloudCost360",
    kicker: "FinOps",
    summary: "Make cloud spend visible, owned, and easier to forecast.",
    lede: "CloudCost360 is a financial conversation as much as a technical one. It does not promise a percentage saving.",
    steps: [
      { title: "Visibility", text: "Where the money is going." },
      { title: "Accountability", text: "Who owns each stream of spend." },
      { title: "Optimisation", text: "What can be reduced without harming the service." },
      { title: "Forecasting", text: "What the next period is likely to cost." },
      { title: "Governance", text: "How waste is kept from returning." },
      { title: "Unit economics", text: "What a customer, service, or workload costs to run." },
    ],
    points: [
      { title: "Assessment", text: "Tags, budgets, idle resources, commitments, and anomalies." },
      { title: "Operating rhythm", text: "Showback or chargeback, and a monthly note for executives." },
      { title: "Related training", text: "FinOps courses sit beside the consulting work so the customer's own team can read the bill." },
    ],
  },
  {
    slug: "datacloud",
    title: "DataCloud",
    kicker: "Data platforms",
    summary: "A path from scattered data to a platform people can query and trust.",
    lede: "DataCloud covers strategy, engineering, analytics, and governance on the cloud platform the organisation already uses or chooses.",
    points: [
      { title: "Data strategy", text: "What questions the organisation needs to answer, and which data can support them." },
      { title: "Engineering", text: "Ingestion, lakes or lakehouses, pipelines, and cloud databases." },
      { title: "Analytics", text: "Business intelligence and nearer-to-real-time reporting." },
      { title: "Governance", text: "Ownership, quality, and access, including residency rules that apply in that country." },
    ],
  },
];

export function getOffering(slug: string) {
  return offerings.find((item) => item.slug === slug);
}

export const aiPractice = {
  title: "CloudAI",
  lede: "CloudAI is the applied artificial-intelligence practice: a use case, a data path, a model or assistant, and a way to operate it. Responsible use is part of the scope, not a footnote.",
  groups: [
    {
      title: "AI strategy",
      items: ["Readiness", "Use-case discovery", "A roadmap", "Responsible AI"],
    },
    {
      title: "Generative AI",
      items: ["Knowledge assistants", "Retrieval over the organisation's own material", "Document intelligence"],
    },
    {
      title: "Agents and machine learning",
      items: ["Workflow assistants", "Forecasting and classification", "Computer vision and language tasks"],
    },
    {
      title: "Infrastructure",
      items: ["Cloud compute for models", "Serving, MLOps, and monitoring"],
    },
  ],
  themes: [
    { title: "Water", text: "Demand, leaks, quality anomalies, and maintenance signals, when the data exists to support them." },
    { title: "Agriculture", text: "Crop and yield questions, including satellite or sensor inputs where the organisation has them." },
    { title: "Mining", text: "Asset condition, visual inspection, and safety analytics." },
    { title: "Government", text: "Citizen-service assistants and document handling, inside the rules of that administration." },
    { title: "Education", text: "Learning analytics and student-support questions for an institution that asks for them." },
  ],
};

export const securityPractice = {
  title: "CloudShield",
  lede: "CloudShield organises security work around outcomes. Controls are chosen for the platform and the country. One compliance model is not applied to the whole continent.",
  groups: [
    { title: "Protect identities", items: ["IAM", "MFA", "Privileged access", "Single sign-on", "Zero Trust design"] },
    { title: "Protect data", items: ["Encryption", "Key management", "Classification", "Backup"] },
    { title: "Protect workloads", items: ["Posture management", "Vulnerabilities", "Container and workload protection"] },
    { title: "Detect", items: ["SIEM or SOC integration", "Cloud-native detection", "Anomaly review"] },
    { title: "Respond and recover", items: ["Incident response", "Backup", "Disaster recovery", "Cyber recovery"] },
    { title: "Govern", items: ["Policy", "Risk assessment", "Security architecture", "Local regulatory questions"] },
  ],
};

export const industries = [
  {
    slug: "government",
    title: "Government and smart cities",
    challenge: "Citizen services, legacy estates, procurement rules, and data that must stay in the right jurisdiction.",
    solutions: ["Digital government platforms", "Cloud modernisation", "Data platforms", "Skills for the teams who will operate them"],
  },
  {
    slug: "education",
    title: "Education",
    challenge: "Campuses that need teaching platforms, student systems, research computing, and staff who can run them.",
    solutions: ["Institutional cloud", "Virtual labs beside the courses", "Faculty and student pathways", "A multi-year campus conversation"],
  },
  {
    slug: "water",
    title: "Water and utilities",
    challenge: "Ageing assets, disconnected operational data, leakage, demand uncertainty, and security of control systems.",
    solutions: ["Cloud-connected operational data", "Industrial IoT where the plant can support it", "Forecasting and maintenance analytics", "A command view of what is already measured"],
  },
  {
    slug: "energy",
    title: "Energy",
    challenge: "Assets spread across sites, and a need to see condition and demand without guessing.",
    solutions: ["Asset monitoring", "Forecasting", "Secure connectivity into the chosen cloud"],
  },
  {
    slug: "mining",
    title: "Mining",
    challenge: "Remote sites, safety, and equipment that fails expensively when nobody sees the early signal.",
    solutions: ["Edge and cloud patterns", "Computer vision where cameras and labels exist", "Maintenance and safety analytics"],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    challenge: "Yield, disease, and water decisions made with partial field information.",
    solutions: ["Sensor and satellite analytics", "Yield and disease questions scoped to the data on hand"],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    challenge: "Sensitive records, analytics the clinical team will trust, and continuity of the service.",
    solutions: ["A secured data platform", "Analytics and AI only where governance allows it", "Resilience and access control"],
  },
  {
    slug: "financial-services",
    title: "Financial services",
    challenge: "Regulated data, resilience, and pressure to use cloud and AI without losing control of risk.",
    solutions: ["Secure landing zones", "Data and AI with an explicit control set", "FinOps and recovery"],
  },
  {
    slug: "smes",
    title: "Small and medium organisations",
    challenge: "A first cloud move that has to stay affordable and operable.",
    solutions: ["A packaged readiness conversation", "A limited migration", "Managed cloud and staff training sized to the team"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((item) => item.slug === slug);
}

export const academyAudiences = [
  { title: "Students and graduates", href: "/professionals", text: "A first path into cloud, data, AI, security, or FinOps." },
  { title: "Working professionals", href: "/learning-paths", text: "A role path through the published catalogue." },
  { title: "Corporate teams", href: "/academy#enterprise", text: "A cohort mapped to roles the employer already has." },
  { title: "Universities and colleges", href: "/industries/education", text: "Faculty, students, labs, and workplace learning, scoped with the institution." },
  { title: "Government", href: "/industries/government", text: "A skills programme beside a cloud or data project." },
];

export const deliveryModels = [
  "Instructor-led classroom",
  "Virtual instructor-led",
  "Self-paced catalogue study",
  "Hybrid",
  "Weekend or evening cohort, when scheduled",
  "Corporate or university cohort",
  "Workplace learning and internships, when a host agrees",
  "A short executive briefing",
];

export const enterpriseSteps = [
  "Workforce picture",
  "Skills gap",
  "Role mapping",
  "Career path",
  "Instructor-led sessions",
  "Hands-on work",
  "Exam preparation where a vendor exam exists",
  "A project the team can show",
  "A simple competency view",
  "A plan for the next cycle",
];

export const careerStarts = [
  { title: "Cloud engineer", href: "/learning-paths#cloud-engineer" },
  { title: "Cloud architect", href: "/learning-paths#cloud-architect" },
  { title: "DevOps engineer", href: "/learning-paths#devops-engineer" },
  { title: "Cloud security", href: "/learning-paths#cloud-security-engineer" },
  { title: "Data engineer", href: "/learning-paths#data-engineer" },
  { title: "AI and machine learning", href: "/learning-paths#ai-engineer" },
  { title: "FinOps", href: "/learning-paths#finops-practitioner" },
  { title: "Cloud administrator", href: "/learning-paths#cloud-administrator" },
  { title: "New to technology", href: "/courses/cloud-computing-fundamentals" },
];
