import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import { parseDomain } from "@/lib/consultant/domains";
import { listProjects } from "@/lib/server/consultant";

export default async function ConsultantProjectsPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const [allowed, projects] = await Promise.all([
    canAccessDomain(session.user.id, domain),
    listProjects(session.user.id, domain),
  ]);

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">Workspace</p>
        <h1>Projects</h1>
        <p className="cw-lead">Jobs in this domain. Clients are shared.</p>
        <div className="cw-actions">
          {allowed ? (
            <Link className="cw-btn" href={`/consultant/${domain}/projects/new`}>
              New project
            </Link>
          ) : (
            <Link className="cw-btn" href={`/programmes/${domain}`}>
              Enrol to create a project
            </Link>
          )}
        </div>
        <div className="cw-list">
          {projects.length === 0 ? (
            <p className="cw-muted">No projects yet.</p>
          ) : (
            projects.map((project) => (
              <Link
                className="cw-card"
                href={`/consultant/${domain}/projects/${project.id}`}
                key={project.id}
              >
                <strong>{project.title}</strong>
                <span>
                  {project.client.name}
                  {project.siteName ? ` · ${project.siteName}` : ""}
                  {project.currentStage
                    ? ` · ${project.currentStage.number} ${project.currentStage.title}`
                    : ""}
                </span>
              </Link>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
