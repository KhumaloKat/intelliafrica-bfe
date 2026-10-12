import Link from "next/link";
import { AwsPathCard } from "@/components/aws/AwsPathCard";
import { awsChooser, awsPaths, awsUpdates } from "@/lib/aws-paths";

export function AwsPathList() {
  return (
    <section className="gc-paths" aria-label="AWS study paths">
      <div className="gc-paths-head">
        <p>AWS study paths</p>
        <h2>Choose a path, then open the course</h2>
        <p>
          Each hexagon is a study target. The colour marks foundational, associate, professional, or specialty.
          A bar beside the row is a Dive Deep choice. IntelliAfrica teaches the topic. It does not issue the AWS credential.
        </p>
      </div>
      <div className="gc-legend">
        <div><i className="aws-swatch aws-swatch-foundational" /> Foundational</div>
        <div><i className="aws-swatch aws-swatch-associate" /> Associate</div>
        <div><i className="aws-swatch aws-swatch-professional" /> Professional</div>
        <div><i className="aws-swatch aws-swatch-specialty" /> Specialty</div>
        <div><span className="aws-arrow" /> Recommended</div>
        <div><span className="aws-arrow is-dashed" /> Optional</div>
      </div>
      <div className="gc-path-grid">
        {awsPaths.map((path) => (
          <AwsPathCard key={path.id} path={path} />
        ))}
      </div>
      <div className="gc-chooser">
        <h3>How to choose</h3>
        <div>
          {awsChooser.map((item) => (
            <Link key={item.pathId} href={`#aws-path-${item.pathId}`}>
              <strong>{item.question}</strong>
              <span>{item.answer}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="aws-updates">
        <h3>Key updates for 2026</h3>
        <ul>
          {awsUpdates.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
