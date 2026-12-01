import "server-only";

import { prisma } from "@/lib/db";
import type { ConsultantDomain } from "@/lib/consultant/domains";

export function listClients(ownerId: string) {
  return prisma.client.findMany({
    where: { ownerId },
    orderBy: { createdAt: "desc" },
    include: {
      _count: { select: { projects: true } },
    },
  });
}

export function listProjects(ownerId: string, domain?: ConsultantDomain) {
  return prisma.project.findMany({
    where: {
      ownerId,
      ...(domain ? { programme: { slug: domain } } : {}),
    },
    orderBy: { updatedAt: "desc" },
    include: {
      client: { select: { id: true, name: true, organization: true } },
      programme: { select: { slug: true, shortName: true, code: true } },
      currentStage: { select: { number: true, title: true, slug: true } },
    },
  });
}

export function getProjectForOwner(projectId: string, ownerId: string, domain: ConsultantDomain) {
  return prisma.project.findFirst({
    where: {
      id: projectId,
      ownerId,
      programme: { slug: domain },
    },
    include: {
      client: true,
      programme: {
        include: {
          stages: { orderBy: { sortOrder: "asc" } },
        },
      },
      currentStage: true,
      stages: {
        include: {
          programmeStage: true,
          checklist: { orderBy: { sortOrder: "asc" } },
          files: { orderBy: { createdAt: "desc" } },
        },
      },
      files: { orderBy: { createdAt: "desc" } },
    },
  });
}
