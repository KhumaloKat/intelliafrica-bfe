"use server";

import { redirect } from "next/navigation";
import type { Prisma, ProjectFileKind } from "@prisma/client";
import {
  controlsChecklistState,
  designChecklistState,
  handoverChecklistState,
  midrandBuildingSample,
  parseBuildingControls,
  parseBuildingDesign,
  parseBuildingHandover,
  parseBuildingSurvey,
  sampleBuildingDrawingSvg,
  surveyChecklistState,
  type BuildingControlsPayload,
  type BuildingDesignPayload,
  type BuildingHandoverPayload,
  type BuildingSurveyPayload,
} from "@/lib/consultant/buildings";
import { assertDrawingOrMapFile, removeStoredFile, saveBillBuffer } from "@/lib/consultant/files";
import {
  applyChecklist,
  ownedProjectContext,
  persistStage,
  stagePath,
} from "@/lib/consultant/workspace";
import { prisma } from "@/lib/db";

const DOMAIN = "buildings" as const;

function readJson(formData: FormData) {
  return JSON.parse(String(formData.get("payload") ?? "{}"));
}

export async function saveBuildingSurveyAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "building-survey");
  let payload: BuildingSurveyPayload;
  try {
    payload = parseBuildingSurvey(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?error=${encodeURIComponent("Could not save the survey.")}`);
  }
  const drawings = ctx.record.files.filter((file) => file.kind === "DRAWING").length;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, surveyChecklistState(payload, drawings)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "building-survey"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?saved=1`);
}

export async function saveBuildingDesignAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "mep-bms-design");
  let payload: BuildingDesignPayload;
  try {
    payload = parseBuildingDesign(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "mep-bms-design")}?error=${encodeURIComponent("Could not save the design.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, designChecklistState(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "mep-bms-design"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "mep-bms-design")}?saved=1`);
}

export async function saveBuildingControlsAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "controls-validation");
  let payload: BuildingControlsPayload;
  try {
    payload = parseBuildingControls(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "controls-validation")}?error=${encodeURIComponent("Could not save controls.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, controlsChecklistState(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "controls-validation"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "controls-validation")}?saved=1`);
}

export async function saveBuildingHandoverAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "handover");
  let payload: BuildingHandoverPayload;
  try {
    payload = parseBuildingHandover(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "handover")}?error=${encodeURIComponent("Could not save handover.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, handoverChecklistState(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "handover"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "handover")}?saved=1`);
}

export async function uploadBuildingDrawingAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "building-survey");
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?error=${encodeURIComponent("Choose a drawing file.")}`);
  }
  let ext: string;
  try {
    ext = assertDrawingOrMapFile(file);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not upload that file.";
    redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?error=${encodeURIComponent(message)}`);
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const storagePath = await saveBillBuffer({
    ownerId: ctx.session.user.id,
    projectId,
    originalName: file.name,
    buffer,
    ext,
  });
  await prisma.projectFile.create({
    data: {
      projectId,
      projectStageId: ctx.record.id,
      kind: "DRAWING" satisfies ProjectFileKind,
      originalName: file.name.slice(0, 180),
      mimeType: file.type || "application/octet-stream",
      storagePath,
      sizeBytes: file.size,
    },
  });
  const survey = parseBuildingSurvey(ctx.record.payload);
  const drawings = ctx.record.files.filter((item) => item.kind === "DRAWING").length + 1;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: survey as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, surveyChecklistState(survey, drawings)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "building-survey"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?saved=1`);
}

export async function deleteBuildingDrawingAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const fileId = String(formData.get("fileId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "building-survey");
  const file = ctx.record.files.find((item) => item.id === fileId);
  if (file) {
    await prisma.projectFile.delete({ where: { id: file.id } });
    await removeStoredFile(file.storagePath);
  }
  const survey = parseBuildingSurvey(ctx.record.payload);
  const drawings = ctx.record.files.filter((item) => item.kind === "DRAWING" && item.id !== fileId).length;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: survey as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, surveyChecklistState(survey, drawings)),
    markInProgress: false,
    path: stagePath(DOMAIN, projectId, "building-survey"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?saved=1`);
}

export async function loadMidrandBuildingSampleAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "building-survey");
  const sample = midrandBuildingSample();
  const svg = Buffer.from(sampleBuildingDrawingSvg, "utf8");
  const storagePath = await saveBillBuffer({
    ownerId: ctx.session.user.id,
    projectId,
    originalName: "midrand-civic-drawings.svg",
    buffer: svg,
    ext: ".svg",
  });

  const design = ctx.project.stages.find((stage) => stage.programmeStage.slug === "mep-bms-design");
  const controls = ctx.project.stages.find((stage) => stage.programmeStage.slug === "controls-validation");
  const handover = ctx.project.stages.find((stage) => stage.programmeStage.slug === "handover");

  await prisma.$transaction(async (tx) => {
    if (design) {
      await tx.projectStage.update({
        where: { id: design.id },
        data: { payload: sample.design as Prisma.InputJsonValue },
      });
    }
    if (controls) {
      await tx.projectStage.update({
        where: { id: controls.id },
        data: { payload: sample.controls as Prisma.InputJsonValue },
      });
    }
    if (handover) {
      await tx.projectStage.update({
        where: { id: handover.id },
        data: { payload: sample.handover as Prisma.InputJsonValue },
      });
    }
    await tx.projectFile.create({
      data: {
        projectId,
        projectStageId: ctx.record.id,
        kind: "DRAWING",
        originalName: "midrand-civic-drawings.svg",
        mimeType: "image/svg+xml",
        storagePath,
        sizeBytes: svg.byteLength,
      },
    });
    await tx.project.update({
      where: { id: projectId },
      data: { siteName: sample.survey.site.name, location: "Midrand" },
    });
  });

  const drawings = ctx.record.files.filter((item) => item.kind === "DRAWING").length + 1;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: sample.survey as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, surveyChecklistState(sample.survey, drawings)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "building-survey"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "building-survey")}?saved=1`);
}
