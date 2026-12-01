import "server-only";

import type { ConsultantDomain } from "@/lib/consultant/domains";
import { saveBillBuffer, safeDownloadName } from "@/lib/consultant/files";
import { prisma } from "@/lib/db";

const REPORT_STAGE: Record<ConsultantDomain, string> = {
  energy: "recommendations",
  buildings: "handover",
  farms: "roadmap",
};

export async function persistHandoverReport(input: {
  ownerId: string;
  projectId: string;
  domain: ConsultantDomain;
  title: string;
  html: string;
}) {
  const buffer = Buffer.from(input.html, "utf8");
  const filename = safeDownloadName(`${input.title}-${input.domain}-report.html`);
  const storagePath = await saveBillBuffer({
    ownerId: input.ownerId,
    projectId: input.projectId,
    originalName: filename,
    buffer,
    ext: ".html",
  });

  const stage = await prisma.projectStage.findFirst({
    where: {
      projectId: input.projectId,
      programmeStage: { slug: REPORT_STAGE[input.domain] },
    },
    select: { id: true },
  });

  await prisma.projectFile.create({
    data: {
      projectId: input.projectId,
      projectStageId: stage?.id ?? null,
      kind: "REPORT",
      originalName: filename,
      mimeType: "text/html; charset=utf-8",
      storagePath,
      sizeBytes: buffer.byteLength,
    },
  });
}
