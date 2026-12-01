import "server-only";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Prisma } from "@prisma/client";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import type { ConsultantDomain } from "@/lib/consultant/domains";
import { prisma } from "@/lib/db";

export function stagePath(domain: string, projectId: string, slug: string) {
  return `/consultant/${domain}/projects/${projectId}/stages/${slug}`;
}

export async function ownedProjectContext(
  domain: ConsultantDomain,
  projectId: string,
  stageSlug: string,
) {
  const session = await requireStudent();
  const allowed = await canAccessDomain(session.user.id, domain);
  if (!allowed) {
    redirect(`/consultant/${domain}?error=enrol`);
  }

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      ownerId: session.user.id,
      programme: { slug: domain },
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
    redirect(`/consultant/${domain}`);
  }

  const record = project.stages.find((stage) => stage.programmeStage.slug === stageSlug);
  if (!record) {
    redirect(`/consultant/${domain}/projects/${project.id}`);
  }

  return { session, project, record };
}

export function applyChecklist(
  items: { id: string; label: string; done: boolean }[],
  state: Record<string, boolean>,
) {
  return items.map((item) => ({
    id: item.id,
    done: state[item.label] ?? item.done,
  }));
}

export async function persistStage(input: {
  projectId: string;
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

