import Link from "next/link";
import { AzureShield } from "@/components/azure/AzureShield";
import { azureCredentialBySlug, azureDisclaimer, type AzurePath, type AzureStep } from "@/lib/azure-paths";

function StepBadge({ step }: { step: AzureStep }) {
  const credential = azureCredentialBySlug(step.slug);
  if (!credential) return null;
  const note = step.optional ? "Optional" : step.note;
  return (
    <div className="az-step">
      <Link className="az-step-link" href={`/courses/${credential.slug}`}>
        <AzureShield code={credential.code} kind={credential.kind} />
      </Link>
      <p className="az-caption">
        {credential.title}
        {note ? <small>{note}</small> : null}
      </p>
    </div>
  );
}

function Arrow({ dashed }: { dashed?: boolean }) {
  return <span className={dashed ? "az-arrow is-dashed" : "az-arrow"} aria-hidden="true" />;
}

export function AzurePathCard({ path }: { path: AzurePath }) {
  return (
    <article className={`gc-card az-card gc-tone-${path.tone}`} id={`azure-path-${path.id}`}>
      <header className="gc-card-head">
        <span>{path.number}</span>
        <div>
          <h3>{path.title}</h3>
          <p><strong>Best for: </strong>{path.bestFor}</p>
        </div>
      </header>
      <div className="gc-card-body">
        <div className="az-flow">
          {path.flow.map((item, index) => (
            <div className="az-flow-piece" key={item.slug}>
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
      <p className="gc-disclaimer">{azureDisclaimer}</p>
    </article>
  );
}
