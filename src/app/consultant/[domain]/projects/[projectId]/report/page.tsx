import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanCanvas } from "@/components/consultant/PlanCanvas";
import { FarmSiteMap } from "@/components/consultant/FarmSiteMap";
import { EnergyBars } from "@/components/consultant/energy/EnergyBars";
import { requireStudent } from "@/lib/auth/guards";
import {
  parseBuildingControls,
  parseBuildingDesign,
  parseBuildingHandover,
  parseBuildingSurvey,
} from "@/lib/consultant/buildings";
import { parseDomain } from "@/lib/consultant/domains";
import {
  parseFarmBrief,
  parseFarmPrecision,
  parseFarmProduction,
  parseFarmRoadmap,
} from "@/lib/consultant/farms";
import {
  ENERGY_COMPONENTS,
  MONTHS,
  annualKwh,
  money,
  parseEnergyAudit,
  parseEnergyBaseline,
  parseEnergyDesign,
  parseEnergyRecommendations,
  roiScenarios,
  yearsLabel,
} from "@/lib/consultant/energy";
import { getProjectForOwner } from "@/lib/server/consultant";

export default async function ProjectReportPage({
  params,
}: {
  params: Promise<{ domain: string; projectId: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam, projectId } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const project = await getProjectForOwner(projectId, session.user.id, domain);
  if (!project) notFound();

  if (domain === "buildings") {
    return <BuildingReport project={project} />;
  }
  if (domain === "farms") {
    return <FarmReport project={project} />;
  }

  const audit = parseEnergyAudit(
    project.stages.find((stage) => stage.programmeStage.slug === "energy-audit")?.payload,
  );
  const baseline = parseEnergyBaseline(
    project.stages.find((stage) => stage.programmeStage.slug === "baseline-analysis")?.payload,
  );
  const design = parseEnergyDesign(
    project.stages.find((stage) => stage.programmeStage.slug === "solution-design")?.payload,
  );
  const rec = parseEnergyRecommendations(
    project.stages.find((stage) => stage.programmeStage.slug === "recommendations")?.payload,
  );
  const scenarios = roiScenarios(audit, baseline, design);
  const selected = ENERGY_COMPONENTS.filter((item) => design.components[item.key]);

  return (
    <main className="cw-main cw-report">
      <p className="cw-kicker">Client report</p>
      <h1>{project.title}</h1>
      <p className="cw-lead">
        {project.client.name}
        {project.siteName ? ` · ${project.siteName}` : ""}
        {project.location ? ` · ${project.location}` : ""}
      </p>
      <div className="cw-actions">
        <a className="cw-btn" href={`/consultant/energy/projects/${project.id}/report/download`}>
          Download report
        </a>
        <Link className="cw-btn cw-btn-line" href={`/consultant/energy/projects/${project.id}`}>
          Back to overview
        </Link>
      </div>

      <section>
        <h2>01 Energy audit</h2>
        <p>
          {audit.facility.name || "Unnamed facility"} · {audit.facility.type} ·{" "}
          {audit.facility.floorAreaM2 || "—"} m² · R{audit.facility.tariffZarPerKwh || "—"}/kWh
        </p>
        <p>{audit.siteAssessment || "No site assessment yet."}</p>
        <ul>
          {audit.meters
            .filter((meter) => meter.name.trim())
            .map((meter) => (
              <li key={meter.name}>
                {meter.name} · {meter.type} · {meter.location}
              </li>
            ))}
        </ul>
      </section>

      <section>
        <h2>02 Baseline</h2>
        <p>
          Annual {annualKwh(baseline.monthlyKwh).toLocaleString("en-ZA")} kWh · peak{" "}
          {baseline.peakDemandKw || "—"} kW · average {baseline.averageDemandKw || "—"} kW
        </p>
        <EnergyBars
          values={baseline.monthlyKwh}
          labels={[...MONTHS]}
          caption="Monthly consumption (kWh)"
        />
        <p>{baseline.notes}</p>
      </section>

      <section>
        <h2>03 Solution design</h2>
        <p>{selected.map((item) => item.label).join(", ") || "No plant options selected."}</p>
        <p>
          Solar {design.solarKwp || "—"} kWp · Storage {design.storageKwh || "—"} kWh
        </p>
        <p>{design.notes}</p>
      </section>

      <section>
        <h2>04 Recommendations and ROI</h2>
        <div className="cw-roi">
          {scenarios.map((item) => (
            <article className="cw-card" key={item.id}>
              <strong>{item.label}</strong>
              <span>Capex {money(item.capexZar)}</span>
              <span>Saving {money(item.annualSavingZar)} / yr</span>
              <span>Payback {yearsLabel(item.paybackYears)}</span>
            </article>
          ))}
        </div>
        <ol>
          {rec.actions
            .filter((action) => action.title.trim())
            .map((action) => (
              <li key={action.title}>
                P{action.priority}: {action.title} {action.notes ? `— ${action.notes}` : ""}
              </li>
            ))}
        </ol>
        <ul>
          {rec.assumptions
            .filter((item) => item.trim())
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
        <p>{rec.reportNotes}</p>
      </section>
    </main>
  );
}

type ProjectRecord = NonNullable<Awaited<ReturnType<typeof getProjectForOwner>>>;

function ReportHeader({
  project,
  domain,
  kicker,
}: {
  project: ProjectRecord;
  domain: "buildings" | "farms";
  kicker: string;
}) {
  return (
    <>
      <p className="cw-kicker">{kicker}</p>
      <h1>{project.title}</h1>
      <p className="cw-lead">
        {project.client.name}
        {project.siteName ? ` · ${project.siteName}` : ""}
        {project.location ? ` · ${project.location}` : ""}
      </p>
      <div className="cw-actions">
        <a className="cw-btn" href={`/consultant/${domain}/projects/${project.id}/report/download`}>
          Download report
        </a>
        <Link className="cw-btn cw-btn-line" href={`/consultant/${domain}/projects/${project.id}`}>
          Back to overview
        </Link>
      </div>
    </>
  );
}

function BuildingReport({ project }: { project: ProjectRecord }) {
  const survey = parseBuildingSurvey(
    project.stages.find((stage) => stage.programmeStage.slug === "building-survey")?.payload,
  );
  const design = parseBuildingDesign(
    project.stages.find((stage) => stage.programmeStage.slug === "mep-bms-design")?.payload,
  );
  const controls = parseBuildingControls(
    project.stages.find((stage) => stage.programmeStage.slug === "controls-validation")?.payload,
  );
  const handover = parseBuildingHandover(
    project.stages.find((stage) => stage.programmeStage.slug === "handover")?.payload,
  );

  return (
    <main className="cw-main cw-report">
      <ReportHeader project={project} domain="buildings" kicker="BMS handover pack" />
      <section>
        <h2>01 Building survey</h2>
        <p>
          {survey.site.name || "Unnamed site"} · {survey.site.floorAreaM2 || "—"} m² ·{" "}
          {survey.site.floors || "—"} floors
        </p>
        <p>{survey.brief}</p>
        <ul>
          {survey.needs.filter((item) => item.trim()).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <ul>
          {survey.assets
            .filter((item) => item.name.trim())
            .map((item) => (
              <li key={item.name}>
                {item.name} · {item.system} · {item.condition}
              </li>
            ))}
        </ul>
      </section>
      <section>
        <h2>02 MEP and BMS</h2>
        <p>HVAC: {design.hvac}</p>
        <p>Electrical: {design.electrical}</p>
        <p>Plumbing: {design.plumbing}</p>
        <p>Fire: {design.fire}</p>
        <p>BMS: {design.bms}</p>
        <PlanCanvas layers={design.layers} />
      </section>
      <section>
        <h2>03 Controls</h2>
        <p>{controls.network}</p>
        <p>{controls.scada}</p>
        <ul>
          {controls.tests.map((item) => (
            <li key={item.name}>
              {item.result.toUpperCase()} — {item.name} {item.notes ? `· ${item.notes}` : ""}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>04 Handover</h2>
        <p>{handover.findings}</p>
        <p>{handover.notes}</p>
        <ul>
          {handover.commissioning.map((item) => (
            <li key={item.label}>
              {item.done ? "Done" : "Open"} — {item.label}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

function FarmReport({ project }: { project: ProjectRecord }) {
  const brief = parseFarmBrief(project.stages.find((stage) => stage.programmeStage.slug === "farm-brief")?.payload);
  const production = parseFarmProduction(
    project.stages.find((stage) => stage.programmeStage.slug === "production-assessment")?.payload,
  );
  const precision = parseFarmPrecision(
    project.stages.find((stage) => stage.programmeStage.slug === "precision-design")?.payload,
  );
  const roadmap = parseFarmRoadmap(project.stages.find((stage) => stage.programmeStage.slug === "roadmap")?.payload);

  return (
    <main className="cw-main cw-report">
      <ReportHeader project={project} domain="farms" kicker="FMS advisory report" />
      <section>
        <h2>01 Farm brief</h2>
        <p>
          {brief.name || "Unnamed farm"} · {brief.hectares || "—"} ha · {brief.enterprise}
        </p>
        <p>{brief.notes}</p>
        <FarmSiteMap assets={brief.assets} />
      </section>
      <section>
        <h2>02 Production</h2>
        {production.cards
          .filter((card) => card.name.trim())
          .map((card) => (
            <article className="cw-card" key={card.name}>
              <strong>
                {card.name} · {card.areaHa || "—"} ha
              </strong>
              <span>{card.yieldNote}</span>
              <span>{card.losses}</span>
            </article>
          ))}
        <p>{production.gaps}</p>
      </section>
      <section>
        <h2>03 Precision design</h2>
        <p>{precision.notes}</p>
      </section>
      <section>
        <h2>04 Roadmap</h2>
        <p>{roadmap.reportNotes}</p>
        <ol>
          {roadmap.phases
            .filter((phase) => phase.title.trim())
            .map((phase) => (
              <li key={phase.title}>
                {phase.title} ({phase.months}) — {phase.notes}
              </li>
            ))}
        </ol>
        <ul>
          {roadmap.assumptions
            .filter((item) => item.trim())
            .map((item) => (
              <li key={item}>{item}</li>
            ))}
        </ul>
      </section>
    </main>
  );
}
