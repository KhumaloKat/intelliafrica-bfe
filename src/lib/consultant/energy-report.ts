import {
  ENERGY_COMPONENTS,
  MONTHS,
  annualKwh,
  money,
  roiScenarios,
  yearsLabel,
  type EnergyAuditPayload,
  type EnergyBaselinePayload,
  type EnergyDesignPayload,
  type EnergyRecommendationsPayload,
} from "@/lib/consultant/energy";

export function energyReportHtml(input: {
  title: string;
  client: string;
  site: string;
  audit: EnergyAuditPayload;
  baseline: EnergyBaselinePayload;
  design: EnergyDesignPayload;
  recommendations: EnergyRecommendationsPayload;
}) {
  const scenarios = roiScenarios(input.audit, input.baseline, input.design);
  const selected = ENERGY_COMPONENTS.filter((item) => input.design.components[item.key])
    .map((item) => item.label)
    .join(", ");

  const lines = [
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(input.title)} — energy report</title>`,
    `<style>body{font-family:Segoe UI,sans-serif;margin:32px;color:#14241c}h1{margin-bottom:8px}h2{margin-top:28px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #c5ddce;padding:8px;text-align:left}p{max-width:720px}</style></head><body>`,
    `<p>IntelliAfrica Academy · Energy management</p>`,
    `<h1>${escapeHtml(input.title)}</h1>`,
    `<p>${escapeHtml(input.client)}${input.site ? ` · ${escapeHtml(input.site)}` : ""}</p>`,
    `<h2>01 Energy audit</h2>`,
    `<p>${escapeHtml(input.audit.facility.name)} · ${escapeHtml(input.audit.facility.type)} · ${input.audit.facility.floorAreaM2 || "—"} m² · tariff R${input.audit.facility.tariffZarPerKwh || "—"}/kWh</p>`,
    `<p>${escapeHtml(input.audit.siteAssessment)}</p>`,
    `<table><tr><th>Meter</th><th>Type</th><th>Location</th></tr>`,
    ...input.audit.meters.map(
      (meter) =>
        `<tr><td>${escapeHtml(meter.name)}</td><td>${escapeHtml(meter.type)}</td><td>${escapeHtml(meter.location)}</td></tr>`,
    ),
    `</table>`,
    `<h2>02 Baseline</h2>`,
    `<p>Annual ${annualKwh(input.baseline.monthlyKwh).toLocaleString("en-ZA")} kWh. Peak ${input.baseline.peakDemandKw || "—"} kW. Average ${input.baseline.averageDemandKw || "—"} kW.</p>`,
    `<table><tr>${MONTHS.map((month) => `<th>${month}</th>`).join("")}</tr><tr>${input.baseline.monthlyKwh.map((value) => `<td>${value}</td>`).join("")}</tr></table>`,
    `<p>${escapeHtml(input.baseline.notes)}</p>`,
    `<h2>03 Solution design</h2>`,
    `<p>${escapeHtml(selected || "No plant options selected.")}</p>`,
    `<p>Solar ${input.design.solarKwp || "—"} kWp · Storage ${input.design.storageKwh || "—"} kWh</p>`,
    `<p>${escapeHtml(input.design.notes)}</p>`,
    `<h2>04 Recommendations and ROI</h2>`,
    `<table><tr><th>Scenario</th><th>Capex</th><th>Annual saving</th><th>Payback</th></tr>`,
    ...scenarios.map(
      (item) =>
        `<tr><td>${escapeHtml(item.label)}</td><td>${money(item.capexZar)}</td><td>${money(item.annualSavingZar)}</td><td>${yearsLabel(item.paybackYears)}</td></tr>`,
    ),
    `</table>`,
    `<ol>`,
    ...input.recommendations.actions
      .filter((action) => action.title.trim())
      .map((action) => `<li>P${action.priority}: ${escapeHtml(action.title)} — ${escapeHtml(action.notes)}</li>`),
    `</ol>`,
    `<h3>Assumptions</h3><ul>`,
    ...input.recommendations.assumptions
      .filter((item) => item.trim())
      .map((item) => `<li>${escapeHtml(item)}</li>`),
    `</ul>`,
    `<p>${escapeHtml(input.recommendations.reportNotes)}</p>`,
    `</body></html>`,
  ];

  return lines.join("");
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
