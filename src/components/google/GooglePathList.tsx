import Link from "next/link";
import { GooglePathCard } from "@/components/google/GooglePathCard";
import { gcpChooser, gcpPaths } from "@/lib/google-paths";

export function GooglePathList() {
  return (
    <section className="gc-paths" aria-label="Google Cloud study paths">
      <div className="gc-paths-head">
        <p>Google Cloud study paths</p>
        <h2>Choose a path, then open the course</h2>
        <p>
          Each emblem is a study target. The colour marks entry certificate, foundational, associate, or professional level.
          IntelliAfrica teaches the topic. It does not issue the Google credential.
        </p>
      </div>
      <div className="gc-legend">
        <div><i className="gc-swatch gc-swatch-certificate" /> Certificate, entry level</div>
        <div><i className="gc-swatch gc-swatch-foundational" /> Foundational</div>
        <div><i className="gc-swatch gc-swatch-associate" /> Associate</div>
        <div><i className="gc-swatch gc-swatch-professional" /> Professional</div>
        <div><span className="gc-arrow" /> Recommended</div>
        <div><span className="gc-arrow is-dashed" /> Optional</div>
      </div>
      <div className="gc-path-grid">
        {gcpPaths.map((path) => (
          <GooglePathCard key={path.id} path={path} />
        ))}
      </div>
      <div className="gc-chooser">
        <h3>How to choose</h3>
        <div>
          {gcpChooser.map((item) => (
            <Link key={item.pathId + item.question} href={`#gcp-path-${item.pathId}`}>
              <strong>{item.question}</strong>
              <span>{item.answer}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
