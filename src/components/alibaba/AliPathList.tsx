import Link from "next/link";
import { AliPathCard } from "@/components/alibaba/AliPathCard";
import { aliChooser, aliPaths } from "@/lib/alibaba-paths";

export function AliPathList() {
  return (
    <section className="gc-paths" aria-label="Alibaba Cloud study paths">
      <div className="gc-paths-head">
        <p>Alibaba Cloud study paths</p>
        <h2>Choose a path, then open the course</h2>
        <p>
          Each emblem is a study target from the Alibaba Cloud Academy chart.
          Practitioner, associate, professional, and expert are the four levels.
          A dashed arrow marks a step the chart labelled as planned.
          IntelliAfrica teaches the topic. It does not issue the Alibaba Cloud credential.
        </p>
      </div>
      <div className="gc-path-grid">
        {aliPaths.map((path) => (
          <AliPathCard key={path.id} path={path} />
        ))}
      </div>
      <div className="gc-chooser">
        <h3>How to choose</h3>
        <div>
          {aliChooser.map((item) => (
            <Link key={item.pathId} href={`#alibaba-path-${item.pathId}`}>
              <strong>{item.question}</strong>
              <span>{item.answer}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
