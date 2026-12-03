export type {
  Course,
  CourseMaterial,
  CourseModule,
} from "@/lib/courses";

export const site = {
  name: "IntelliAfrica Academy",
  shortName: "IntelliAfrica",
  tagline: "Building, farm, and energy management",
  description:
    "IntelliAfrica Academy trains people to design, operate, and hand over building, farm, and energy management systems.",
};

export const contactInfo = {
  phone: "+27 83 284 9549",
  email: "info@intelliafrica.academy",
  address: "777 14th Rd, Noordwyk, Midrand, 1687",
  website: "www.intelliafrica.academy",
  websiteUrl: "https://www.intelliafrica.academy",
};

export const enquirySubjects = [
  "Energy management",
  "Building management",
  "Farm management",
  "Consulting enquiry",
  "Course enquiry",
  "Corporate training",
  "General enquiry",
] as const;

export type ProgrammeStage = {
  number: string;
  title: string;
  body: string;
};

export type Programme = {
  slug: "energy" | "buildings" | "farms";
  code: string;
  short: string;
  title: string;
  summary: string;
  image: string;
  heroImage: string;
  stages: ProgrammeStage[];
};

export const programmes: Programme[] = [
  {
    slug: "energy",
    code: "EMS",
    short: "Energy",
    title: "Energy management systems",
    image: "/images/courses/programme-energy.jpg",
    heroImage: "/images/programmes/hero-energy.jpg",
    summary:
      "Take a facility from a utility-bill audit through baseline analysis, solution design, and a client recommendation pack.",
    stages: [
      {
        number: "01",
        title: "Energy audit",
        body: "Facility profile, utility bills, site assessment, and meter inventory.",
      },
      {
        number: "02",
        title: "Baseline analysis",
        body: "Load profiles, end-use review, demand and efficiency, then the analysis run.",
      },
      {
        number: "03",
        title: "Solution design",
        body: "Solar, storage, generator, hybrid, metering, and controls options.",
      },
      {
        number: "04",
        title: "Recommendations",
        body: "Prioritised actions, assumptions, ROI scenarios, and commissioning checklist.",
      },
    ],
  },
  {
    slug: "buildings",
    code: "BMS",
    short: "Buildings",
    title: "Building management systems",
    image: "/images/courses/programme-buildings.jpg",
    heroImage: "/images/programmes/hero-buildings.jpg",
    summary:
      "Survey a building, design MEP and BMS, prove controls, and hand over a commissioned pack.",
    stages: [
      {
        number: "01",
        title: "Building survey",
        body: "Client brief, site profile, needs, asset register, and drawing upload.",
      },
      {
        number: "02",
        title: "MEP and BMS design",
        body: "HVAC, electrical, plumbing, fire, and building-management layout.",
      },
      {
        number: "03",
        title: "Controls validation",
        body: "Network, PLC, and pass or fail tests before the system goes live.",
      },
      {
        number: "04",
        title: "Handover",
        body: "Commissioning checklist, performance findings, and the handover pack.",
      },
    ],
  },
  {
    slug: "farms",
    code: "FMS",
    short: "Farms",
    title: "Farm management systems",
    image: "/images/courses/programme-farms.jpg",
    heroImage: "/images/programmes/hero-farms.jpg",
    summary:
      "Capture the farm brief, assess production, design precision systems, and agree a phased roadmap.",
    stages: [
      {
        number: "01",
        title: "Farm brief",
        body: "Baseline, site map, and the assets already on the ground.",
      },
      {
        number: "02",
        title: "Production assessment",
        body: "What the farm produces, where losses sit, and what to measure next.",
      },
      {
        number: "03",
        title: "Precision design",
        body: "GPS, sensors, drones, connectivity, automation, and controls.",
      },
      {
        number: "04",
        title: "Roadmap",
        body: "Advisory report, phases, and the assumptions the plan rests on.",
      },
    ],
  },
];

export function getProgramme(slug: string) {
  return programmes.find((programme) => programme.slug === slug);
}

export const aboutContent = {
  eyebrow: "IntelliAfrica Academy",
  title: "Training for buildings, farms, and energy",
  intro:
    "IntelliAfrica Academy is based in Midrand, South Africa. We teach people to take a client from a brief through design, commissioning, and handover on building, farm, and energy management systems.",
  sections: [
    {
      title: "Who we are",
      body: "A training academy with a practical consulting method. Learners work the same four-stage job used on client projects, not a vendor certification chart.",
    },
    {
      title: "What we teach",
      body: "Three programmes: energy management systems, building management systems, and farm management systems. Each programme has 21 modules. Duration and fees are confirmed when a cohort is scheduled.",
    },
    {
      title: "How to enquire",
      body: "Use the contact form for a class, a corporate cohort, or a consulting conversation. The academy records the request and follows up.",
    },
  ],
};
