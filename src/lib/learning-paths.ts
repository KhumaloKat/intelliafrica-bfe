export type LearningPathDefinition = {
  slug: string;
  title: string;
  summary: string;
  skills: string[];
  progression: string[];
  courseSlugs: string[];
};

export const learningPaths: LearningPathDefinition[] = [
  {
    slug: "cloud-engineer",
    title: "Cloud Engineer",
    summary:
      "Build and operate cloud infrastructure, starting with shared concepts and then a platform plus automation.",
    skills: ["Cloud infrastructure", "Identity", "Networking", "Automation"],
    progression: ["Foundations", "Platform practice", "Automation", "Operations"],
    courseSlugs: [
      "cloud-computing-fundamentals",
      "aws-cloud-practitioner",
      "azure-az-104",
      "gcp-associate-cloud-engineer",
      "aws-cloudops-engineer",
    ],
  },
  {
    slug: "cloud-architect",
    title: "Cloud Architect",
    summary:
      "Learn to shape designs, compare platforms, and review trade-offs before specialising in one ecosystem.",
    skills: ["Architecture", "Trade-offs", "Security boundaries", "Platform design"],
    progression: ["Architecture basics", "Platform depth", "Security", "Design review"],
    courseSlugs: [
      "cloud-architecture-fundamentals",
      "aws-solutions-architect-associate",
      "aws-solutions-architect-professional",
      "azure-az-305",
      "gcp-professional-cloud-architect",
    ],
  },
  {
    slug: "devops-engineer",
    title: "DevOps Engineer",
    summary:
      "Practise delivery flow, pipelines, infrastructure as code, and containers used by platform teams.",
    skills: ["CI/CD", "Infrastructure as code", "Containers", "Automation"],
    progression: ["DevOps basics", "Pipelines", "Infrastructure code", "Runtime"],
    courseSlugs: [
      "devops-fundamentals",
      "aws-developer-associate",
      "aws-devops-engineer-professional",
      "azure-az-400",
      "gcp-professional-cloud-devops-engineer",
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    summary:
      "Move from AI vocabulary to engineering practices for features that call models in the cloud.",
    skills: ["AI systems", "Evaluation", "APIs", "Cloud hosting"],
    progression: ["AI foundations", "Generative systems", "Engineering", "Cloud placement"],
    courseSlugs: [
      "artificial-intelligence-fundamentals",
      "aws-ai-practitioner",
      "azure-ai-102",
      "gcp-professional-machine-learning-engineer",
      "aws-generative-ai-developer",
    ],
  },
  {
    slug: "data-engineer",
    title: "Data Engineer",
    summary:
      "Follow data from sources through pipelines and cloud databases into analytical platforms.",
    skills: ["Pipelines", "Databases", "Data quality", "Analytics platforms"],
    progression: ["Analytics literacy", "Engineering", "Pipelines", "Scale"],
    courseSlugs: [
      "data-engineering",
      "aws-data-engineer-associate",
      "azure-dp-203",
      "azure-dp-600",
      "gcp-professional-data-engineer",
    ],
  },
  {
    slug: "machine-learning-engineer",
    title: "Machine Learning Engineer",
    summary:
      "Study the learning workflow, vision tasks, and the engineering needed to run models as software.",
    skills: ["Machine learning", "Evaluation", "Computer vision", "Deployment"],
    progression: ["Learning workflow", "Applied vision", "Engineering", "Cloud applications"],
    courseSlugs: [
      "machine-learning-fundamentals",
      "aws-machine-learning-engineer",
      "azure-ai-301",
      "gcp-professional-machine-learning-engineer",
    ],
  },
  {
    slug: "cloud-security-engineer",
    title: "Cloud Security Engineer",
    summary:
      "Start with shared responsibility, then identity, architecture, and security operations.",
    skills: ["Identity", "Secure design", "Logging", "Operations"],
    progression: ["Security foundations", "Access", "Architecture", "Operations"],
    courseSlugs: [
      "cloud-security-fundamentals",
      "aws-security-specialty",
      "azure-sc-500",
      "azure-sc-200",
      "gcp-professional-cloud-security-engineer",
    ],
  },
  {
    slug: "solutions-architect",
    title: "Solutions Architect",
    summary:
      "Combine architecture fundamentals with a deep platform course and a design-review practice.",
    skills: ["Solution design", "AWS or Azure depth", "Communication", "Trade-offs"],
    progression: ["Fundamentals", "Architecture", "Platform solution", "Review"],
    courseSlugs: [
      "cloud-architecture-fundamentals",
      "aws-solutions-architect-associate",
      "azure-az-305",
      "gcp-professional-cloud-architect",
    ],
  },
  {
    slug: "cloud-administrator",
    title: "Cloud Administrator",
    summary:
      "Operate a cloud estate: platform administration, access, and cost visibility.",
    skills: ["Administration", "Access", "Monitoring", "Cost visibility"],
    progression: ["Platform basics", "Administration", "Identity", "Cost"],
    courseSlugs: [
      "azure-az-900",
      "azure-az-104",
      "aws-cloudops-engineer",
      "gcp-associate-cloud-engineer",
    ],
  },
  {
    slug: "finops-practitioner",
    title: "FinOps Practitioner",
    summary:
      "Learn the shared practice of cloud cost, then the mechanics of bills and optimisation proposals.",
    skills: ["Cost visibility", "Allocation", "Optimisation", "Stakeholder communication"],
    progression: ["FinOps language", "Bill mechanics", "Optimisation", "Operating cadence"],
    courseSlugs: [
      "finops-fundamentals",
      "cloud-cost-management",
      "cloud-cost-optimization",
      "finops-certified-practitioner",
      "finops-certified-engineer",
      "finops-for-containers",
      "finops-focus-analyst",
      "finops-certified-ai-value",
      "finops-certified-technology-value",
      "finops-certified-professional",
    ],
  },
  {
    slug: "network-engineer",
    title: "Network Engineer",
    summary: "Study cloud networking from the platform fundamentals through the network credentials on AWS, Azure, and Google Cloud.",
    skills: ["Networking", "Hybrid connectivity", "Security boundaries"],
    progression: ["Platform basics", "Associate design", "Network specialty"],
    courseSlugs: [
      "aws-cloud-practitioner",
      "aws-solutions-architect-associate",
      "aws-advanced-networking",
      "azure-az-700",
      "gcp-professional-cloud-network-engineer",
    ],
  },
  {
    slug: "database-engineer",
    title: "Database Engineer",
    summary: "Follow database administration and data-platform credentials across Azure and Google Cloud.",
    skills: ["Databases", "Migration", "Data quality"],
    progression: ["Data fundamentals", "Administration", "Platform engineering"],
    courseSlugs: [
      "azure-dp-900",
      "azure-dp-300",
      "gcp-professional-cloud-database-engineer",
      "aws-database-specialty",
    ],
  },
  {
    slug: "generative-ai-builder",
    title: "Generative AI Builder",
    summary: "Move from an AI foundation into the current generative and agent credentials on AWS, Azure, and Google Cloud.",
    skills: ["Generative systems", "APIs", "Evaluation"],
    progression: ["AI foundations", "Application development", "Generative systems"],
    courseSlugs: [
      "aws-ai-practitioner",
      "azure-ai-200",
      "aws-generative-ai-developer",
      "gcp-professional-machine-learning-engineer",
    ],
  },
  {
    slug: "alibaba-cloud-engineer",
    title: "Alibaba Cloud Engineer",
    summary:
      "Follow the Alibaba Cloud Academy computing track from Cloud Engineer through Cloud Architect to Solutions Architect, with the security and operations study targets beside it.",
    skills: ["Cloud services", "Architecture", "Security", "Operations"],
    progression: ["Associate", "Professional", "Expert"],
    courseSlugs: [
      "alibaba-cloud-engineer",
      "alibaba-cloud-architect",
      "alibaba-solutions-architect",
      "alibaba-cloud-security-engineer",
      "alibaba-sysops-admin",
    ],
  },
];
