export const CONSULTANT_DOMAINS = ["energy", "buildings", "farms"] as const;

export type ConsultantDomain = (typeof CONSULTANT_DOMAINS)[number];

export const domainMeta: Record<
  ConsultantDomain,
  {
    label: string;
    workspace: string;
    deliverable: Record<string, { output: string; decision: string }>;
  }
> = {
  energy: {
    label: "Energy",
    workspace: "Energy Audits",
    deliverable: {
      "energy-audit": {
        output: "Audit file with facility profile, bills, and meter inventory.",
        decision: "Proceed to baseline analysis.",
      },
      "baseline-analysis": {
        output: "Baseline with load profiles and demand findings.",
        decision: "Proceed to solution design.",
      },
      "solution-design": {
        output: "Design pack with selected generation and controls options.",
        decision: "Proceed to recommendations.",
      },
      recommendations: {
        output: "Client report with ROI scenarios and commissioning checklist.",
        decision: "Hand over the pack.",
      },
    },
  },
  buildings: {
    label: "Buildings",
    workspace: "Site Audits",
    deliverable: {
      "building-survey": {
        output: "Survey pack with brief, assets, and drawings.",
        decision: "Proceed to MEP and BMS design.",
      },
      "mep-bms-design": {
        output: "Design pack for HVAC, electrical, plumbing, fire, and BMS.",
        decision: "Proceed to controls validation.",
      },
      "controls-validation": {
        output: "Pass or fail test results for network and PLC.",
        decision: "Proceed to handover.",
      },
      handover: {
        output: "Handover pack with commissioning and performance findings.",
        decision: "Close the job.",
      },
    },
  },
  farms: {
    label: "Farms",
    workspace: "Farm Assessments",
    deliverable: {
      "farm-brief": {
        output: "Baseline pack with site map and assets.",
        decision: "Proceed to production assessment.",
      },
      "production-assessment": {
        output: "Production cards and loss notes.",
        decision: "Proceed to precision design.",
      },
      "precision-design": {
        output: "Precision design for GPS, sensors, and automation.",
        decision: "Proceed to the roadmap.",
      },
      roadmap: {
        output: "Advisory report with phases and assumptions.",
        decision: "Hand over the plan.",
      },
    },
  },
};

export function parseDomain(value: string | undefined): ConsultantDomain | null {
  if (!value) return null;
  return CONSULTANT_DOMAINS.includes(value as ConsultantDomain)
    ? (value as ConsultantDomain)
    : null;
}
