import "server-only";

import { prisma } from "@/lib/db";

export function listProgrammes() {
  return prisma.programme.findMany({
    orderBy: { sortOrder: "asc" },
    include: {
      stages: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export function getProgrammeBySlug(slug: string) {
  return prisma.programme.findUnique({
    where: { slug },
    include: {
      stages: { orderBy: { sortOrder: "asc" } },
    },
  });
}

export function getProgrammePageData(slug: string) {
  return prisma.programme.findUnique({
    where: { slug },
    include: {
      stages: {
        orderBy: { sortOrder: "asc" },
        include: {
          courses: {
            where: { published: true, platform: "Module" },
            orderBy: { sortOrder: "asc" },
            select: {
              slug: true,
              title: true,
              shortDescription: true,
              image: true,
            },
          },
        },
      },
      courses: {
        where: { published: true, platform: "Programme" },
        select: {
          slug: true,
          title: true,
        },
        take: 1,
      },
    },
  });
}

export function countWorkspaceRecords() {
  return Promise.all([
    prisma.programme.count(),
    prisma.programmeStage.count(),
    prisma.client.count(),
    prisma.project.count(),
    prisma.enrollment.count(),
    prisma.user.count(),
  ]);
}
