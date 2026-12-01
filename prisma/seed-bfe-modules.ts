import { PrismaClient } from "@prisma/client";

type ModuleSeed = {
  slug: string;
  title: string;
  outcome: string;
  programme: "energy" | "buildings" | "farms";
  stage: string;
};

const PROGRAMME_IMAGES: Record<ModuleSeed["programme"], string> = {
  energy: "/images/courses/programme-energy.jpg",
  buildings: "/images/courses/programme-buildings.jpg",
  farms: "/images/courses/programme-farms.jpg",
};

export const MODULES: ModuleSeed[] = [
  {
    slug: "introduction-to-energy-management-systems",
    title: "Introduction to Energy Management Systems",
    outcome: "EMS concepts, components and applications in buildings and farms.",
    programme: "energy",
    stage: "energy-audit",
  },
  {
    slug: "energy-fundamentals-tariffs-and-utility-bills",
    title: "Energy Fundamentals, Units, Tariffs and Utility Bills",
    outcome: "Energy measurements, electricity tariffs, billing and cost drivers.",
    programme: "energy",
    stage: "energy-audit",
  },
  {
    slug: "energy-auditing-and-consumption-baselines",
    title: "Energy Auditing and Consumption Baselines",
    outcome: "Conducting energy audits, identifying energy uses and establishing performance baselines.",
    programme: "energy",
    stage: "energy-audit",
  },
  {
    slug: "electrical-distribution-safety-and-power-quality",
    title: "Electrical Distribution, Safety and Power Quality",
    outcome: "Electrical supply, distribution, protection, power factor and common power-quality issues.",
    programme: "energy",
    stage: "energy-audit",
  },
  {
    slug: "energy-metering-sensors-and-data-acquisition",
    title: "Energy Metering, Sensors and Data Acquisition",
    outcome: "Selecting and installing meters, sensors and communication equipment for energy monitoring.",
    programme: "energy",
    stage: "energy-audit",
  },
  {
    slug: "load-profiling-and-demand-side-management",
    title: "Load Profiling and Demand-Side Management",
    outcome: "Analysing energy demand, reducing peak loads and shifting energy use.",
    programme: "energy",
    stage: "baseline-analysis",
  },
  {
    slug: "building-energy-efficiency",
    title: "Building Energy Efficiency",
    outcome: "Energy-saving strategies for HVAC, lighting, lifts, pumps and other building services.",
    programme: "energy",
    stage: "baseline-analysis",
  },
  {
    slug: "farm-energy-systems-and-efficient-operations",
    title: "Farm Energy Systems and Efficient Operations",
    outcome: "Managing energy for irrigation, greenhouses, cold storage, livestock facilities and farm machinery.",
    programme: "energy",
    stage: "baseline-analysis",
  },
  {
    slug: "energy-efficient-motors-pumps-and-drives",
    title: "Energy-Efficient Motors, Pumps and Drives",
    outcome: "Selecting and managing motors, variable-speed drives and pumping systems.",
    programme: "energy",
    stage: "baseline-analysis",
  },
  {
    slug: "renewable-energy-technologies",
    title: "Renewable Energy Technologies",
    outcome: "Solar PV, wind and biogas applications for buildings and farms.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "battery-storage-backup-power-and-energy-resilience",
    title: "Battery Storage, Backup Power and Energy Resilience",
    outcome: "Battery systems, generators, backup planning and energy storage management.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "grid-connected-hybrid-and-microgrid-systems",
    title: "Grid-Connected, Hybrid and Microgrid Systems",
    outcome: "Integrating utility supply, renewable generation, storage and backup systems.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "iot-for-energy-monitoring-and-control",
    title: "IoT for Energy Monitoring and Control",
    outcome: "Connecting energy assets and collecting data for remote monitoring and control.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "plc-and-scada-for-energy-automation",
    title: "PLC and SCADA for Energy Automation",
    outcome: "Using industrial controllers and SCADA systems to monitor and automate energy equipment.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "building-energy-management-and-bms-integration",
    title: "Building Energy Management and BMS Integration",
    outcome: "Coordinating HVAC, lighting and other building systems with energy monitoring and control.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "farm-energy-management-and-fms-integration",
    title: "Farm Energy Management and FMS Integration",
    outcome: "Connecting energy data and controls with farm operations, irrigation and production systems.",
    programme: "energy",
    stage: "solution-design",
  },
  {
    slug: "ems-software-dashboards-and-data-analytics",
    title: "EMS Software, Dashboards and Data Analytics",
    outcome: "Creating dashboards, analysing energy performance and identifying inefficiencies.",
    programme: "energy",
    stage: "recommendations",
  },
  {
    slug: "energy-optimisation-forecasting-and-predictive-maintenance",
    title: "Energy Optimisation, Forecasting and Predictive Maintenance",
    outcome: "Using data to improve energy use, anticipate demand and detect equipment problems.",
    programme: "energy",
    stage: "recommendations",
  },
  {
    slug: "energy-costs-project-appraisal-and-return-on-investment",
    title: "Energy Costs, Project Appraisal and Return on Investment",
    outcome: "Comparing energy-saving projects using costs, savings, payback and lifecycle value.",
    programme: "energy",
    stage: "recommendations",
  },
  {
    slug: "ems-cybersecurity-commissioning-and-maintenance",
    title: "EMS Cybersecurity, Commissioning and Maintenance",
    outcome: "Securing, testing, commissioning and maintaining energy monitoring and control systems.",
    programme: "energy",
    stage: "recommendations",
  },
  {
    slug: "ems-design-project-buildings-farms-or-integrated-sites",
    title: "EMS Design Project: Buildings, Farms or Integrated Sites",
    outcome: "Develop a practical EMS plan, including monitoring, automation, renewable energy and expected savings.",
    programme: "energy",
    stage: "recommendations",
  },
  {
    slug: "introduction-to-building-management-system",
    title: "Introduction to Building Management System",
    outcome: "Describe BMS components and how a building survey becomes a managed system.",
    programme: "buildings",
    stage: "building-survey",
  },
  {
    slug: "microsoft-excel-bfe",
    title: "Microsoft Excel BFE (Building, Farm, Energy Management System)",
    outcome: "Build spreadsheets for asset registers, utility bills, and client reporting.",
    programme: "buildings",
    stage: "building-survey",
  },
  {
    slug: "autocad-basic-with-building-management-used-case",
    title: "AutoCAD Basic with Building Management Used Case",
    outcome: "Draft and mark up building drawings used in a client brief and survey pack.",
    programme: "buildings",
    stage: "building-survey",
  },
  {
    slug: "revit-mep",
    title: "Revit MEP (Mechanical, Electrical, and Plumbing)",
    outcome: "Model mechanical, electrical, and plumbing services for a BMS design.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "revit-architecture",
    title: "Revit Architecture",
    outcome: "Produce architectural context that MEP and BMS layouts can sit inside.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "electrical-systems-design-for-buildings-and-farms",
    title: "Electrical Systems Design and Energy Management for Buildings and Farms",
    outcome: "Design electrical services and note energy loads for buildings and farms.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "fire-protection-systems",
    title: "Fire Protection Systems: Design, Installation and Maintenance",
    outcome: "Specify fire protection that a BMS can monitor and a handover pack can prove.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "hvac-systems-design-installation-operation-and-maintenance",
    title: "HVAC Systems: Design, Installation, Operation and Maintenance",
    outcome: "Design and operate HVAC so it can be controlled through the BMS.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "plumbing-and-water-systems",
    title: "Plumbing and Water Systems: Design, Installation and Maintenance",
    outcome: "Design plumbing and water services that coordinate with other MEP trades.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "mep-site-coordination-quality-control-and-troubleshooting",
    title: "MEP Site Coordination, Quality Control and Troubleshooting",
    outcome: "Coordinate MEP trades on site and record quality issues before controls testing.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "autocad-for-building-services",
    title: "AutoCAD for Building Services: 2D Drafting and 3D Modelling",
    outcome: "Draft building-services drawings that support the MEP and BMS design pack.",
    programme: "buildings",
    stage: "mep-bms-design",
  },
  {
    slug: "structure-building-cabling",
    title: "Structure Building Cabling",
    outcome: "Plan structured cabling that carries BMS, network, and control traffic.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "mep-communication-networks",
    title: "MEP Communication Networks: Standards, Protocols and Integration",
    outcome: "Select network standards and protocols so building controls can talk to each other.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "bms-scada-systems",
    title: "SCADA Systems: Configuration, Monitoring and Control",
    outcome: "Configure SCADA to monitor and control building plant before handover.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "bms-plc-programming-and-industrial-automation",
    title: "PLC Programming and Industrial Automation",
    outcome: "Write and test PLC logic used in building plant and automation.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "bms-iot-sensors",
    title: "IoT Sensors: Selection, Installation and Data Acquisition",
    outcome: "Select and install sensors that feed the BMS with usable data.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "iot-for-smart-buildings-farms-and-energy-systems",
    title: "Internet of Things (IoT) for Smart Buildings, Farms and Energy Systems",
    outcome: "Apply IoT patterns that connect buildings, farms, and energy assets.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "building-management-systems-controls-integration-and-operation",
    title: "Building Management Systems: Controls, Integration and Operation",
    outcome: "Operate a BMS, integrate subsystems, and record pass or fail control tests.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "embedded-systems-and-software-for-building-automation",
    title: "Embedded Systems and Software for Building Automation",
    outcome: "Explain embedded controllers used in building automation and how they are maintained.",
    programme: "buildings",
    stage: "controls-validation",
  },
  {
    slug: "integrated-mep-systems-coordination-commissioning-and-maintenance",
    title: "Integrated MEP Systems: Coordination, Commissioning and Maintenance",
    outcome: "Commission coordinated MEP systems and capture findings for the handover pack.",
    programme: "buildings",
    stage: "handover",
  },
  {
    slug: "building-energy-management-systems-monitoring-and-optimisation",
    title: "Building Energy Management Systems: Monitoring and Optimisation",
    outcome: "Monitor building energy after handover and record performance findings.",
    programme: "buildings",
    stage: "handover",
  },
  {
    slug: "introduction-to-farm-management-systems",
    title: "Introduction to Farm Management Systems and Smart Agriculture",
    outcome: "Describe FMS components and how a farm brief becomes a managed operation.",
    programme: "farms",
    stage: "farm-brief",
  },
  {
    slug: "farm-planning-digital-infrastructure-and-rural-connectivity",
    title: "Farm Planning, Digital Infrastructure and Rural Connectivity",
    outcome: "Plan farm digital infrastructure and connectivity from the client brief.",
    programme: "farms",
    stage: "farm-brief",
  },
  {
    slug: "farm-mapping-and-design-using-cad-and-gis",
    title: "Farm Mapping and Design Using CAD and GIS",
    outcome: "Produce a farm site map and asset layout using CAD and GIS methods.",
    programme: "farms",
    stage: "farm-brief",
  },
  {
    slug: "digital-farm-records-excel-and-management-reporting",
    title: "Digital Farm Records, Microsoft Excel and Management Reporting",
    outcome: "Keep digital farm records and reports that support the baseline pack.",
    programme: "farms",
    stage: "farm-brief",
  },
  {
    slug: "farm-infrastructure-design-coordination-and-maintenance",
    title: "Farm Infrastructure Design, Coordination and Maintenance",
    outcome: "Record existing farm infrastructure and the maintenance that a plan must cover.",
    programme: "farms",
    stage: "farm-brief",
  },
  {
    slug: "electrical-systems-and-renewable-energy-for-farms",
    title: "Electrical Systems and Renewable Energy for Farms",
    outcome: "Assess farm electrical supply and renewable options during production review.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "farm-water-systems-irrigation-and-drainage-management",
    title: "Farm Water Systems, Irrigation and Drainage Management",
    outcome: "Assess irrigation, drainage, and water systems against production needs.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "greenhouse-livestock-housing-and-environmental-control-systems",
    title: "Greenhouse, Livestock Housing and Environmental Control Systems",
    outcome: "Assess housing and environmental controls for crops and livestock.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "farm-safety-fire-prevention-and-emergency-systems",
    title: "Farm Safety, Fire Prevention and Emergency Systems",
    outcome: "Identify farm safety, fire, and emergency gaps that the plan must close.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "agricultural-machinery-equipment-and-automated-operations",
    title: "Agricultural Machinery, Equipment and Automated Operations",
    outcome: "Review machinery and automation already on the farm.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "precision-crop-production",
    title: "Precision Crop Production: Soil, Planting, Nutrients and Harvesting",
    outcome: "Assess crop production from soil through harvest and note where data is missing.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "precision-livestock-farming",
    title: "Precision Livestock Farming: Monitoring, Feeding and Welfare",
    outcome: "Assess livestock monitoring, feeding, and welfare as production cards.",
    programme: "farms",
    stage: "production-assessment",
  },
  {
    slug: "farm-communication-networks-and-data-standards",
    title: "Farm Communication Networks and Data Standards",
    outcome: "Specify farm networks and data standards for precision systems.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "fms-plc-programming-and-agricultural-automation",
    title: "PLC Programming and Agricultural Automation",
    outcome: "Apply PLC logic to irrigation, housing, and other farm automation.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "fms-scada-systems-for-farm-monitoring-and-control",
    title: "SCADA Systems for Farm Monitoring and Control",
    outcome: "Configure SCADA to watch farm processes and raise usable alarms.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "iot-sensors-for-soil-crops-livestock-and-farm-equipment",
    title: "IoT Sensors for Soil, Crops, Livestock and Farm Equipment",
    outcome: "Select sensors for soil, crops, livestock, and equipment.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "iot-applications-for-smart-and-connected-farms",
    title: "IoT Applications for Smart and Connected Farms",
    outcome: "Design connected-farm applications that use those sensors in the field.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "precision-agriculture-gps-drones-remote-sensing",
    title: "Precision Agriculture: GPS, Drones, Remote Sensing and Variable-Rate Systems",
    outcome: "Specify GPS, drones, and variable-rate tools for the precision design.",
    programme: "farms",
    stage: "precision-design",
  },
  {
    slug: "farm-energy-management-and-renewable-energy-optimisation",
    title: "Farm Energy Management and Renewable Energy Optimisation",
    outcome: "Recommend farm energy actions and assumptions for the advisory report.",
    programme: "farms",
    stage: "roadmap",
  },
  {
    slug: "farm-management-software-traceability-and-supply-chain-systems",
    title: "Farm Management Software, Traceability and Supply Chain Systems",
    outcome: "Recommend traceability and records that a phased farm roadmap can carry.",
    programme: "farms",
    stage: "roadmap",
  },
  {
    slug: "ai-analytics-digital-twins-and-cybersecurity-for-automated-farms",
    title: "AI, Data Analytics, Digital Twins and Cybersecurity for Automated Farms",
    outcome: "State analytics, twin, and security assumptions that belong in the handover roadmap.",
    programme: "farms",
    stage: "roadmap",
  },
];

const PROGRAMME_COURSES = [
  {
    slug: "energy-management-systems",
    programme: "energy" as const,
    title: "Energy management systems",
    summary:
      "Twenty-one modules from energy audit through baseline, solution design, and client recommendations.",
  },
  {
    slug: "building-management-systems",
    programme: "buildings" as const,
    title: "Building management systems",
    summary:
      "Twenty-one modules from building survey through MEP design, controls validation, and handover.",
  },
  {
    slug: "farm-management-systems",
    programme: "farms" as const,
    title: "Farm management systems",
    summary:
      "Twenty-one modules from farm brief through production assessment, precision design, and roadmap.",
  },
];

async function upsertCourse(
  prisma: PrismaClient,
  input: {
    slug: string;
    title: string;
    outcome: string;
    overview: string;
    categoryId: string;
    programmeId: string;
    programmeStageId: string | null;
    platform: "Module" | "Programme";
    sortOrder: number;
    moduleTitles: string[];
    image: string;
  },
) {
  const course = await prisma.course.upsert({
    where: { slug: input.slug },
    create: {
      slug: input.slug,
      title: input.title,
      shortDescription: input.outcome,
      description: input.outcome,
      overview: input.overview,
      image: input.image,
      categoryId: input.categoryId,
      programmeId: input.programmeId,
      programmeStageId: input.programmeStageId,
      published: true,
      sortOrder: input.sortOrder,
      learningOutcomes: [input.outcome],
      industryApplications: ["Buildings, farms, and energy sites"],
      requirements: ["Duration and fees are confirmed when a cohort is scheduled."],
      targetAudience: ["Consultants", "Technicians", "Site engineers"],
      level: "Practitioner",
      platform: input.platform,
      durationLabel: "Confirmed when a cohort is scheduled",
    },
    update: {
      title: input.title,
      shortDescription: input.outcome,
      description: input.outcome,
      overview: input.overview,
      image: input.image,
      categoryId: input.categoryId,
      programmeId: input.programmeId,
      programmeStageId: input.programmeStageId,
      published: true,
      sortOrder: input.sortOrder,
      learningOutcomes: [input.outcome],
      industryApplications: ["Buildings, farms, and energy sites"],
      requirements: ["Duration and fees are confirmed when a cohort is scheduled."],
      targetAudience: ["Consultants", "Technicians", "Site engineers"],
      level: "Practitioner",
      platform: input.platform,
      durationLabel: "Confirmed when a cohort is scheduled",
    },
  });

  if (input.moduleTitles.length > 0) {
    const existing = await prisma.module.findMany({
      where: { courseId: course.id },
      select: { id: true, title: true },
    });
    const byTitle = new Map(existing.map((row) => [row.title, row]));
    for (const [index, title] of input.moduleTitles.entries()) {
      const found = byTitle.get(title);
      if (found) {
        await prisma.module.update({
          where: { id: found.id },
          data: { sortOrder: index + 1 },
        });
        byTitle.delete(title);
      } else {
        await prisma.module.create({
          data: {
            courseId: course.id,
            title,
            sortOrder: index + 1,
          },
        });
      }
    }
  }

  return course;
}

export async function seedBfeModules(prisma: PrismaClient) {
  const programmes = await prisma.programme.findMany({
    include: { stages: true },
  });
  const categories = await prisma.courseCategory.findMany();

  const programmeBySlug = new Map(programmes.map((item) => [item.slug, item]));
  const categoryBySlug = new Map(categories.map((item) => [item.slug, item]));

  for (const item of PROGRAMME_COURSES) {
    const programme = programmeBySlug.get(item.programme);
    const category = categoryBySlug.get(item.programme);
    if (!programme || !category) {
      throw new Error(`Missing programme or category for ${item.programme}`);
    }
    const moduleTitles = MODULES.filter((module) => module.programme === item.programme).map(
      (module) => module.title,
    );
    await upsertCourse(prisma, {
      slug: item.slug,
      title: item.title,
      outcome: item.summary,
      overview: `${item.summary} Request a cohort for the full programme, or open a single module.`,
      categoryId: category.id,
      programmeId: programme.id,
      programmeStageId: null,
      platform: "Programme",
      sortOrder: programme.sortOrder,
      moduleTitles,
      image: PROGRAMME_IMAGES[item.programme],
    });
  }

  const counts = { energy: 0, buildings: 0, farms: 0 };
  for (const item of MODULES) {
    const programme = programmeBySlug.get(item.programme);
    const category = categoryBySlug.get(item.programme);
    const stage = programme?.stages.find((entry) => entry.slug === item.stage);
    if (!programme || !category || !stage) {
      throw new Error(`Missing mapping for ${item.slug}`);
    }
    counts[item.programme] += 1;
    await upsertCourse(prisma, {
      slug: item.slug,
      title: item.title,
      outcome: item.outcome,
      overview: `${item.outcome} This module sits in ${programme.title}, stage ${stage.number} ${stage.title}.`,
      categoryId: category.id,
      programmeId: programme.id,
      programmeStageId: stage.id,
      platform: "Module",
      sortOrder: programme.sortOrder * 100 + counts[item.programme],
      moduleTitles: [],
      image: `/images/courses/${item.slug}.jpg`,
    });
  }

  console.log(
    `Published ${MODULES.length} modules and ${PROGRAMME_COURSES.length} programme courses (energy ${counts.energy}, buildings ${counts.buildings}, farms ${counts.farms}).`,
  );
}

async function main() {
  const prisma = new PrismaClient();
  try {
    await seedBfeModules(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

const invokedDirectly = process.argv[1]?.includes("seed-bfe-modules");
if (invokedDirectly) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
