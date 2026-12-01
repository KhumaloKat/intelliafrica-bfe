import Link from "next/link";
import { notFound } from "next/navigation";
import { createClientAction } from "@/lib/consultant/actions";
import { parseDomain } from "@/lib/consultant/domains";

export default async function NewClientPage({
  params,
  searchParams,
}: {
  params: Promise<{ domain: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { domain: domainParam } = await params;
  const domain = parseDomain(domainParam);
  if (!domain) notFound();
  const { error } = await searchParams;

  return (
    <div className="cw-body is-wide">
      <main className="cw-main">
        <p className="cw-kicker">Clients</p>
        <h1>New client</h1>
        {error ? <p className="cw-error">{error}</p> : null}
        <form className="cw-form" action={createClientAction}>
          <input type="hidden" name="domain" value={domain} />
          <label>
            Name
            <input name="name" required maxLength={120} />
          </label>
          <label>
            Organisation
            <input name="organization" maxLength={160} />
          </label>
          <label>
            Email
            <input name="email" type="email" maxLength={160} />
          </label>
          <label>
            Phone
            <input name="phone" maxLength={40} />
          </label>
          <label>
            Address
            <input name="address" maxLength={200} />
          </label>
          <label>
            Notes
            <textarea name="notes" rows={4} maxLength={2000} />
          </label>
          <div className="cw-actions">
            <button className="cw-btn" type="submit">
              Save client
            </button>
            <Link className="cw-btn cw-btn-line" href={`/consultant/${domain}/clients`}>
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
