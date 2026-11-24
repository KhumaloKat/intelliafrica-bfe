import Link from "next/link";
import { MarketingPage, PointGrid } from "@/components/marketing/MarketingPage";
import type { Offering } from "@/lib/profile";

export function OfferingView({ offering }: { offering: Offering }) {
  return (
    <MarketingPage kicker={offering.kicker} title={offering.title} lede={offering.lede}>
      {offering.steps ? (
        <section className="ct-section">
          <div className="ct-wrap">
            <h2>How the work is sequenced</h2>
            <ol className="ct-sequence">
              {offering.steps.map((step, index) => (
                <li key={step.title}>
                  <strong>
                    <em>{String(index + 1).padStart(2, "0")}</em>
                    {step.title}
                  </strong>
                  <span>{step.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}
      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>What a scoped engagement can include</h2>
          <PointGrid items={offering.points} />
        </div>
      </section>
      {offering.groups?.map((group) => (
        <section className="ct-section" key={group.title}>
          <div className="ct-wrap">
            <h2>{group.title}</h2>
            <ul className="ct-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </MarketingPage>
  );
}

export function GroupGrid({
  groups,
}: {
  groups: { title: string; items: string[] }[];
}) {
  return (
    <div className="ct-features">
      {groups.map((group) => (
        <article key={group.title}>
          <h3>{group.title}</h3>
          <ul className="ct-list">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

export function RelatedLinks({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  return (
    <div className="ct-hero-actions">
      {links.map((link) => (
        <Link className="ct-btn ct-btn-ghost" href={link.href} key={link.href}>
          {link.label}
        </Link>
      ))}
    </div>
  );
}
