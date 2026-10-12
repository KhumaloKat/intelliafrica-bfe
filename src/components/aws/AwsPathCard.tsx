import Link from "next/link";
import { AwsHex } from "@/components/aws/AwsHex";
import {
  awsCredentialBySlug,
  awsDisclaimer,
  awsNodes,
  isAwsGroup,
  type AwsPath,
  type AwsStep,
} from "@/lib/aws-paths";

function StepBadge({ step }: { step: AwsStep }) {
  const credential = awsCredentialBySlug(step.slug);
  if (!credential) return null;
  const note = step.note ?? credential.note ?? (step.optional ? "Optional" : undefined);
  return (
    <div className="aws-step">
      <Link className="aws-step-link" href={`/courses/${credential.slug}`}>
        <AwsHex title={credential.title} kind={credential.kind} />
      </Link>
      {note ? <p className="aws-note">{note}</p> : null}
    </div>
  );
}

function Arrow({ dashed }: { dashed?: boolean }) {
  return <span className={dashed ? "aws-arrow is-dashed" : "aws-arrow"} aria-hidden="true" />;
}

export function AwsPathCard({ path }: { path: AwsPath }) {
  return (
    <article className={`gc-card aws-card gc-tone-${path.tone}`} id={`aws-path-${path.id}`}>
      <header className="gc-card-head">
        <span>{path.number}</span>
        <div>
          <h3>{path.title}</h3>
          <p><strong>Best for: </strong>{path.bestFor}</p>
        </div>
      </header>
      <div className="gc-card-body">
        <div className={awsNodes(path.flow).length > 4 ? "aws-flow is-compact" : "aws-flow"}>
          {path.flow.map((item, index) =>
            isAwsGroup(item) ? (
              <div
                className={item.stack ? "aws-branch is-stack" : "aws-branch"}
                key={item.group.map((step) => step.slug).join("-")}
              >
                {item.group.map((step) => (
                  <StepBadge key={step.slug} step={step} />
                ))}
              </div>
            ) : (
              <div className="aws-flow-piece" key={`${item.slug}-${index}`}>
                {index > 0 ? <Arrow dashed={item.optional} /> : null}
                <StepBadge step={item} />
              </div>
            ),
          )}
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
      <p className="gc-disclaimer">{awsDisclaimer}</p>
    </article>
  );
}
