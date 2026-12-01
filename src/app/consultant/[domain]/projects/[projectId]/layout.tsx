import { notFound } from "next/navigation";
import { ProjectRail } from "@/components/consultant/ProjectRail";
import { requireStudent } from "@/lib/auth/guards";
import { parseDomain } from "@/lib/consultant/domains";
import { getProjectForOwner } from "@/lib/server/consultant";

export default async function ProjectLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ domain: string; projectId: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam, projectId } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const project = await getProjectForOwner(projectId, session.user.id, domain);
  if (!project) notFound();

  return (
    <div className="cw-body">
      <ProjectRail
        domain={domain}
        projectId={project.id}
        projectTitle={project.title}
        stages={project.programme.stages.map((stage) => ({
          slug: stage.slug,
          number: stage.number,
          title: stage.title,
        }))}
      />
      {children}
    </div>
  );
}
