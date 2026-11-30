import { PrismaClient, type ProgrammeDomain } from "@prisma/client";

type StageSeed = {
  slug: string;
  number: string;
  title: string;
  summary: string;
  defaultChecklist: string[];
};

type ProgrammeSeed = {
  slug: string;
  code: string;
  domain: ProgrammeDomain;
  shortName: string;
  title: string;
  summary: string;
  sortOrder: number;
  stages: StageSeed[];
};

const PROGRAMMES: ProgrammeSeed[] = [
  {
    slug: "energy",
    code: "EMS",
    domain: "ENERGY",
    shortName: "Energy",
    title: "Energy management systems",
    summary:
      "Take a facility from a utility-bill audit through baseline analysis, solution design, and a client recommendation pack.",
    sortOrder: 1,
    stages: [
      {
        slug: "energy-audit",
        number: "01",
        title: "Energy audit",
        summary: "Facility profile, utility bills, site assessment, and meter inventory.",
        defaultChecklist: [
          "Facility profile captured",
          "Utility bills uploaded",
          "Site assessment recorded",
          "Meter inventory listed",
        ],
      },
      {
        slug: "baseline-analysis",
        number: "02",
        title: "Baseline analysis",
        summary: "Load profiles, end-use review, demand and efficiency, then the analysis run.",
        defaultChecklist: [
          "Load profiles reviewed",
          "End-use breakdown captured",
          "Demand and efficiency noted",
          "Baseline analysis run",
        ],
      },
      {
        slug: "solution-design",
        number: "03",
        title: "Solution design",
        summary: "Solar, storage, generator, hybrid, metering, and controls options.",
        defaultChecklist: [
          "Generation options selected",
          "Storage or hybrid noted",
          "Metering and IoT scoped",
          "Solution design saved",
        ],
      },
      {
        slug: "recommendations",
        number: "04",
        title: "Recommendations",
        summary: "Prioritised actions, assumptions, ROI scenarios, and commissioning checklist.",
        defaultChecklist: [
          "Actions prioritised",
          "Assumptions recorded",
          "ROI scenarios compared",
          "Commissioning checklist ready",
        ],
      },
    ],
  },
  {
    slug: "buildings",
    code: "BMS",
    domain: "BUILDINGS",
    shortName: "Buildings",
    title: "Building management systems",
    summary:
      "Survey a building, design MEP and BMS, prove controls, and hand over a commissioned pack.",
    sortOrder: 2,
    stages: [
      {
        slug: "building-survey",
        number: "01",
        title: "Building survey",
        summary: "Client brief, site profile, needs, asset register, and drawing upload.",
        defaultChecklist: [
          "Client brief captured",
          "Site profile recorded",
          "Needs listed",
          "Asset register started",
          "Drawings uploaded",
        ],
      },
      {
        slug: "mep-bms-design",
        number: "02",
        title: "MEP and BMS design",
        summary: "HVAC, electrical, plumbing, fire, and building-management layout.",
        defaultChecklist: [
          "HVAC design noted",
          "Electrical design noted",
          "Plumbing and fire noted",
          "BMS layout captured",
        ],
      },
      {
        slug: "controls-validation",
        number: "03",
        title: "Controls validation",
        summary: "Network, PLC, and pass or fail tests before the system goes live.",
        defaultChecklist: [
          "Network recorded",
          "PLC points listed",
          "Pass and fail tests run",
        ],
      },
      {
        slug: "handover",
        number: "04",
        title: "Handover",
        summary: "Commissioning checklist, performance findings, and the handover pack.",
        defaultChecklist: [
          "Commissioning checklist complete",
          "Performance findings recorded",
          "Handover pack prepared",
        ],
      },
    ],
  },
  {
    slug: "farms",
    code: "FMS",
    domain: "FARMS",
    shortName: "Farms",
    title: "Farm management systems",
    summary:
      "Capture the farm brief, assess production, design precision systems, and agree a phased roadmap.",
    sortOrder: 3,
    stages: [
      {
        slug: "farm-brief",
        number: "01",
        title: "Farm brief",
        summary: "Baseline, site map, and the assets already on the ground.",
        defaultChecklist: [
          "Farm brief captured",
          "Site map uploaded",
          "Existing assets ticked",
        ],
      },
      {
        slug: "production-assessment",
        number: "02",
        title: "Production assessment",
        summary: "What the farm produces, where losses sit, and what to measure next.",
        defaultChecklist: [
          "Production cards completed",
          "Losses noted",
          "Measurement gaps listed",
        ],
      },
      {
        slug: "precision-design",
        number: "03",
        title: "Precision design",
        summary: "GPS, sensors, drones, connectivity, automation, and controls.",
        defaultChecklist: [
          "GPS and sensors scoped",
          "Connectivity noted",
          "Automation and PLC scoped",
        ],
      },
      {
        slug: "roadmap",
        number: "04",
        title: "Roadmap",
        summary: "Advisory report, phases, and the assumptions the plan rests on.",
        defaultChecklist: [
          "Advisory report drafted",
          "Phases agreed",
          "Assumptions recorded",
        ],
      },
    ],
  },
];

export async function seedProgrammes(prisma: PrismaClient) {
  for (const programme of PROGRAMMES) {
    await prisma.courseCategory.upsert({
      where: { slug: programme.slug },
      create: {
        slug: programme.slug,
        name: programme.title,
        description: programme.summary,
        sortOrder: programme.sortOrder,
      },
      update: {
        name: programme.title,
        description: programme.summary,
        sortOrder: programme.sortOrder,
      },
    });

    const saved = await prisma.programme.upsert({
      where: { slug: programme.slug },
      create: {
        slug: programme.slug,
        code: programme.code,
        domain: programme.domain,
        shortName: programme.shortName,
        title: programme.title,
        summary: programme.summary,
        sortOrder: programme.sortOrder,
      },
      update: {
        code: programme.code,
        domain: programme.domain,
        shortName: programme.shortName,
        title: programme.title,
        summary: programme.summary,
        sortOrder: programme.sortOrder,
      },
    });

    for (const [index, stage] of programme.stages.entries()) {
      await prisma.programmeStage.upsert({
        where: {
          programmeId_slug: {
            programmeId: saved.id,
            slug: stage.slug,
          },
        },
        create: {
          programmeId: saved.id,
          slug: stage.slug,
          number: stage.number,
          title: stage.title,
          summary: stage.summary,
          sortOrder: index + 1,
          defaultChecklist: stage.defaultChecklist,
        },
        update: {
          number: stage.number,
          title: stage.title,
          summary: stage.summary,
          sortOrder: index + 1,
          defaultChecklist: stage.defaultChecklist,
        },
      });
    }
  }

  console.log(`Upserted ${PROGRAMMES.length} programmes and 12 stages.`);
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedProgrammes(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-programmes");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
