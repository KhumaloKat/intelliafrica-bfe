"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseDomain } from "@/lib/consultant/domains";
import { ownedProjectContext, stagePath } from "@/lib/consultant/workspace";
import { prisma } from "@/lib/db";

export async function completeProjectStageAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const stageSlug = String(formData.get("stageSlug") ?? "");
  const domain = parseDomain(String(formData.get("domain") ?? ""));
  if (!domain) {
    redirect("/consultant/energy");
  }

  const ctx = await ownedProjectContext(domain, projectId, stageSlug);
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

  revalidatePath(stagePath(domain, projectId, stageSlug));
  redirect(
    nextTemplate
      ? stagePath(domain, projectId, nextTemplate.slug)
      : `/consultant/${domain}/projects/${projectId}/report`,
  );
}
