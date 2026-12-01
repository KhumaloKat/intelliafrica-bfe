import { PrismaClient } from "@prisma/client";
import { MODULES } from "./seed-bfe-modules";

const STAGE_WORKSPACE: Record<string, { domain: string; stage: string; screen: string }> = {
  "energy-audit": {
    domain: "energy",
    stage: "01 Energy audit",
    screen: "facility profile, utility bills, site assessment, and meter inventory",
  },
  "baseline-analysis": {
    domain: "energy",
    stage: "02 Baseline analysis",
    screen: "load profiles, end-use review, and the demand chart",
  },
  "solution-design": {
    domain: "energy",
    stage: "03 Solution design",
    screen: "solar, storage, generator, hybrid, metering, and controls options",
  },
  recommendations: {
    domain: "energy",
    stage: "04 Recommendations",
    screen: "prioritised actions, ROI scenarios, and the client report",
  },
  "building-survey": {
    domain: "buildings",
    stage: "01 Building survey",
    screen: "client brief, site profile, needs, asset register, and drawing upload",
  },
  "mep-bms-design": {
    domain: "buildings",
    stage: "02 MEP and BMS design",
    screen: "HVAC, electrical, plumbing, fire, BMS notes, and the plan canvas",
  },
  "controls-validation": {
    domain: "buildings",
    stage: "03 Controls validation",
    screen: "network, PLC points, and pass or fail tests",
  },
  handover: {
    domain: "buildings",
    stage: "04 Handover",
    screen: "commissioning checklist, performance findings, and the handover pack",
  },
  "farm-brief": {
    domain: "farms",
    stage: "01 Farm brief",
    screen: "farm baseline, schematic site map, and asset ticks",
  },
  "production-assessment": {
    domain: "farms",
    stage: "02 Production assessment",
    screen: "production cards, losses, and measurement gaps",
  },
  "precision-design": {
    domain: "farms",
    stage: "03 Precision design",
    screen: "GPS, sensors, drones, PLC, connectivity, and automation",
  },
  roadmap: {
    domain: "farms",
    stage: "04 Roadmap",
    screen: "advisory report, phases, and assumption cards",
  },
};

function lessonCopy(outcome: string, stageSlug: string | null) {
  const guide = stageSlug ? STAGE_WORKSPACE[stageSlug] : null;
  const apply = guide
    ? `Open the consultant workspace at /consultant/${guide.domain} and complete ${guide.stage}: ${guide.screen}. Record the work there. This site does not talk to live meters, PLC, SCADA, Revit, or GIS.`
    : "Open the consultant workspace for the matching programme and record the job on the four-stage board.";
  return {
    description: outcome,
    content: `${outcome}\n\n${apply}\n\nWhen the reading is done, mark this lesson complete. Cohort video or PDF slides can replace this brief later without changing the player.`,
  };
}

async function upsertFirstLesson(
  prisma: PrismaClient,
  moduleId: string,
  title: string,
  outcome: string,
  stageSlug: string | null,
) {
  const copy = lessonCopy(outcome, stageSlug);
  const existing = await prisma.lesson.findFirst({
    where: { moduleId },
    orderBy: { sortOrder: "asc" },
    select: { id: true },
  });
  const data = {
    title,
    description: copy.description,
    content: copy.content,
    mediaType: "VIDEO" as const,
    videoUrl: null,
    pdfUrl: null,
    pdfPageCount: null,
    sortOrder: 1,
    published: true,
  };
  if (existing) {
    await prisma.lesson.update({ where: { id: existing.id }, data });
    return;
  }
  await prisma.lesson.create({
    data: { moduleId, ...data },
  });
}

export async function seedBfeLessons(prisma: PrismaClient) {
  const stageByModuleTitle = new Map(MODULES.map((item) => [item.title, item.stage]));
  const courses = await prisma.course.findMany({
    where: { programmeId: { not: null }, published: true },
    include: {
      programmeStage: { select: { slug: true } },
      modules: { orderBy: { sortOrder: "asc" } },
    },
  });

  let lessons = 0;
  for (const course of courses) {
    let modules = course.modules;
    if (modules.length === 0) {
      const created = await prisma.module.create({
        data: {
          courseId: course.id,
          title: course.title,
          description: course.shortDescription,
          sortOrder: 1,
        },
      });
      modules = [created];
    }

    for (const module of modules) {
      const moduleSeed = MODULES.find((item) => item.title === module.title);
      const stageSlug =
        course.programmeStage?.slug ??
        moduleSeed?.stage ??
        stageByModuleTitle.get(module.title) ??
        null;
      await upsertFirstLesson(
        prisma,
        module.id,
        "Studio brief",
        moduleSeed?.outcome ?? course.shortDescription,
        stageSlug,
      );
      lessons += 1;
    }
  }

  console.log(`Published studio-brief lessons on ${lessons} BFE modules.`);
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedBfeLessons(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-bfe-lessons");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
