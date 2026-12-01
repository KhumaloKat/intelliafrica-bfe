import Link from "next/link";
import { logoutAction } from "@/lib/auth/actions";
import {
  CONSULTANT_DOMAINS,
  domainMeta,
  type ConsultantDomain,
} from "@/lib/consultant/domains";
import { site } from "@/lib/data";

type ConsultantChromeProps = {
  domain: ConsultantDomain;
  name: string;
};

export function ConsultantChrome({ domain, name }: ConsultantChromeProps) {
  const meta = domainMeta[domain];

  return (
    <header className="cw-top">
      <Link className="cw-brand" href={`/consultant/${domain}`}>
        <img src="/intelliafrica-logo.png" alt="" />
        <span>{site.shortName}</span>
      </Link>
      <nav className="cw-nav" aria-label="Workspace">
        <Link href={`/consultant/${domain}/clients`}>Clients</Link>
        <div className="cw-domains" aria-label="Domain">
          {CONSULTANT_DOMAINS.map((item) => (
            <Link
              key={item}
              href={`/consultant/${item}`}
              className={item === domain ? "is-on" : undefined}
            >
              {domainMeta[item].label}
            </Link>
          ))}
        </div>
        <Link href={`/consultant/${domain}`}>{meta.workspace}</Link>
        <Link href={`/consultant/${domain}/projects`}>Projects</Link>
        <Link href={`/consultant/${domain}/reports`}>Reports</Link>
      </nav>
      <div className="cw-user">
        <span>{name}</span>
        <Link href="/student/dashboard">Lessons</Link>
        <form action={logoutAction}>
          <button type="submit">Logout</button>
        </form>
      </div>
    </header>
  );
}
