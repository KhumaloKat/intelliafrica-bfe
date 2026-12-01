"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import { parseDomain } from "@/lib/consultant/domains";
import {
  auditChecklistState,
  baselineChecklistState,
  designChecklistState,
  parseEnergyAudit,
  parseEnergyBaseline,
  parseEnergyDesign,
  parseEnergyRecommendations,
  recommendationsChecklistState,
  sampleBillCsv,
  midrandEnergySample,
  type EnergyAuditPayload,
  type EnergyBaselinePayload,
  type EnergyDesignPayload,
  type EnergyRecommendationsPayload,
} from "@/lib/consultant/energy";
import { assertBillFile, removeStoredFile, saveBillBuffer } from "@/lib/consultant/files";
import { prisma } from "@/lib/db";

type StageSlug = "energy-audit" | "baseline-analysis" | "solution-design" | "recommendations";

function stagePath(domain: string, projectId: string, slug: string) {
  return `/consultant/${domain}/projects/${projectId}/stages/${slug}`;
}

async function ownedEnergyContext(projectId: string, stageSlug: string) {
  const session = await requireStudent();
  const allowed = await canAccessDomain(session.user.id, "energy");
  if (!allowed) {
    redirect("/consultant/energy?error=enrol");
  }

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      ownerId: session.user.id,
      programme: { slug: "energy" },
    },
    include: {
      programme: { include: { stages: { orderBy: { sortOrder: "asc" } } } },
      stages: {
        include: {
          programmeStage: true,
          checklist: true,
          files: true,
        },
      },
    },
  });
  if (!project) {
    redirect("/consultant/energy");
  }

  const record = project.stages.find((stage) => stage.programmeStage.slug === stageSlug);
  if (!record) {
    redirect(`/consultant/energy/projects/${project.id}`);
  }

  return { session, project, record };
}

function applyChecklist(
  items: { id: string; label: string; done: boolean }[],
  state: Record<string, boolean>,
) {
  return items.map((item) => ({
    id: item.id,
    done: state[item.label] ?? item.done,
  }));
}

async function persistStage(input: {
  projectId: string;
  ownerId: string;
  stageId: string;
  payload: Prisma.InputJsonValue;
  checklist: { id: string; done: boolean }[];
  markInProgress: boolean;
  path: string;
}) {
  await prisma.$transaction([
    prisma.projectStage.update({
      where: { id: input.stageId },
      data: {
        payload: input.payload,
        ...(input.markInProgress
          ? { status: "IN_PROGRESS" as const, startedAt: new Date() }
          : {}),
      },
    }),
    ...input.checklist.map((item) =>
      prisma.checklistItem.update({
        where: { id: item.id },
        data: { done: item.done },
      }),
    ),
    prisma.project.update({
      where: { id: input.projectId },
      data: { updatedAt: new Date() },
    }),
  ]);
  revalidatePath(input.path);
}

export async function saveEnergyAuditAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "energy-audit");
  let payload: EnergyAuditPayload;
  try {
    payload = parseEnergyAudit(JSON.parse(String(formData.get("payload") ?? "{}")));
  } catch {
    redirect(`${stagePath("energy", projectId, "energy-audit")}?error=${encodeURIComponent("Could not save the audit.")}`);
  }

  const bills = ctx.record.files.filter((file) => file.kind === "BILL").length;
  const checklist = applyChecklist(ctx.record.checklist, auditChecklistState(payload, bills));
  const markInProgress = ctx.record.status === "NOT_STARTED";
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist,
    markInProgress,
    path: stagePath("energy", projectId, "energy-audit"),
  });
  redirect(`${stagePath("energy", projectId, "energy-audit")}?saved=1`);
}

export async function saveEnergyBaselineAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "baseline-analysis");
  let payload: EnergyBaselinePayload;
  try {
    payload = parseEnergyBaseline(JSON.parse(String(formData.get("payload") ?? "{}")));
  } catch {
    redirect(`${stagePath("energy", projectId, "baseline-analysis")}?error=${encodeURIComponent("Could not save the baseline.")}`);
  }
  payload = { ...payload, ranAt: new Date().toISOString() };
  const checklist = applyChecklist(ctx.record.checklist, baselineChecklistState(payload));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist,
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath("energy", projectId, "baseline-analysis"),
  });
  redirect(`${stagePath("energy", projectId, "baseline-analysis")}?saved=1`);
}

export async function saveEnergyDesignAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "solution-design");
  let payload: EnergyDesignPayload;
  try {
    payload = parseEnergyDesign(JSON.parse(String(formData.get("payload") ?? "{}")));
  } catch {
    redirect(`${stagePath("energy", projectId, "solution-design")}?error=${encodeURIComponent("Could not save the design.")}`);
  }
  const checklist = applyChecklist(ctx.record.checklist, designChecklistState(payload));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist,
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath("energy", projectId, "solution-design"),
  });
  redirect(`${stagePath("energy", projectId, "solution-design")}?saved=1`);
}

export async function saveEnergyRecommendationsAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "recommendations");
  let payload: EnergyRecommendationsPayload;
  try {
    payload = parseEnergyRecommendations(JSON.parse(String(formData.get("payload") ?? "{}")));
  } catch {
    redirect(`${stagePath("energy", projectId, "recommendations")}?error=${encodeURIComponent("Could not save recommendations.")}`);
  }
  const checklist = applyChecklist(ctx.record.checklist, recommendationsChecklistState(payload));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: payload as Prisma.InputJsonValue,
    checklist,
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath("energy", projectId, "recommendations"),
  });
  redirect(`${stagePath("energy", projectId, "recommendations")}?saved=1`);
}

export async function uploadEnergyBillAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "energy-audit");
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    redirect(`${stagePath("energy", projectId, "energy-audit")}?error=${encodeURIComponent("Choose a bill file.")}`);
  }

  let ext: string;
  try {
    ext = assertBillFile(file);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not upload that file.";
    redirect(`${stagePath("energy", projectId, "energy-audit")}?error=${encodeURIComponent(message)}`);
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
      kind: "BILL",
      originalName: file.name.slice(0, 180),
      mimeType: file.type || "application/octet-stream",
      storagePath,
      sizeBytes: file.size,
    },
  });

  const audit = parseEnergyAudit(ctx.record.payload);
  const bills = ctx.record.files.filter((item) => item.kind === "BILL").length + 1;
  const checklist = applyChecklist(ctx.record.checklist, auditChecklistState(audit, bills));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: audit as Prisma.InputJsonValue,
    checklist,
    markInProgress: ctx.record.status === "NOT_STARTED",
    path: stagePath("energy", projectId, "energy-audit"),
  });
  redirect(`${stagePath("energy", projectId, "energy-audit")}?saved=1`);
}

export async function deleteEnergyBillAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const fileId = String(formData.get("fileId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "energy-audit");
  const file = ctx.record.files.find((item) => item.id === fileId);
  if (file) {
    await prisma.projectFile.delete({ where: { id: file.id } });
    await removeStoredFile(file.storagePath);
  }
  const audit = parseEnergyAudit(ctx.record.payload);
  const bills = ctx.record.files.filter((item) => item.kind === "BILL" && item.id !== fileId).length;
  const checklist = applyChecklist(ctx.record.checklist, auditChecklistState(audit, bills));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: audit as Prisma.InputJsonValue,
    checklist,
    markInProgress: false,
    path: stagePath("energy", projectId, "energy-audit"),
  });
  redirect(`${stagePath("energy", projectId, "energy-audit")}?saved=1`);
}

export async function loadMidrandSampleAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const ctx = await ownedEnergyContext(projectId, "energy-audit");
  const sample = midrandEnergySample();
  const csv = Buffer.from(sampleBillCsv(), "utf8");
  const storagePath = await saveBillBuffer({
    ownerId: ctx.session.user.id,
    projectId,
    originalName: "midrand-civic-bills.csv",
    buffer: csv,
    ext: ".csv",
  });

  await prisma.$transaction(async (tx) => {
    await tx.projectStage.update({
      where: { id: ctx.record.id },
      data: {
        payload: sample.audit as Prisma.InputJsonValue,
        status: ctx.record.status === "NOT_STARTED" ? "IN_PROGRESS" : ctx.record.status,
        startedAt: ctx.record.startedAt ?? new Date(),
      },
    });
    const baseline = ctx.project.stages.find((stage) => stage.programmeStage.slug === "baseline-analysis");
    const design = ctx.project.stages.find((stage) => stage.programmeStage.slug === "solution-design");
    const rec = ctx.project.stages.find((stage) => stage.programmeStage.slug === "recommendations");
    if (baseline) {
      await tx.projectStage.update({
        where: { id: baseline.id },
        data: { payload: { ...sample.baseline, ranAt: new Date().toISOString() } as Prisma.InputJsonValue },
      });
    }
    if (design) {
      await tx.projectStage.update({
        where: { id: design.id },
        data: { payload: sample.design as Prisma.InputJsonValue },
      });
    }
    if (rec) {
      await tx.projectStage.update({
        where: { id: rec.id },
        data: { payload: sample.recommendations as Prisma.InputJsonValue },
      });
    }
    await tx.projectFile.create({
      data: {
        projectId,
        projectStageId: ctx.record.id,
        kind: "BILL",
        originalName: "midrand-civic-bills.csv",
        mimeType: "text/csv",
        storagePath,
        sizeBytes: csv.byteLength,
      },
    });
    await tx.project.update({
      where: { id: projectId },
      data: {
        siteName: sample.audit.facility.name,
        location: "Midrand",
      },
    });
  });

  const bills = ctx.record.files.filter((item) => item.kind === "BILL").length + 1;
  const checklist = applyChecklist(ctx.record.checklist, auditChecklistState(sample.audit, bills));
  await persistStage({
    projectId,
    ownerId: ctx.session.user.id,
    stageId: ctx.record.id,
    payload: sample.audit as Prisma.InputJsonValue,
    checklist,
    markInProgress: false,
    path: stagePath("energy", projectId, "energy-audit"),
  });
  redirect(`${stagePath("energy", projectId, "energy-audit")}?saved=1`);
}

export async function completeEnergyStageAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const stageSlug = String(formData.get("stageSlug") ?? "") as StageSlug;
  const domain = parseDomain(String(formData.get("domain") ?? "energy")) ?? "energy";
  const ctx = await ownedEnergyContext(projectId, stageSlug);

  const ordered = [...ctx.project.programme.stages].sort((a, b) => a.sortOrder - b.sortOrder);
  const index = ordered.findIndex((stage) => stage.slug === stageSlug);
  const nextTemplate = ordered[index + 1];
  const nextRecord = nextTemplate
    ? ctx.project.stages.find((stage) => stage.programmeStageId === nextTemplate.id)
    : null;

  await prisma.$transaction(async (tx) => {
    await tx.projectStage.update({
      where: { id: ctx.record.id },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
      },
    });
    if (nextRecord && nextRecord.status === "NOT_STARTED") {
      await tx.projectStage.update({
        where: { id: nextRecord.id },
        data: { status: "IN_PROGRESS", startedAt: new Date() },
      });
    }
    await tx.project.update({
      where: { id: projectId },
      data: {
        currentStageId: nextTemplate?.id ?? ctx.project.currentStageId,
        status: nextTemplate ? "ACTIVE" : "HANDOVER",
      },
    });
  });

  const nextSlug = nextTemplate?.slug ?? stageSlug;
  revalidatePath(stagePath(domain, projectId, stageSlug));
  redirect(nextTemplate ? stagePath(domain, projectId, nextSlug) : `/consultant/${domain}/projects/${projectId}/report`);
}
