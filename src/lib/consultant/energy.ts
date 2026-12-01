export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
] as const;

export const ENERGY_COMPONENTS = [
  { key: "solar", label: "Solar PV" },
  { key: "storage", label: "Storage" },
  { key: "generator", label: "Generator" },
  { key: "hybrid", label: "Hybrid / microgrid" },
  { key: "bms", label: "BMS integration" },
  { key: "fms", label: "FMS integration" },
  { key: "metering", label: "Metering" },
  { key: "iot", label: "IoT" },
  { key: "plcScada", label: "PLC / SCADA" },
] as const;

export type EnergyComponentKey = (typeof ENERGY_COMPONENTS)[number]["key"];

export type EnergyMeter = {
  name: string;
  type: string;
  location: string;
  notes: string;
};

export type EnergyAuditPayload = {
  facility: {
    name: string;
    type: "building" | "farm" | "combined";
    floorAreaM2: number | "";
    occupancyHours: number | "";
    tariffZarPerKwh: number | "";
    year: number | "";
  };
  siteAssessment: string;
  meters: EnergyMeter[];
};

export type EnergyBaselinePayload = {
  monthlyKwh: number[];
  endUse: {
    hvac: number | "";
    lighting: number | "";
    motors: number | "";
    it: number | "";
    other: number | "";
  };
  peakDemandKw: number | "";
  averageDemandKw: number | "";
  notes: string;
  ranAt: string | null;
};

export type EnergyDesignPayload = {
  components: Record<EnergyComponentKey, boolean>;
  solarKwp: number | "";
  storageKwh: number | "";
  notes: string;
};

export type EnergyAction = {
  title: string;
  priority: "1" | "2" | "3";
  notes: string;
};

export type EnergyRecommendationsPayload = {
  actions: EnergyAction[];
  assumptions: string[];
  commissioning: { label: string; done: boolean }[];
  reportNotes: string;
};

export type EnergyPayloadMap = {
  "energy-audit": EnergyAuditPayload;
  "baseline-analysis": EnergyBaselinePayload;
  "solution-design": EnergyDesignPayload;
  recommendations: EnergyRecommendationsPayload;
};

export const emptyEnergyAudit = (): EnergyAuditPayload => ({
  facility: {
    name: "",
    type: "building",
    floorAreaM2: "",
    occupancyHours: "",
    tariffZarPerKwh: "",
    year: "",
  },
  siteAssessment: "",
  meters: [{ name: "", type: "Main incomer", location: "", notes: "" }],
});

export const emptyEnergyBaseline = (): EnergyBaselinePayload => ({
  monthlyKwh: Array.from({ length: 12 }, () => 0),
  endUse: { hvac: "", lighting: "", motors: "", it: "", other: "" },
  peakDemandKw: "",
  averageDemandKw: "",
  notes: "",
  ranAt: null,
});

export const emptyEnergyDesign = (): EnergyDesignPayload => ({
  components: {
    solar: false,
    storage: false,
    generator: false,
    hybrid: false,
    bms: false,
    fms: false,
    metering: false,
    iot: false,
    plcScada: false,
  },
  solarKwp: "",
  storageKwh: "",
  notes: "",
});

export const emptyEnergyRecommendations = (): EnergyRecommendationsPayload => ({
  actions: [{ title: "", priority: "1", notes: "" }],
  assumptions: [""],
  commissioning: [
    { label: "Inverter and protection tests signed", done: false },
    { label: "Metering points verified", done: false },
    { label: "Client walk-through complete", done: false },
  ],
  reportNotes: "",
});

export function midrandEnergySample() {
  return {
    audit: {
      facility: {
        name: "Midrand Civic Centre",
        type: "building" as const,
        floorAreaM2: 8400,
        occupancyHours: 12,
        tariffZarPerKwh: 2.74,
        year: 2025,
      },
      siteAssessment:
        "Municipal civic campus in Midrand. Mixed office, council chamber, and public hall. Roof and car-park canopy available for PV. Existing diesel generator on the eastern plant yard. No interval meters beyond the main incomer.",
      meters: [
        {
          name: "Main incomer",
          type: "Utility",
          location: "LV room",
          notes: "400 A, municipal supply",
        },
        {
          name: "HVAC board",
          type: "Submeter",
          location: "Plant room",
          notes: "Chillers and AHUs",
        },
        {
          name: "Lighting DB",
          type: "Submeter",
          location: "East riser",
          notes: "Office floors 1-3",
        },
        {
          name: "Standby generator",
          type: "Generator",
          location: "East yard",
          notes: "250 kVA diesel",
        },
      ],
    } satisfies EnergyAuditPayload,
    baseline: {
      monthlyKwh: [92000, 88000, 78000, 62000, 54000, 51000, 53000, 56000, 64000, 74000, 85000, 70000],
      endUse: { hvac: 42, lighting: 18, motors: 12, it: 10, other: 18 },
      peakDemandKw: 240,
      averageDemandKw: 95,
      notes:
        "Summer cooling dominates. Night base load sits near 40 kW from IT and ventilation. Lighting is fluorescent on occupancy-poor circuits.",
      ranAt: null,
    } satisfies EnergyBaselinePayload,
    design: {
      components: {
        solar: true,
        storage: true,
        generator: true,
        hybrid: true,
        bms: true,
        fms: false,
        metering: true,
        iot: true,
        plcScada: false,
      },
      solarKwp: 250,
      storageKwh: 400,
      notes:
        "250 kWp rooftop and canopy PV, 400 kWh lithium storage, keep the diesel set for outages, and bring the new meters into the existing BMS.",
    } satisfies EnergyDesignPayload,
    recommendations: {
      actions: [
        {
          title: "Replace fluorescent lighting with LED and occupancy control",
          priority: "1",
          notes: "Fast payback on office floors.",
        },
        {
          title: "Install 250 kWp solar PV",
          priority: "1",
          notes: "Roof and car-park canopy.",
        },
        {
          title: "Add 400 kWh storage for peak shaving",
          priority: "2",
          notes: "Cuts demand charges and covers evening events.",
        },
        {
          title: "Schedule HVAC to occupancy and outdoor temperature",
          priority: "2",
          notes: "Use the BMS once meters are in.",
        },
      ],
      assumptions: [
        "Municipal tariff stays at R2.74/kWh exclusive of VAT.",
        "PV specific yield 1,600 kWh/kWp in Midrand.",
        "Storage cycles once per weekday for peak shaving.",
        "No export tariff; surplus is stored or curtailed.",
      ],
      commissioning: [
        { label: "Inverter and protection tests signed", done: false },
        { label: "Metering points verified", done: false },
        { label: "Client walk-through complete", done: false },
      ],
      reportNotes:
        "Recommend a two-year programme: efficiency and metering first, then PV, then storage once the baseline is proven.",
    } satisfies EnergyRecommendationsPayload,
  };
}

export function sampleBillCsv() {
  const sample = midrandEnergySample().baseline;
  const rows = ["month,kwh", ...MONTHS.map((month, index) => `${month},${sample.monthlyKwh[index]}`)];
  return rows.join("\n");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function num(value: unknown, fallback: number | "" = ""): number | "" {
  if (value === "" || value === null || value === undefined) return fallback;
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function parseEnergyAudit(raw: unknown): EnergyAuditPayload {
  const base = emptyEnergyAudit();
  if (!isRecord(raw)) return base;
  const facility = isRecord(raw.facility) ? raw.facility : {};
  const type = facility.type;
  return {
    facility: {
      name: String(facility.name ?? base.facility.name),
      type: type === "farm" || type === "combined" || type === "building" ? type : "building",
      floorAreaM2: num(facility.floorAreaM2, base.facility.floorAreaM2),
      occupancyHours: num(facility.occupancyHours, base.facility.occupancyHours),
      tariffZarPerKwh: num(facility.tariffZarPerKwh, base.facility.tariffZarPerKwh),
      year: num(facility.year, base.facility.year),
    },
    siteAssessment: String(raw.siteAssessment ?? ""),
    meters: Array.isArray(raw.meters) && raw.meters.length
      ? raw.meters.filter(isRecord).map((meter) => ({
          name: String(meter.name ?? ""),
          type: String(meter.type ?? ""),
          location: String(meter.location ?? ""),
          notes: String(meter.notes ?? ""),
        }))
      : base.meters,
  };
}

export function parseEnergyBaseline(raw: unknown): EnergyBaselinePayload {
  const base = emptyEnergyBaseline();
  if (!isRecord(raw)) return base;
  const monthly = Array.isArray(raw.monthlyKwh)
    ? raw.monthlyKwh.map((value) => Number(value) || 0).slice(0, 12)
    : base.monthlyKwh;
  while (monthly.length < 12) monthly.push(0);
  const endUse = isRecord(raw.endUse) ? raw.endUse : {};
  return {
    monthlyKwh: monthly,
    endUse: {
      hvac: num(endUse.hvac, base.endUse.hvac),
      lighting: num(endUse.lighting, base.endUse.lighting),
      motors: num(endUse.motors, base.endUse.motors),
      it: num(endUse.it, base.endUse.it),
      other: num(endUse.other, base.endUse.other),
    },
    peakDemandKw: num(raw.peakDemandKw, base.peakDemandKw),
    averageDemandKw: num(raw.averageDemandKw, base.averageDemandKw),
    notes: String(raw.notes ?? ""),
    ranAt: typeof raw.ranAt === "string" ? raw.ranAt : null,
  };
}

export function parseEnergyDesign(raw: unknown): EnergyDesignPayload {
  const base = emptyEnergyDesign();
  if (!isRecord(raw)) return base;
  const components = isRecord(raw.components) ? raw.components : {};
  return {
    components: {
      solar: Boolean(components.solar),
      storage: Boolean(components.storage),
      generator: Boolean(components.generator),
      hybrid: Boolean(components.hybrid),
      bms: Boolean(components.bms),
      fms: Boolean(components.fms),
      metering: Boolean(components.metering),
      iot: Boolean(components.iot),
      plcScada: Boolean(components.plcScada),
    },
    solarKwp: num(raw.solarKwp, base.solarKwp),
    storageKwh: num(raw.storageKwh, base.storageKwh),
    notes: String(raw.notes ?? ""),
  };
}

export function parseEnergyRecommendations(raw: unknown): EnergyRecommendationsPayload {
  const base = emptyEnergyRecommendations();
  if (!isRecord(raw)) return base;
  return {
    actions:
      Array.isArray(raw.actions) && raw.actions.length
        ? raw.actions.filter(isRecord).map((action) => ({
            title: String(action.title ?? ""),
            priority: action.priority === "2" || action.priority === "3" ? action.priority : "1",
            notes: String(action.notes ?? ""),
          }))
        : base.actions,
    assumptions:
      Array.isArray(raw.assumptions) && raw.assumptions.length
        ? raw.assumptions.map((item) => String(item ?? ""))
        : base.assumptions,
    commissioning:
      Array.isArray(raw.commissioning) && raw.commissioning.length
        ? raw.commissioning.filter(isRecord).map((item) => ({
            label: String(item.label ?? ""),
            done: Boolean(item.done),
          }))
        : base.commissioning,
    reportNotes: String(raw.reportNotes ?? ""),
  };
}

export function annualKwh(monthly: number[]) {
  return monthly.reduce((sum, value) => sum + (Number(value) || 0), 0);
}

export function loadFactor(peak: number | "", average: number | "") {
  const p = Number(peak);
  const a = Number(average);
  if (!p || !a) return null;
  return Math.min(1, a / p);
}

export type RoiScenario = {
  id: "baseline" | "solar" | "solar-storage";
  label: string;
  capexZar: number;
  annualSavingZar: number;
  paybackYears: number | null;
  offsetShare: number;
};

const PV_YIELD = 1600;
const PV_CAPEX_PER_KWP = 15_000;
const STORAGE_CAPEX_PER_KWH = 8_000;

export function roiScenarios(
  audit: EnergyAuditPayload,
  baseline: EnergyBaselinePayload,
  design: EnergyDesignPayload,
): RoiScenario[] {
  const kwh = annualKwh(baseline.monthlyKwh);
  const tariff = Number(audit.facility.tariffZarPerKwh) || 0;
  const annualCost = kwh * tariff;
  const solarKwp =
    Number(design.solarKwp) ||
    (kwh > 0 ? Math.round((kwh * 0.45) / PV_YIELD) : 0);
  const storageKwh = Number(design.storageKwh) || Math.round(solarKwp * 1.6);

  function scenario(
    id: RoiScenario["id"],
    label: string,
    offsetShare: number,
    capexZar: number,
  ): RoiScenario {
    const annualSavingZar = Math.round(annualCost * offsetShare);
    return {
      id,
      label,
      capexZar,
      annualSavingZar,
      paybackYears: annualSavingZar > 0 ? capexZar / annualSavingZar : null,
      offsetShare,
    };
  }

  return [
    scenario("baseline", "Baseline (do nothing)", 0, 0),
    scenario(
      "solar",
      "Solar PV",
      design.components.solar || solarKwp > 0 ? 0.45 : 0,
      solarKwp * PV_CAPEX_PER_KWP,
    ),
    scenario(
      "solar-storage",
      "Solar + storage",
      design.components.storage || storageKwh > 0 ? 0.7 : design.components.solar ? 0.45 : 0,
      solarKwp * PV_CAPEX_PER_KWP + storageKwh * STORAGE_CAPEX_PER_KWH,
    ),
  ];
}

export function auditChecklistState(audit: EnergyAuditPayload, billCount: number) {
  return {
    "Facility profile captured": Boolean(audit.facility.name.trim() && audit.facility.floorAreaM2 !== ""),
    "Utility bills uploaded": billCount > 0,
    "Site assessment recorded": audit.siteAssessment.trim().length > 20,
    "Meter inventory listed": audit.meters.some((meter) => meter.name.trim()),
  };
}

export function baselineChecklistState(baseline: EnergyBaselinePayload) {
  return {
    "Load profiles reviewed": annualKwh(baseline.monthlyKwh) > 0,
    "End-use breakdown captured": Object.values(baseline.endUse).some((value) => Number(value) > 0),
    "Demand and efficiency noted":
      baseline.peakDemandKw !== "" && baseline.averageDemandKw !== "",
    "Baseline analysis run": Boolean(baseline.ranAt),
  };
}

export function designChecklistState(design: EnergyDesignPayload) {
  const selected = Object.values(design.components).some(Boolean);
  return {
    "Generation options selected": design.components.solar || design.components.generator || design.components.hybrid,
    "Storage or hybrid noted": design.components.storage || design.components.hybrid,
    "Metering and IoT scoped": design.components.metering || design.components.iot,
    "Solution design saved": selected && Boolean(design.notes.trim() || design.solarKwp !== ""),
  };
}

export function recommendationsChecklistState(rec: EnergyRecommendationsPayload) {
  return {
    "Actions prioritised": rec.actions.some((action) => action.title.trim()),
    "Assumptions recorded": rec.assumptions.some((item) => item.trim()),
    "ROI scenarios compared": true,
    "Commissioning checklist ready": rec.commissioning.some((item) => item.label.trim()),
  };
}

export function money(value: number) {
  return new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function yearsLabel(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "—";
  if (value === 0) return "n/a";
  return `${value.toFixed(1)} yr`;
}
