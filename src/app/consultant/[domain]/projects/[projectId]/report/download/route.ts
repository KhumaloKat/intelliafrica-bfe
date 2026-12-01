import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { buildingReportHtml, farmReportHtml } from "@/lib/consultant/domain-report";
import { parseDomain } from "@/lib/consultant/domains";
import {
  parseEnergyAudit,
  parseEnergyBaseline,
  parseEnergyDesign,
  parseEnergyRecommendations,
} from "@/lib/consultant/energy";
import { energyReportHtml } from "@/lib/consultant/energy-report";
import { safeDownloadName } from "@/lib/consultant/files";
import { persistHandoverReport } from "@/lib/consultant/report-file";
import { getProjectForOwner } from "@/lib/server/consultant";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ domain: string; projectId: string }> },
) {
  const session = await auth();
  if (!session?.user?.id || session.user.role !== "STUDENT") {
    return NextResponse.redirect(new URL("/login", process.env.AUTH_URL ?? "http://localhost:3001"));
  }

  const { domain: domainParam, projectId } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) {
    return new NextResponse("Not found", { status: 404 });
  }

  const project = await getProjectForOwner(projectId, session.user.id, domain);
  if (!project) {
    return new NextResponse("Not found", { status: 404 });
  }

  const site = [project.siteName, project.location].filter(Boolean).join(" · ");
  const stages = project.stages.map((stage) => ({
    slug: stage.programmeStage.slug,
    payload: stage.payload,
  }));

  let html = "";
  let kind = domain;
  if (domain === "energy") {
    html = energyReportHtml({
      title: project.title,
      client: project.client.name,
      site,
      audit: parseEnergyAudit(
        project.stages.find((stage) => stage.programmeStage.slug === "energy-audit")?.payload,
      ),
      baseline: parseEnergyBaseline(
        project.stages.find((stage) => stage.programmeStage.slug === "baseline-analysis")?.payload,
      ),
      design: parseEnergyDesign(
        project.stages.find((stage) => stage.programmeStage.slug === "solution-design")?.payload,
      ),
      recommendations: parseEnergyRecommendations(
        project.stages.find((stage) => stage.programmeStage.slug === "recommendations")?.payload,
      ),
    });
  } else if (domain === "buildings") {
    html = buildingReportHtml({
      title: project.title,
      client: project.client.name,
      site,
      stages,
    });
  } else {
    html = farmReportHtml({
      title: project.title,
      client: project.client.name,
      site,
      stages,
    });
  }

  const filename = safeDownloadName(`${project.title}-${kind}-report.html`);
  await persistHandoverReport({
    ownerId: session.user.id,
    projectId: project.id,
    domain,
    title: project.title,
    html,
  });
  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
