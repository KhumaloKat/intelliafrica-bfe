import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { parseDomain } from "@/lib/consultant/domains";
import { listProjects } from "@/lib/server/consultant";

export default async function ConsultantReportsPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const projects = await listProjects(session.user.id, domain);

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">Reports</p>
        <h1>Handover packs</h1>
        <p className="cw-lead">
          Open a project report to export the four-stage pack for this domain.
        </p>
        <div className="cw-list">
          {projects.length === 0 ? (
            <p className="cw-muted">No projects to report on yet.</p>
          ) : (
            projects.map((project) => (
              <Link
                className="cw-card"
                href={`/consultant/${domain}/projects/${project.id}/report`}
                key={project.id}
              >
                <strong>{project.title}</strong>
                <span>{project.client.name} · {project.status}</span>
              </Link>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
