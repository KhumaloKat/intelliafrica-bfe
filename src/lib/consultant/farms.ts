export const FARM_ASSETS = [
  { key: "homestead", label: "Homestead / packhouse" },
  { key: "irrigation", label: "Irrigation" },
  { key: "store", label: "Store / silo" },
  { key: "livestock", label: "Livestock housing" },
  { key: "power", label: "On-site generation" },
  { key: "borehole", label: "Borehole / dam" },
] as const;

export type FarmAssetKey = (typeof FARM_ASSETS)[number]["key"];

export const PRECISION_OPTIONS = [
  { key: "gps", label: "GPS / guidance" },
  { key: "sensors", label: "Soil and climate sensors" },
  { key: "drones", label: "Drones" },
  { key: "plc", label: "PLC / controls" },
  { key: "connectivity", label: "Connectivity" },
  { key: "automation", label: "Irrigation automation" },
] as const;

export type PrecisionKey = (typeof PRECISION_OPTIONS)[number]["key"];

export type FarmBriefPayload = {
  name: string;
  hectares: number | "";
  enterprise: string;
  notes: string;
  assets: Record<FarmAssetKey, boolean>;
};

export type ProductionCard = {
  name: string;
  areaHa: number | "";
  yieldNote: string;
  losses: string;
};

export type FarmProductionPayload = {
  cards: ProductionCard[];
  gaps: string;
};

export type FarmPrecisionPayload = {
  components: Record<PrecisionKey, boolean>;
  notes: string;
};

export type FarmRoadmapPayload = {
  reportNotes: string;
  phases: { title: string; months: string; notes: string }[];
  assumptions: string[];
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function num(value: unknown, fallback: number | "" = ""): number | "" {
  if (value === "" || value === null || value === undefined) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export const emptyFarmBrief = (): FarmBriefPayload => ({
  name: "",
  hectares: "",
  enterprise: "",
  notes: "",
  assets: {
    homestead: false,
    irrigation: false,
    store: false,
    livestock: false,
    power: false,
    borehole: false,
  },
});

export const emptyFarmProduction = (): FarmProductionPayload => ({
  cards: [{ name: "", areaHa: "", yieldNote: "", losses: "" }],
  gaps: "",
});

export const emptyFarmPrecision = (): FarmPrecisionPayload => ({
  components: {
    gps: false,
    sensors: false,
    drones: false,
    plc: false,
    connectivity: false,
    automation: false,
  },
  notes: "",
});

export const emptyFarmRoadmap = (): FarmRoadmapPayload => ({
  reportNotes: "",
  phases: [{ title: "", months: "", notes: "" }],
  assumptions: [""],
});

export function midrandFarmSample() {
  return {
    brief: {
      name: "Klipfontein mixed farm",
      hectares: 86,
      enterprise: "Vegetables, pasture, small beef herd",
      notes:
        "Municipal-adjacent land used as a demonstration site for the Civic Centre kitchen garden programme. Centre pivot on the north block, earth dam, and a diesel pump.",
      assets: {
        homestead: true,
        irrigation: true,
        store: true,
        livestock: true,
        power: false,
        borehole: true,
      },
    } satisfies FarmBriefPayload,
    production: {
      cards: [
        {
          name: "Leafy greens",
          areaHa: 12,
          yieldNote: "Seasonal, sold to the civic kitchen",
          losses: "Heat stress and uneven irrigation on the west bay.",
        },
        {
          name: "Pasture",
          areaHa: 48,
          yieldNote: "Beef finishing",
          losses: "No soil moisture data; over-watering after storms.",
        },
        {
          name: "Beef herd",
          areaHa: 26,
          yieldNote: "42 head",
          losses: "Water troughs run dry when the diesel pump is off.",
        },
      ],
      gaps: "No weather station. Pivot hours are written in a book. No livestock water meter.",
    } satisfies FarmProductionPayload,
    precision: {
      components: {
        gps: true,
        sensors: true,
        drones: false,
        plc: true,
        connectivity: true,
        automation: true,
      },
      notes:
        "Soil moisture on the pivot, GSM to the packhouse, and a small PLC to start the pump from trough level. Drone scouting can wait until year two.",
    } satisfies FarmPrecisionPayload,
    roadmap: {
      reportNotes:
        "Phase the farm the same way as the civic energy job: measure first, automate water, then look at solar pumping.",
      phases: [
        { title: "Baseline and meters", months: "0-3", notes: "Weather, soil, pump hours." },
        { title: "Irrigation automation", months: "3-9", notes: "PLC, trough level, pivot scheduling." },
        { title: "Solar pumping", months: "9-18", notes: "Once the energy audit on the civic campus is handed over." },
      ],
      assumptions: [
        "GSM coverage holds at the dam.",
        "The municipal kitchen offtake stays in place.",
        "Diesel pump can be VSD-retrofitted.",
      ],
    } satisfies FarmRoadmapPayload,
  };
}

export const sampleFarmMapSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
  <rect width="640" height="360" fill="#e7f0d8"/>
  <text x="16" y="24" font-family="Segoe UI,sans-serif" font-size="14" fill="#0f3d2e">Klipfontein mixed farm — schematic site map (not live GIS)</text>
  <rect x="24" y="40" width="260" height="180" fill="#c8dd9a" stroke="#3d5a1f"/>
  <text x="36" y="62" font-size="13">North pivot / greens</text>
  <rect x="300" y="40" width="310" height="220" fill="#d7e6b0" stroke="#3d5a1f"/>
  <text x="312" y="62" font-size="13">Pasture</text>
  <ellipse cx="140" cy="280" rx="70" ry="36" fill="#8ec8d8" stroke="#246"/>
  <text x="112" y="284" font-size="12">Dam</text>
  <rect x="430" y="270" width="150" height="60" fill="#efe6d2" stroke="#864"/>
  <text x="442" y="304" font-size="12">Packhouse</text>
  <rect x="250" y="250" width="90" height="70" fill="#e4d0b0" stroke="#864"/>
  <text x="258" y="288" font-size="12">Kraal</text>
</svg>
`;

export function parseFarmBrief(raw: unknown): FarmBriefPayload {
  const base = emptyFarmBrief();
  if (!isRecord(raw)) return base;
  const assets = isRecord(raw.assets) ? raw.assets : {};
  return {
    name: String(raw.name ?? ""),
    hectares: num(raw.hectares),
    enterprise: String(raw.enterprise ?? ""),
    notes: String(raw.notes ?? ""),
    assets: {
      homestead: Boolean(assets.homestead),
      irrigation: Boolean(assets.irrigation),
      store: Boolean(assets.store),
      livestock: Boolean(assets.livestock),
      power: Boolean(assets.power),
      borehole: Boolean(assets.borehole),
    },
  };
}

export function parseFarmProduction(raw: unknown): FarmProductionPayload {
  const base = emptyFarmProduction();
  if (!isRecord(raw)) return base;
  return {
    cards:
      Array.isArray(raw.cards) && raw.cards.length
        ? raw.cards.filter(isRecord).map((item) => ({
            name: String(item.name ?? ""),
            areaHa: num(item.areaHa),
            yieldNote: String(item.yieldNote ?? ""),
            losses: String(item.losses ?? ""),
          }))
        : base.cards,
    gaps: String(raw.gaps ?? ""),
  };
}

export function parseFarmPrecision(raw: unknown): FarmPrecisionPayload {
  const base = emptyFarmPrecision();
  if (!isRecord(raw)) return base;
  const components = isRecord(raw.components) ? raw.components : {};
  return {
    components: {
      gps: Boolean(components.gps),
      sensors: Boolean(components.sensors),
      drones: Boolean(components.drones),
      plc: Boolean(components.plc),
      connectivity: Boolean(components.connectivity),
      automation: Boolean(components.automation),
    },
    notes: String(raw.notes ?? ""),
  };
}

export function parseFarmRoadmap(raw: unknown): FarmRoadmapPayload {
  const base = emptyFarmRoadmap();
  if (!isRecord(raw)) return base;
  return {
    reportNotes: String(raw.reportNotes ?? ""),
    phases:
      Array.isArray(raw.phases) && raw.phases.length
        ? raw.phases.filter(isRecord).map((item) => ({
            title: String(item.title ?? ""),
            months: String(item.months ?? ""),
            notes: String(item.notes ?? ""),
          }))
        : base.phases,
    assumptions:
      Array.isArray(raw.assumptions) && raw.assumptions.length
        ? raw.assumptions.map((item) => String(item ?? ""))
        : base.assumptions,
  };
}

export function farmBriefChecklist(brief: FarmBriefPayload, mapCount: number) {
  return {
    "Farm brief captured": Boolean(brief.name.trim() && brief.notes.trim()),
    "Site map uploaded": mapCount > 0,
    "Existing assets ticked": Object.values(brief.assets).some(Boolean),
  };
}

export function farmProductionChecklist(production: FarmProductionPayload) {
  return {
    "Production cards completed": production.cards.some((card) => card.name.trim()),
    "Losses noted": production.cards.some((card) => card.losses.trim()),
    "Measurement gaps listed": Boolean(production.gaps.trim()),
  };
}

export function farmPrecisionChecklist(precision: FarmPrecisionPayload) {
  return {
    "GPS and sensors scoped": precision.components.gps || precision.components.sensors,
    "Connectivity noted": precision.components.connectivity,
    "Automation and PLC scoped": precision.components.automation || precision.components.plc,
  };
}

export function farmRoadmapChecklist(roadmap: FarmRoadmapPayload) {
  return {
    "Advisory report drafted": Boolean(roadmap.reportNotes.trim()),
    "Phases agreed": roadmap.phases.some((phase) => phase.title.trim()),
    "Assumptions recorded": roadmap.assumptions.some((item) => item.trim()),
  };
}
