import Link from "next/link";
import { formatAdminDate } from "@/lib/admin/format";
import { listAdminWorkspace } from "@/lib/server/admin";
import { site } from "@/lib/data";

export const metadata = {
  title: "Workspace",
  description: `${site.name} clients and consultant projects.`,
};

export default async function AdminWorkspacePage() {
  const { programmes, clients, projects } = await listAdminWorkspace();

  return (
    <>
      <div className="admin-page-head">
        <div>
          <h1>Workspace</h1>
          <p>
            Programmes stay as courses. Clients and projects belong to the student who
            created them. Contact and enrolment are unchanged.
          </p>
        </div>
      </div>

      <section className="admin-card">
        <div className="admin-page-head">
          <h2>Programmes</h2>
          <Link href="/admin/courses">Edit courses</Link>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Programme</th>
                <th>Code</th>
                <th>Published</th>
                <th>Modules</th>
                <th>Enrollments</th>
              </tr>
            </thead>
            <tbody>
              {programmes.map((course) => (
                <tr key={course.id}>
                  <td>
                    <Link href={`/admin/courses/${course.id}`}>{course.title}</Link>
                    <div className="admin-muted">{course.slug}</div>
                  </td>
                  <td>{course.programme?.code ?? "—"}</td>
                  <td>{course.published ? "Yes" : "Draft"}</td>
                  <td>{course._count.modules}</td>
                  <td>{course._count.enrollments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin-card">
        <h2>Clients</h2>
        {clients.length === 0 ? (
          <p className="admin-empty">No clients yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Client</th>
                  <th>Owner</th>
                  <th>Projects</th>
                  <th>Added</th>
                </tr>
              </thead>
              <tbody>
                {clients.map((client) => (
                  <tr key={client.id}>
                    <td>
                      {client.name}
                      <div className="admin-muted">{client.organization ?? "—"}</div>
                    </td>
                    <td>
                      <Link href={`/admin/students/${client.owner.id}`}>
                        {client.owner.name}
                      </Link>
                      <div className="admin-muted">{client.owner.email}</div>
                    </td>
                    <td>{client._count.projects}</td>
                    <td>{formatAdminDate(client.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="admin-card">
        <h2>Projects</h2>
        {projects.length === 0 ? (
          <p className="admin-empty">No consultant projects yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Client</th>
                  <th>Programme</th>
                  <th>Stage</th>
                  <th>Files</th>
                  <th>Owner</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.id}>
                    <td>
                      {project.title}
                      <div className="admin-muted">{project.status}</div>
                    </td>
                    <td>{project.client.name}</td>
                    <td>{project.programme.shortName}</td>
                    <td>
                      {project.currentStage
                        ? `${project.currentStage.number} ${project.currentStage.title}`
                        : "—"}
                    </td>
                    <td>{project._count.files}</td>
                    <td>
                      <Link href={`/admin/students/${project.owner.id}`}>
                        {project.owner.name}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
