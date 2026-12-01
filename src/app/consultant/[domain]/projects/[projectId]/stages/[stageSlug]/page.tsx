import { notFound } from "next/navigation";
import { BuildingControlsForm } from "@/components/consultant/buildings/BuildingControlsForm";
import { BuildingDesignForm } from "@/components/consultant/buildings/BuildingDesignForm";
import { BuildingHandoverForm } from "@/components/consultant/buildings/BuildingHandoverForm";
import { BuildingSurveyForm } from "@/components/consultant/buildings/BuildingSurveyForm";
import { CompleteStageForm } from "@/components/consultant/energy/CompleteStageForm";
import { EnergyAuditForm } from "@/components/consultant/energy/EnergyAuditForm";
import { EnergyBaselineForm } from "@/components/consultant/energy/EnergyBaselineForm";
import { EnergyDesignForm } from "@/components/consultant/energy/EnergyDesignForm";
import { EnergyRecommendationsForm } from "@/components/consultant/energy/EnergyRecommendationsForm";
import { FarmBriefForm } from "@/components/consultant/farms/FarmBriefForm";
import { FarmPrecisionForm } from "@/components/consultant/farms/FarmPrecisionForm";
import { FarmProductionForm } from "@/components/consultant/farms/FarmProductionForm";
import { FarmRoadmapForm } from "@/components/consultant/farms/FarmRoadmapForm";
import { requireStudent } from "@/lib/auth/guards";
import {
  parseBuildingControls,
  parseBuildingDesign,
  parseBuildingHandover,
  parseBuildingSurvey,
} from "@/lib/consultant/buildings";
import { domainMeta, parseDomain } from "@/lib/consultant/domains";
import {
  parseEnergyAudit,
  parseEnergyBaseline,
  parseEnergyDesign,
  parseEnergyRecommendations,
} from "@/lib/consultant/energy";
import {
  parseFarmBrief,
  parseFarmPrecision,
  parseFarmProduction,
  parseFarmRoadmap,
} from "@/lib/consultant/farms";
import { getProjectForOwner } from "@/lib/server/consultant";

type ProjectRecord = NonNullable<Awaited<ReturnType<typeof getProjectForOwner>>>;
type StageRecord = ProjectRecord["stages"][number];

export default async function ProjectStagePage({
  params,
  searchParams,
}: {
  params: Promise<{ domain: string; projectId: string; stageSlug: string }>;
  searchParams: Promise<{ error?: string; saved?: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam, projectId, stageSlug } = await params;
  const { error, saved } = await searchParams;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const project = await getProjectForOwner(projectId, session.user.id, domain);
  if (!project) notFound();

  const template = project.programme.stages.find((stage) => stage.slug === stageSlug);
  const record = project.stages.find((stage) => stage.programmeStage.slug === stageSlug);
  if (!template || !record) notFound();

  const copy = domainMeta[domain].deliverable[stageSlug];

  return (
    <main className="cw-main">
      <p className="cw-kicker">
        Stage {template.number} · {record.status.replaceAll("_", " ")}
      </p>
      <h1>{template.title}</h1>
      <p className="cw-lead">{template.summary}</p>
      <div className="cw-pair">
        <article className="cw-note">
          <h2>Deliverable</h2>
          <p>{copy?.output ?? "Recorded in a later phase."}</p>
        </article>
        <article className="cw-note">
          <h2>Key decision</h2>
          <p>{copy?.decision ?? "Decide whether to move to the next stage."}</p>
        </article>
      </div>
      {saved ? <p className="cw-ok">Saved.</p> : null}
      {error ? <p className="cw-error">{error}</p> : null}

      {domain === "energy" ? (
        <EnergyStageBody projectId={project.id} stageSlug={stageSlug} project={project} record={record} />
      ) : null}
      {domain === "buildings" ? (
        <BuildingsStageBody projectId={project.id} stageSlug={stageSlug} project={project} record={record} />
      ) : null}
      {domain === "farms" ? (
        <FarmsStageBody projectId={project.id} stageSlug={stageSlug} project={project} record={record} />
      ) : null}

      <h2>Checklist</h2>
      <ul className="cw-checks">
        {record.checklist.map((item) => (
          <li key={item.id}>
            {item.done ? "Done — " : "Open — "}
            {item.label}
          </li>
        ))}
      </ul>
      {record.status !== "COMPLETED" ? (
        <CompleteStageForm projectId={project.id} stageSlug={stageSlug} domain={domain} />
      ) : (
        <p className="cw-ok">This stage is complete.</p>
      )}
    </main>
  );
}

function EnergyStageBody({
  projectId,
  stageSlug,
  project,
  record,
}: {
  projectId: string;
  stageSlug: string;
  project: ProjectRecord;
  record: StageRecord;
}) {
  const audit = parseEnergyAudit(project.stages.find((stage) => stage.programmeStage.slug === "energy-audit")?.payload);
  const baseline = parseEnergyBaseline(
    project.stages.find((stage) => stage.programmeStage.slug === "baseline-analysis")?.payload,
  );
  const design = parseEnergyDesign(
    project.stages.find((stage) => stage.programmeStage.slug === "solution-design")?.payload,
  );
  const recommendations = parseEnergyRecommendations(
    project.stages.find((stage) => stage.programmeStage.slug === "recommendations")?.payload,
  );

  return (
    <>
      {stageSlug === "energy-audit" ? (
        <EnergyAuditForm
          key={`${audit.facility.name}-${record.files.length}`}
          projectId={projectId}
          initial={audit}
          bills={record.files
            .filter((file) => file.kind === "BILL")
            .map((file) => ({
              id: file.id,
              originalName: file.originalName,
              sizeBytes: file.sizeBytes,
            }))}
        />
      ) : null}
      {stageSlug === "baseline-analysis" ? (
        <EnergyBaselineForm key={baseline.ranAt ?? "baseline"} projectId={projectId} initial={baseline} />
      ) : null}
      {stageSlug === "solution-design" ? (
        <EnergyDesignForm key={String(design.solarKwp)} projectId={projectId} initial={design} />
      ) : null}
      {stageSlug === "recommendations" ? (
        <EnergyRecommendationsForm
          key={recommendations.reportNotes}
          projectId={projectId}
          initial={recommendations}
          audit={audit}
          baseline={baseline}
          design={design}
        />
      ) : null}
    </>
  );
}

function BuildingsStageBody({
  projectId,
  stageSlug,
  project,
  record,
}: {
  projectId: string;
  stageSlug: string;
  project: ProjectRecord;
  record: StageRecord;
}) {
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
    <>
      {stageSlug === "building-survey" ? (
        <BuildingSurveyForm
          key={`${survey.site.name}-${record.files.length}`}
          projectId={projectId}
          initial={survey}
          drawings={record.files
            .filter((file) => file.kind === "DRAWING")
            .map((file) => ({ id: file.id, originalName: file.originalName }))}
        />
      ) : null}
      {stageSlug === "mep-bms-design" ? (
        <BuildingDesignForm key={design.bms} projectId={projectId} initial={design} />
      ) : null}
      {stageSlug === "controls-validation" ? (
        <BuildingControlsForm key={controls.network} projectId={projectId} initial={controls} />
      ) : null}
      {stageSlug === "handover" ? (
        <BuildingHandoverForm key={handover.notes} projectId={projectId} initial={handover} />
      ) : null}
    </>
  );
}

function FarmsStageBody({
  projectId,
  stageSlug,
  project,
  record,
}: {
  projectId: string;
  stageSlug: string;
  project: ProjectRecord;
  record: StageRecord;
}) {
  const brief = parseFarmBrief(project.stages.find((stage) => stage.programmeStage.slug === "farm-brief")?.payload);
  const production = parseFarmProduction(
    project.stages.find((stage) => stage.programmeStage.slug === "production-assessment")?.payload,
  );
  const precision = parseFarmPrecision(
    project.stages.find((stage) => stage.programmeStage.slug === "precision-design")?.payload,
  );
  const roadmap = parseFarmRoadmap(project.stages.find((stage) => stage.programmeStage.slug === "roadmap")?.payload);

  return (
    <>
      {stageSlug === "farm-brief" ? (
        <FarmBriefForm
          key={`${brief.name}-${record.files.length}`}
          projectId={projectId}
          initial={brief}
          maps={record.files
            .filter((file) => file.kind === "MAP")
            .map((file) => ({ id: file.id, originalName: file.originalName }))}
        />
      ) : null}
      {stageSlug === "production-assessment" ? (
        <FarmProductionForm key={production.gaps} projectId={projectId} initial={production} />
      ) : null}
      {stageSlug === "precision-design" ? (
        <FarmPrecisionForm key={precision.notes} projectId={projectId} initial={precision} />
      ) : null}
      {stageSlug === "roadmap" ? (
        <FarmRoadmapForm key={roadmap.reportNotes} projectId={projectId} initial={roadmap} />
      ) : null}
    </>
  );
}
