import Link from "next/link";
import { CredentialEmblem } from "@/components/google/CredentialEmblem";
import { credentialBySlug, gcpDisclaimer, type GcpPath, type PathStep } from "@/lib/google-paths";

function StepBadge({ step }: { step: PathStep }) {
  const credential = credentialBySlug(step.slug);
  if (!credential) return null;
  const note = step.optional ? "Optional" : step.helpful ? "Helpful foundation" : step.dashed ? "If available" : credential.note;
  return (
    <Link className="gc-step-link" href={`/courses/${credential.slug}`}>
      <CredentialEmblem kind={credential.kind} title={credential.title} note={note} />
    </Link>
  );
}

function Arrow({ dashed }: { dashed?: boolean }) {
  return <span className={dashed ? "gc-arrow is-dashed" : "gc-arrow"} aria-hidden="true" />;
}

export function GooglePathCard({ path }: { path: GcpPath }) {
  return (
    <article className={`gc-card gc-tone-${path.tone}`} id={`gcp-path-${path.id}`}>
      <header className="gc-card-head">
        <span>{path.number}</span>
        <div>
          <h3>{path.title}</h3>
          <p><strong>Best for: </strong>{path.bestFor}</p>
        </div>
      </header>
      <div className="gc-card-body">
        <div className="gc-flow">
          {path.flow.map((item, index) => {
            if ("choice" in item) {
              return (
                <div className="gc-flow-piece" key={`choice-${index}`}>
                  {index > 0 ? <Arrow /> : null}
                  <div className="gc-choice">
                    {item.choice.map((step, choiceIndex) => (
                      <div key={step.slug} className="gc-choice-item">
                        {choiceIndex > 0 ? <em>or</em> : null}
                        <StepBadge step={step} />
                      </div>
                    ))}
                  </div>
                </div>
              );
            }
            if ("split" in item) {
              return (
                <div className="gc-flow-piece" key={`split-${index}`}>
                  <Arrow />
                  <div className="gc-split">
                    {item.split.map((step) => (
                      <StepBadge key={step.slug} step={step} />
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <div className="gc-flow-piece" key={item.slug}>
                {index > 0 ? <Arrow dashed={item.dashed} /> : null}
                <StepBadge step={item} />
              </div>
            );
          })}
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
      <p className="gc-disclaimer">{gcpDisclaimer}</p>
    </article>
  );
}
