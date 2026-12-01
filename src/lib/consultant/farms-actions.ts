"use server";

import { redirect } from "next/navigation";
import type { Prisma, ProjectFileKind } from "@prisma/client";
import {
  farmBriefChecklist,
  farmPrecisionChecklist,
  farmProductionChecklist,
  farmRoadmapChecklist,
  midrandFarmSample,
  parseFarmBrief,
  parseFarmPrecision,
  parseFarmProduction,
  parseFarmRoadmap,
  sampleFarmMapSvg,
  type FarmBriefPayload,
  type FarmPrecisionPayload,
  type FarmProductionPayload,
  type FarmRoadmapPayload,
} from "@/lib/consultant/farms";
import { assertDrawingOrMapFile, removeStoredFile, saveBillBuffer } from "@/lib/consultant/files";
import {
  applyChecklist,
  ownedProjectContext,
  persistStage,
  stagePath,
} from "@/lib/consultant/workspace";
import { prisma } from "@/lib/db";

const DOMAIN = "farms" as const;

function readJson(formData: FormData) {
  return JSON.parse(String(formData.get("payload") ?? "{}"));
}

export async function saveFarmBriefAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "farm-brief");
  let payload: FarmBriefPayload;
  try {
    payload = parseFarmBrief(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?error=${encodeURIComponent("Could not save the brief.")}`);
  }
  const maps = ctx.record.files.filter((file) => file.kind === "MAP").length;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmBriefChecklist(payload, maps)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "farm-brief"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?saved=1`);
}

export async function saveFarmProductionAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "production-assessment");
  let payload: FarmProductionPayload;
  try {
    payload = parseFarmProduction(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "production-assessment")}?error=${encodeURIComponent("Could not save production.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmProductionChecklist(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "production-assessment"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "production-assessment")}?saved=1`);
}

export async function saveFarmPrecisionAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "precision-design");
  let payload: FarmPrecisionPayload;
  try {
    payload = parseFarmPrecision(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "precision-design")}?error=${encodeURIComponent("Could not save the design.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmPrecisionChecklist(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "precision-design"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "precision-design")}?saved=1`);
}

export async function saveFarmRoadmapAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "roadmap");
  let payload: FarmRoadmapPayload;
  try {
    payload = parseFarmRoadmap(readJson(formData));
  } catch {
    redirect(`${stagePath(DOMAIN, projectId, "roadmap")}?error=${encodeURIComponent("Could not save the roadmap.")}`);
  }
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmRoadmapChecklist(payload)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "roadmap"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "roadmap")}?saved=1`);
}

export async function uploadFarmMapAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "farm-brief");
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?error=${encodeURIComponent("Choose a map file.")}`);
  }
  let ext: string;
  try {
    ext = assertDrawingOrMapFile(file);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not upload that file.";
    redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?error=${encodeURIComponent(message)}`);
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
      kind: "MAP" satisfies ProjectFileKind,
      originalName: file.name.slice(0, 180),
      mimeType: file.type || "application/octet-stream",
      storagePath,
      sizeBytes: file.size,
    },
  });
  const brief = parseFarmBrief(ctx.record.payload);
  const maps = ctx.record.files.filter((item) => item.kind === "MAP").length + 1;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: brief as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmBriefChecklist(brief, maps)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "farm-brief"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?saved=1`);
}

export async function deleteFarmMapAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const fileId = String(formData.get("fileId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "farm-brief");
  const file = ctx.record.files.find((item) => item.id === fileId);
  if (file) {
    await prisma.projectFile.delete({ where: { id: file.id } });
    await removeStoredFile(file.storagePath);
  }
  const brief = parseFarmBrief(ctx.record.payload);
  const maps = ctx.record.files.filter((item) => item.kind === "MAP" && item.id !== fileId).length;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: brief as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmBriefChecklist(brief, maps)),
    markInProgress: false,
    path: stagePath(DOMAIN, projectId, "farm-brief"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?saved=1`);
}

export async function loadMidrandFarmSampleAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedProjectContext(DOMAIN, projectId, "farm-brief");
  const sample = midrandFarmSample();
  const svg = Buffer.from(sampleFarmMapSvg, "utf8");
  const storagePath = await saveBillBuffer({
    ownerId: ctx.session.user.id,
    projectId,
    originalName: "klipfontein-farm-map.svg",
    buffer: svg,
    ext: ".svg",
  });

  const production = ctx.project.stages.find((stage) => stage.programmeStage.slug === "production-assessment");
  const precision = ctx.project.stages.find((stage) => stage.programmeStage.slug === "precision-design");
  const roadmap = ctx.project.stages.find((stage) => stage.programmeStage.slug === "roadmap");

  await prisma.$transaction(async (tx) => {
    if (production) {
      await tx.projectStage.update({
        where: { id: production.id },
        data: { payload: sample.production as Prisma.InputJsonValue },
      });
    }
    if (precision) {
      await tx.projectStage.update({
        where: { id: precision.id },
        data: { payload: sample.precision as Prisma.InputJsonValue },
      });
    }
    if (roadmap) {
      await tx.projectStage.update({
        where: { id: roadmap.id },
        data: { payload: sample.roadmap as Prisma.InputJsonValue },
      });
    }
    await tx.projectFile.create({
      data: {
        projectId,
        projectStageId: ctx.record.id,
        kind: "MAP",
        originalName: "klipfontein-farm-map.svg",
        mimeType: "image/svg+xml",
        storagePath,
        sizeBytes: svg.byteLength,
      },
    });
    await tx.project.update({
      where: { id: projectId },
      data: { siteName: sample.brief.name, location: "Midrand" },
    });
  });

  const maps = ctx.record.files.filter((item) => item.kind === "MAP").length + 1;
  await persistStage({
    projectId,
    stageId: ctx.record.id,
    payload: sample.brief as Prisma.InputJsonValue,
    checklist: applyChecklist(ctx.record.checklist, farmBriefChecklist(sample.brief, maps)),
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath(DOMAIN, projectId, "farm-brief"),
  });
  redirect(`${stagePath(DOMAIN, projectId, "farm-brief")}?saved=1`);
}
