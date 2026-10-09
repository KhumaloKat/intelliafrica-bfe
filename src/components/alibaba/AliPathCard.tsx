import Link from "next/link";
import { AliBadge } from "@/components/alibaba/AliBadge";
import { aliCredentialBySlug, aliDisclaimer, type AliNode, type AliPath, type AliStep } from "@/lib/alibaba-paths";

function StepBadge({ step }: { step: AliStep }) {
  const credential = aliCredentialBySlug(step.slug);
  if (!credential) return null;
  return (
    <div className="ali-step">
      <Link className="ali-step-link" href={`/courses/${credential.slug}`}>
        <AliBadge kind={credential.kind} band={credential.band} />
      </Link>
      <p className="ali-caption">
        {credential.band}
        {step.note ? <small>{step.note}</small> : null}
      </p>
    </div>
  );
}

function Arrow({ dashed }: { dashed?: boolean }) {
  return <span className={dashed ? "ali-arrow is-dashed" : "ali-arrow"} aria-hidden="true" />;
}

function FlowNode({ node, index }: { node: AliNode; index: number }) {
  if (node.type === "choice") {
    return (
      <div className="ali-flow-piece">
        {index > 0 ? <Arrow /> : null}
        <div className="ali-choice">
          {node.options.map((option, optionIndex) => (
            <div className="ali-choice-item" key={option.slug}>
              {optionIndex > 0 ? <span className="ali-or">or</span> : null}
              <StepBadge step={option} />
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="ali-flow-piece">
      {index > 0 ? <Arrow dashed={node.step.optional} /> : null}
      <StepBadge step={node.step} />
    </div>
  );
}

export function AliPathCard({ path }: { path: AliPath }) {
  return (
    <article className={`gc-card ali-card gc-tone-${path.tone}`} id={`alibaba-path-${path.id}`}>
      <header className="gc-card-head">
        <span>{path.number}</span>
        <div>
          <h3>{path.title}</h3>
          <p><strong>Best for: </strong>{path.bestFor}</p>
        </div>
      </header>
      <div className="gc-card-body">
        <div className="ali-flow">
          {path.flow.map((node, index) => (
            <FlowNode key={node.type === "step" ? node.step.slug : node.options.map((item) => item.slug).join("-")} node={node} index={index} />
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
      <p className="gc-disclaimer">{aliDisclaimer}</p>
    </article>
  );
}
