import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStudent } from "@/lib/auth/guards";
import { parseDomain } from "@/lib/consultant/domains";
import { listClients } from "@/lib/server/consultant";

export default async function ConsultantClientsPage({
  params,
}: {
  params: Promise<{ domain: string }>;
}) {
  const session = await requireStudent();
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();

  const clients = await listClients(session.user.id);

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">Shared</p>
        <h1>Clients</h1>
        <p className="cw-lead">
          One client list for energy, buildings, and farms.
        </p>
        <div className="cw-actions">
          <Link className="cw-btn" href={`/consultant/${domain}/clients/new`}>
            New client
          </Link>
        </div>
        <div className="cw-list">
          {clients.length === 0 ? (
            <p className="cw-muted">No clients yet.</p>
          ) : (
            clients.map((client) => (
              <article className="cw-card" key={client.id}>
                <strong>{client.name}</strong>
                <span>
                  {client.organization || "No organisation"} · {client._count.projects}{" "}
                  {client._count.projects === 1 ? "project" : "projects"}
                </span>
              </article>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
