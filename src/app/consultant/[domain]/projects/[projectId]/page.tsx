import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { domainMeta, parseDomain } from "@/lib/consultant/domains";
import { getProjectForOwner } from "@/lib/server/consultant";

export default async function ProjectOverviewPage({
  params,
}: {
  params: Promise<{ domain: string; projectId: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam, projectId } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const project = await getProjectForOwner(projectId, session.user.id, domain);
  if (!project) notFound();

  const first = project.programme.stages[0];

  return (
    <main className="cw-main">
      <p className="cw-kicker">
        {project.programme.code} · {project.client.name}
      </p>
      <h1>{project.title}</h1>
      <p className="cw-lead">
        {project.siteName || project.location
          ? [project.siteName, project.location].filter(Boolean).join(" · ")
          : "Empty project. Open a stage to start the job. Stage bodies are filled in later phases."}
      </p>
      <div className="cw-actions">
        {first ? (
          <Link
            className="cw-btn"
            href={`/consultant/${domain}/projects/${project.id}/stages/${first.slug}`}
          >
            Open stage {first.number}
          </Link>
        ) : null}
        <Link className="cw-btn cw-btn-line" href={`/consultant/${domain}/projects/${project.id}/report`}>
          {domain === "farms" ? "Advisory report" : "Client report"}
        </Link>
      </div>
      <div className="cw-list">
        {project.programme.stages.map((stage) => {
          const copy = domainMeta[domain].deliverable[stage.slug];
          return (
            <Link
              className="cw-card"
              href={`/consultant/${domain}/projects/${project.id}/stages/${stage.slug}`}
              key={stage.id}
            >
              <strong>
                {stage.number} {stage.title}
              </strong>
              <span>{copy?.output ?? stage.summary}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
