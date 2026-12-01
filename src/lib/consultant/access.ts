import "server-only";

import { prisma } from "@/lib/db";
import type { ConsultantDomain } from "@/lib/consultant/domains";

export async function canAccessDomain(userId: string, domain: ConsultantDomain) {
  const enrollment = await prisma.enrollment.findFirst({
    where: {
      userId,
      status: { in: ["ACTIVE", "COMPLETED"] },
      course: {
        published: true,
        programme: { slug: domain },
      },
    },
    select: { id: true },
  });
  return Boolean(enrollment);
}

export async function listAccessibleDomains(userId: string) {
  const rows = await prisma.enrollment.findMany({
    where: {
      userId,
      status: { in: ["ACTIVE", "COMPLETED"] },
      course: {
        published: true,
        programmeId: { not: null },
      },
    },
    select: {
      course: {
        select: {
          programme: { select: { slug: true } },
        },
      },
    },
  });

  return new Set(
    rows
      .map((row) => row.course.programme?.slug)
      .filter((slug): slug is string => Boolean(slug)),
  );
}
