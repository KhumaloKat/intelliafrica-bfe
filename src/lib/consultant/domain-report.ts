import {
  parseBuildingControls,
  parseBuildingDesign,
  parseBuildingHandover,
  parseBuildingSurvey,
} from "@/lib/consultant/buildings";
import {
  parseFarmBrief,
  parseFarmPrecision,
  parseFarmProduction,
  parseFarmRoadmap,
} from "@/lib/consultant/farms";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function wrap(title: string, client: string, site: string, body: string) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(title)}</title>
<style>body{font-family:Segoe UI,sans-serif;margin:32px;color:#14241c}h1{margin-bottom:8px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #c5ddce;padding:8px;text-align:left}</style></head><body>
<p>IntelliAfrica Academy</p><h1>${escapeHtml(title)}</h1><p>${escapeHtml(client)}${site ? ` · ${escapeHtml(site)}` : ""}</p>${body}</body></html>`;
}

export function buildingReportHtml(input: {
  title: string;
  client: string;
  site: string;
  stages: { slug: string; payload: unknown }[];
}) {
  const survey = parseBuildingSurvey(input.stages.find((stage) => stage.slug === "building-survey")?.payload);
  const design = parseBuildingDesign(input.stages.find((stage) => stage.slug === "mep-bms-design")?.payload);
  const controls = parseBuildingControls(input.stages.find((stage) => stage.slug === "controls-validation")?.payload);
  const handover = parseBuildingHandover(input.stages.find((stage) => stage.slug === "handover")?.payload);
  const body = [
    `<h2>01 Building survey</h2><p>${escapeHtml(survey.site.name)} · ${survey.site.floorAreaM2 || "—"} m² · ${survey.site.floors || "—"} floors</p><p>${escapeHtml(survey.brief)}</p>`,
    `<ul>${survey.needs.filter((item) => item.trim()).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`,
    `<table><tr><th>Asset</th><th>System</th><th>Condition</th></tr>${survey.assets
      .filter((item) => item.name.trim())
      .map((item) => `<tr><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.system)}</td><td>${escapeHtml(item.condition)}</td></tr>`)
      .join("")}</table>`,
    `<h2>02 MEP and BMS</h2><p>HVAC: ${escapeHtml(design.hvac)}</p><p>Electrical: ${escapeHtml(design.electrical)}</p><p>Plumbing: ${escapeHtml(design.plumbing)}</p><p>Fire: ${escapeHtml(design.fire)}</p><p>BMS: ${escapeHtml(design.bms)}</p>`,
    `<h2>03 Controls</h2><p>${escapeHtml(controls.network)}</p><p>${escapeHtml(controls.scada)}</p>`,
    `<table><tr><th>Test</th><th>Result</th><th>Notes</th></tr>${controls.tests
      .map((item) => `<tr><td>${escapeHtml(item.name)}</td><td>${item.result}</td><td>${escapeHtml(item.notes)}</td></tr>`)
      .join("")}</table>`,
    `<h2>04 Handover</h2><p>${escapeHtml(handover.findings)}</p><p>${escapeHtml(handover.notes)}</p>`,
    `<ul>${handover.commissioning.map((item) => `<li>${item.done ? "Done" : "Open"} — ${escapeHtml(item.label)}</li>`).join("")}</ul>`,
  ].join("");
  return wrap(input.title, input.client, input.site, body);
}

export function farmReportHtml(input: {
  title: string;
  client: string;
  site: string;
  stages: { slug: string; payload: unknown }[];
}) {
  const brief = parseFarmBrief(input.stages.find((stage) => stage.slug === "farm-brief")?.payload);
  const production = parseFarmProduction(input.stages.find((stage) => stage.slug === "production-assessment")?.payload);
  const precision = parseFarmPrecision(input.stages.find((stage) => stage.slug === "precision-design")?.payload);
  const roadmap = parseFarmRoadmap(input.stages.find((stage) => stage.slug === "roadmap")?.payload);
  const body = [
    `<h2>01 Farm brief</h2><p>${escapeHtml(brief.name)} · ${brief.hectares || "—"} ha · ${escapeHtml(brief.enterprise)}</p><p>${escapeHtml(brief.notes)}</p>`,
    `<h2>02 Production</h2>${production.cards
      .filter((card) => card.name.trim())
      .map((card) => `<p>${escapeHtml(card.name)} · ${card.areaHa || "—"} ha — ${escapeHtml(card.losses)}</p>`)
      .join("")}<p>${escapeHtml(production.gaps)}</p>`,
    `<h2>03 Precision design</h2><p>${escapeHtml(precision.notes)}</p>`,
    `<h2>04 Roadmap</h2><p>${escapeHtml(roadmap.reportNotes)}</p>`,
    `<ol>${roadmap.phases
      .filter((phase) => phase.title.trim())
      .map((phase) => `<li>${escapeHtml(phase.title)} (${escapeHtml(phase.months)}) — ${escapeHtml(phase.notes)}</li>`)
      .join("")}</ol>`,
    `<ul>${roadmap.assumptions.filter((item) => item.trim()).map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`,
  ].join("");
  return wrap(input.title, input.client, input.site, body);
}
