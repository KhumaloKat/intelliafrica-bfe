import Link from "next/link";
import { FinOpsBadge } from "@/components/finops/FinOpsBadge";
import { FinOpsPathCard } from "@/components/finops/FinOpsPathCard";
import { finopsChooser, finopsCredentials, finopsPaths } from "@/lib/finops-paths";

export function FinOpsPathList() {
  return (
    <section className="gc-paths" aria-label="FinOps study paths">
      <div className="gc-paths-head">
        <p>FinOps study paths</p>
        <h2>Choose a path, then open the course</h2>
        <p>
          Each emblem is a study target published by the FinOps Foundation.
          The band names the credential. A dashed arrow is an optional earlier step.
          IntelliAfrica teaches the topic. It does not issue the FinOps credential.
        </p>
      </div>
      <div className="gc-legend fo-legend">
        {finopsCredentials.map((item) => (
          <div key={item.kind}>
            <FinOpsBadge kind={item.kind} />
            <span>{item.band}</span>
          </div>
        ))}
        <div><span className="fo-arrow" /> Next step</div>
        <div><span className="fo-arrow is-dashed" /> Optional</div>
      </div>
      <div className="gc-path-grid">
        {finopsPaths.map((path) => (
          <FinOpsPathCard key={path.id} path={path} />
        ))}
      </div>
      <div className="gc-chooser">
        <h3>How to choose</h3>
        <div>
          {finopsChooser.map((item) => (
            <Link key={item.pathId} href={`#finops-path-${item.pathId}`}>
              <strong>{item.question}</strong>
              <span>{item.answer}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
