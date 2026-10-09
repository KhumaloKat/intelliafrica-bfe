import Link from "next/link";
import { FinOpsBadge } from "@/components/finops/FinOpsBadge";
import { finopsCredentialBySlug, finopsDisclaimer, type FinopsPath, type FinopsStep } from "@/lib/finops-paths";

function StepBadge({ step }: { step: FinopsStep }) {
  const credential = finopsCredentialBySlug(step.slug);
  if (!credential) return null;
  const note = step.optional ? "Optional" : step.note;
  return (
    <div className="fo-step">
      <Link className="fo-step-link" href={`/courses/${credential.slug}`}>
        <FinOpsBadge kind={credential.kind} slug={credential.slug} />
      </Link>
      <p className="fo-caption">
        {credential.band}
        {note ? <small>{note}</small> : null}
      </p>
    </div>
  );
}

function Arrow({ dashed }: { dashed?: boolean }) {
  return <span className={dashed ? "fo-arrow is-dashed" : "fo-arrow"} aria-hidden="true" />;
}

export function FinOpsPathCard({ path }: { path: FinopsPath }) {
  return (
    <article className={`gc-card fo-card gc-tone-${path.tone}`} id={`finops-path-${path.id}`}>
      <header className="gc-card-head">
        <span>{path.number}</span>
        <div>
          <h3>{path.title}</h3>
          <p><strong>Best for: </strong>{path.bestFor}</p>
        </div>
      </header>
      <div className="gc-card-body">
        <div className="fo-flow">
          {path.flow.map((item, index) => (
            <div className="fo-flow-piece" key={item.slug}>
              {index > 0 ? <Arrow dashed={item.optional} /> : null}
              <StepBadge step={item} />
            </div>
          ))}
        </div>
        <aside>
          <p>{path.summary}</p>
          <p><strong>Typical roles: </strong>{path.roles.join(", ")}.</p>
        </aside>
      </div>
      <ul className="gc-topics">
        {path.topics.map((topic) => (
          <li key={topic}>{topic}</li>
        ))}
      </ul>
      <p className="gc-disclaimer">{finopsDisclaimer}</p>
    </article>
  );
}
