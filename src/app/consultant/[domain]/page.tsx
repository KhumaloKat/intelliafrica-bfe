import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import { domainMeta, parseDomain } from "@/lib/consultant/domains";
import { listProjects } from "@/lib/server/consultant";
import { getProgrammeBySlug } from "@/lib/server/workspace";

export default async function ConsultantDomainPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const [programme, allowed, projects] = await Promise.all([
    getProgrammeBySlug(domain),
    canAccessDomain(session.user.id, domain),
    listProjects(session.user.id, domain),
  ]);
  if (!programme) notFound();

  const meta = domainMeta[domain];

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">{programme.code}</p>
        <h1>{meta.workspace}</h1>
        <p className="cw-lead">{programme.summary}</p>
        {!allowed ? (
          <p className="cw-lead">
            Enrol in the {programme.title} programme to open this workspace.
            You can still keep a shared client list.
          </p>
        ) : null}
        <div className="cw-actions">
          <Link className="cw-btn" href={`/consultant/${domain}/clients`}>
            Clients
          </Link>
          {allowed ? (
            <Link className="cw-btn cw-btn-line" href={`/consultant/${domain}/projects/new`}>
              New project
            </Link>
          ) : (
            <Link className="cw-btn cw-btn-line" href={`/programmes/${domain}`}>
              Request programme
            </Link>
          )}
        </div>
        <div className="cw-list">
          {projects.length === 0 ? (
            <p className="cw-muted">No projects in this domain yet.</p>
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
