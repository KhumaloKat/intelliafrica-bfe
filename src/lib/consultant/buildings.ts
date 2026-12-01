export const BUILDING_LAYERS = [
  { key: "architecture", label: "Architecture" },
  { key: "hvac", label: "HVAC" },
  { key: "electrical", label: "Electrical" },
  { key: "plumbing", label: "Plumbing" },
  { key: "fire", label: "Fire" },
  { key: "bms", label: "BMS" },
] as const;

export type BuildingLayerKey = (typeof BUILDING_LAYERS)[number]["key"];

export type BuildingAsset = {
  name: string;
  system: string;
  condition: string;
  notes: string;
};

export type BuildingSurveyPayload = {
  brief: string;
  occupancy: string;
  site: {
    name: string;
    address: string;
    floors: number | "";
    floorAreaM2: number | "";
    yearBuilt: number | "";
  };
  needs: string[];
  assets: BuildingAsset[];
};

export type BuildingDesignPayload = {
  hvac: string;
  electrical: string;
  plumbing: string;
  fire: string;
  bms: string;
  layers: Record<BuildingLayerKey, boolean>;
};

export type BuildingTest = {
  name: string;
  result: "pass" | "fail" | "pending";
  notes: string;
};

export type BuildingControlsPayload = {
  network: string;
  scada: string;
  plcPoints: { tag: string; description: string }[];
  tests: BuildingTest[];
};

export type BuildingHandoverPayload = {
  commissioning: { label: string; done: boolean }[];
  findings: string;
  notes: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function num(value: unknown, fallback: number | "" = ""): number | "" {
  if (value === "" || value === null || value === undefined) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export const emptyBuildingSurvey = (): BuildingSurveyPayload => ({
  brief: "",
  occupancy: "",
  site: { name: "", address: "", floors: "", floorAreaM2: "", yearBuilt: "" },
  needs: [""],
  assets: [{ name: "", system: "HVAC", condition: "Unknown", notes: "" }],
});

export const emptyBuildingDesign = (): BuildingDesignPayload => ({
  hvac: "",
  electrical: "",
  plumbing: "",
  fire: "",
  bms: "",
  layers: {
    architecture: true,
    hvac: true,
    electrical: true,
    plumbing: false,
    fire: false,
    bms: true,
  },
});

export const emptyBuildingControls = (): BuildingControlsPayload => ({
  network: "",
  scada: "",
  plcPoints: [{ tag: "", description: "" }],
  tests: [
    { name: "Point-to-point I/O", result: "pending", notes: "" },
    { name: "Network failover", result: "pending", notes: "" },
    { name: "Alarm to BMS", result: "pending", notes: "" },
  ],
});

export const emptyBuildingHandover = (): BuildingHandoverPayload => ({
  commissioning: [
    { label: "HVAC sequences proven", done: false },
    { label: "Electrical boards labelled", done: false },
    { label: "Fire interfaces tested", done: false },
    { label: "BMS graphics signed", done: false },
  ],
  findings: "",
  notes: "",
});

export function midrandBuildingSample() {
  return {
    survey: {
      brief:
        "City of Johannesburg civic campus. Replace ageing pneumatic HVAC controls with a BMS, keep the existing LV board, and prepare the roof for PV later.",
      occupancy: "Weekdays 07:00-18:00, council sittings until 21:00.",
      site: {
        name: "Midrand Civic Centre",
        address: "New Road, Midrand",
        floors: 4,
        floorAreaM2: 8400,
        yearBuilt: 1998,
      },
      needs: [
        "Occupancy-based HVAC on office floors",
        "Metered incoming power and HVAC",
        "Fire overlay on the BMS",
        "Graphics the facilities team can run",
      ],
      assets: [
        { name: "Air-cooled chillers x2", system: "HVAC", condition: "Fair", notes: "1998, R134a" },
        { name: "Main LV board", system: "Electrical", condition: "Good", notes: "400 A incomer" },
        { name: "Domestic booster set", system: "Plumbing", condition: "Fair", notes: "Plant room" },
        { name: "Fire pump", system: "Fire", condition: "Good", notes: "Diesel, annual test" },
        { name: "Standalone DDC panels", system: "BMS", condition: "Poor", notes: "No graphics" },
      ],
    } satisfies BuildingSurveyPayload,
    design: {
      hvac: "Variable-speed pumps, new CHW valves, CO2 on the council chamber, night setback on offices.",
      electrical: "Keep the LV board. Add sub-meters on HVAC, lighting, and the generator.",
      plumbing: "Leak detection on the booster and a BMS alarm on low pressure.",
      fire: "Monitor pump run, fuel, and valve tamper. No change to detection.",
      bms: "IP BMS with floor controllers, a graphics PC in facilities, and a trend historian.",
      layers: {
        architecture: true,
        hvac: true,
        electrical: true,
        plumbing: true,
        fire: true,
        bms: true,
      },
    } satisfies BuildingDesignPayload,
    controls: {
      network: "Star Ethernet from the LV room switch to floor controllers. VLAN 40 for BMS.",
      scada: "No plant SCADA. Alarms stay on the BMS. Generator ATS status is a dry contact.",
      plcPoints: [
        { tag: "CH-1.RUN", description: "Chiller 1 run" },
        { tag: "CH-2.RUN", description: "Chiller 2 run" },
        { tag: "PCHW.VSD", description: "Primary CHW pump speed" },
        { tag: "GEN.ATS", description: "Generator on load" },
        { tag: "FP.RUN", description: "Fire pump run" },
      ],
      tests: [
        { name: "Point-to-point I/O", result: "pass", notes: "All mapped tags live." },
        { name: "Network failover", result: "pass", notes: "Controller holds last command." },
        { name: "Alarm to BMS", result: "fail", notes: "Fire pump alarm not yet on graphics." },
      ],
    } satisfies BuildingControlsPayload,
    handover: {
      commissioning: [
        { label: "HVAC sequences proven", done: true },
        { label: "Electrical boards labelled", done: true },
        { label: "Fire interfaces tested", done: false },
        { label: "BMS graphics signed", done: false },
      ],
      findings:
        "Office floors hold 22 C. Chamber overshoots after sittings. Fire pump alarm still a punch item.",
      notes: "Hand over graphics, as-built points list, and the open fire-interface item.",
    } satisfies BuildingHandoverPayload,
  };
}

export const sampleBuildingDrawingSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">
  <rect width="640" height="360" fill="#f4f8f5"/>
  <rect x="40" y="40" width="560" height="280" fill="#fff" stroke="#0f3d2e" stroke-width="3"/>
  <text x="56" y="28" font-family="Segoe UI,sans-serif" font-size="14" fill="#0f3d2e">Midrand Civic Centre — ground floor schematic (not Revit)</text>
  <rect x="60" y="70" width="240" height="140" fill="#e8f5ee" stroke="#1f8a4d"/>
  <text x="72" y="94" font-size="13" fill="#0f3d2e">Offices</text>
  <rect x="330" y="70" width="240" height="140" fill="#eef2f8" stroke="#345"/>
  <text x="342" y="94" font-size="13" fill="#0f3d2e">Council chamber</text>
  <rect x="60" y="230" width="160" height="70" fill="#f7eee0" stroke="#a36"/>
  <text x="72" y="254" font-size="13">Plant</text>
  <rect x="240" y="230" width="160" height="70" fill="#eee" stroke="#555"/>
  <text x="252" y="254" font-size="13">LV / BMS</text>
  <rect x="420" y="230" width="150" height="70" fill="#e8eefc" stroke="#246"/>
  <text x="432" y="254" font-size="13">Entry hall</text>
</svg>
`;

export function parseBuildingSurvey(raw: unknown): BuildingSurveyPayload {
  const base = emptyBuildingSurvey();
  if (!isRecord(raw)) return base;
  const site = isRecord(raw.site) ? raw.site : {};
  return {
    brief: String(raw.brief ?? ""),
    occupancy: String(raw.occupancy ?? ""),
    site: {
      name: String(site.name ?? ""),
      address: String(site.address ?? ""),
      floors: num(site.floors),
      floorAreaM2: num(site.floorAreaM2),
      yearBuilt: num(site.yearBuilt),
    },
    needs: Array.isArray(raw.needs) && raw.needs.length ? raw.needs.map((item) => String(item ?? "")) : base.needs,
    assets:
      Array.isArray(raw.assets) && raw.assets.length
        ? raw.assets.filter(isRecord).map((item) => ({
            name: String(item.name ?? ""),
            system: String(item.system ?? ""),
            condition: String(item.condition ?? ""),
            notes: String(item.notes ?? ""),
          }))
        : base.assets,
  };
}

export function parseBuildingDesign(raw: unknown): BuildingDesignPayload {
  const base = emptyBuildingDesign();
  if (!isRecord(raw)) return base;
  const layers = isRecord(raw.layers) ? raw.layers : {};
  return {
    hvac: String(raw.hvac ?? ""),
    electrical: String(raw.electrical ?? ""),
    plumbing: String(raw.plumbing ?? ""),
    fire: String(raw.fire ?? ""),
    bms: String(raw.bms ?? ""),
    layers: {
      architecture: layers.architecture !== false,
      hvac: Boolean(layers.hvac),
      electrical: Boolean(layers.electrical),
      plumbing: Boolean(layers.plumbing),
      fire: Boolean(layers.fire),
      bms: Boolean(layers.bms),
    },
  };
}

export function parseBuildingControls(raw: unknown): BuildingControlsPayload {
  const base = emptyBuildingControls();
  if (!isRecord(raw)) return base;
  return {
    network: String(raw.network ?? ""),
    scada: String(raw.scada ?? ""),
    plcPoints:
      Array.isArray(raw.plcPoints) && raw.plcPoints.length
        ? raw.plcPoints.filter(isRecord).map((item) => ({
            tag: String(item.tag ?? ""),
            description: String(item.description ?? ""),
          }))
        : base.plcPoints,
    tests:
      Array.isArray(raw.tests) && raw.tests.length
        ? raw.tests.filter(isRecord).map((item) => ({
            name: String(item.name ?? ""),
            result: item.result === "pass" || item.result === "fail" ? item.result : "pending",
            notes: String(item.notes ?? ""),
          }))
        : base.tests,
  };
}

export function parseBuildingHandover(raw: unknown): BuildingHandoverPayload {
  const base = emptyBuildingHandover();
  if (!isRecord(raw)) return base;
  return {
    commissioning:
      Array.isArray(raw.commissioning) && raw.commissioning.length
        ? raw.commissioning.filter(isRecord).map((item) => ({
            label: String(item.label ?? ""),
            done: Boolean(item.done),
          }))
        : base.commissioning,
    findings: String(raw.findings ?? ""),
    notes: String(raw.notes ?? ""),
  };
}

export function surveyChecklistState(survey: BuildingSurveyPayload, drawingCount: number) {
  return {
    "Client brief captured": survey.brief.trim().length > 20,
    "Site profile recorded": Boolean(survey.site.name.trim() && survey.site.floorAreaM2 !== ""),
    "Needs listed": survey.needs.some((item) => item.trim()),
    "Asset register started": survey.assets.some((item) => item.name.trim()),
    "Drawings uploaded": drawingCount > 0,
  };
}

export function designChecklistState(design: BuildingDesignPayload) {
  return {
    "HVAC design noted": Boolean(design.hvac.trim()),
    "Electrical design noted": Boolean(design.electrical.trim()),
    "Plumbing and fire noted": Boolean(design.plumbing.trim() || design.fire.trim()),
    "BMS layout captured": Boolean(design.bms.trim()),
  };
}

export function controlsChecklistState(controls: BuildingControlsPayload) {
  return {
    "Network recorded": Boolean(controls.network.trim()),
    "PLC points listed": controls.plcPoints.some((item) => item.tag.trim()),
    "Pass and fail tests run": controls.tests.some((item) => item.result !== "pending"),
  };
}

export function handoverChecklistState(handover: BuildingHandoverPayload) {
  return {
    "Commissioning checklist complete": handover.commissioning.some((item) => item.label.trim()),
    "Performance findings recorded": Boolean(handover.findings.trim()),
    "Handover pack prepared": Boolean(handover.notes.trim() || handover.findings.trim()),
  };
}
