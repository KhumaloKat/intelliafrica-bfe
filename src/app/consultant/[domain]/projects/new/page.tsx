import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { canAccessDomain } from "@/lib/consultant/access";
import { createProjectAction } from "@/lib/consultant/actions";
import { parseDomain } from "@/lib/consultant/domains";
import { listClients } from "@/lib/server/consultant";

export default async function NewProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ domain: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const allowed = await canAccessDomain(session.user.id, domain);
  if (!allowed) {
    notFound();
  }

  const { error } = await searchParams;
  const clients = await listClients(session.user.id);

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">Projects</p>
        <h1>New project</h1>
        <p className="cw-lead">
          Creates an empty job with the four stages for this domain.
        </p>
        {error ? <p className="cw-error">{error}</p> : null}
        {clients.length === 0 ? (
          <p>
            Add a client first.{" "}
            <Link href={`/consultant/${domain}/clients/new`}>New client</Link>
          </p>
        ) : (
          <form className="cw-form" action={createProjectAction}>
            <input type="hidden" name="domain" value={domain} />
            <label>
              Client
              <select name="clientId" required defaultValue="">
                <option value="" disabled>
                  Choose a client
                </option>
                {clients.map((client) => (
                  <option key={client.id} value={client.id}>
                    {client.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Project title
              <input name="title" required maxLength={160} />
            </label>
            <label>
              Site name
              <input name="siteName" maxLength={160} />
            </label>
            <label>
              Location
              <input name="location" maxLength={160} />
            </label>
            <div className="cw-actions">
              <button className="cw-btn" type="submit">
                Create project
              </button>
              <Link className="cw-btn cw-btn-line" href={`/consultant/${domain}/projects`}>
                Cancel
              </Link>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
