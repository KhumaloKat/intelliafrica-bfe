import Link from "next/link";
import { AzurePathCard } from "@/components/azure/AzurePathCard";
import { AzureShield, type ShieldKind } from "@/components/azure/AzureShield";
import { azureChooser, azurePaths, azureReplacements } from "@/lib/azure-paths";

const levels: { kind: ShieldKind; label: string; note: string }[] = [
  { kind: "fundamentals", label: "Fundamentals", note: "Entry level" },
  { kind: "associate", label: "Associate", note: "Intermediate" },
  { kind: "expert", label: "Expert", note: "Advanced" },
  { kind: "specialty", label: "Specialty", note: "Domain specific" },
];

export function AzurePathList() {
  return (
    <section className="gc-paths" aria-label="Microsoft Azure study paths">
      <div className="gc-paths-head">
        <p>Microsoft Azure study paths</p>
        <h2>Choose a path, then open the course</h2>
        <p>
          Each shield is a study target. The shade marks fundamentals, associate, or expert.
          IntelliAfrica teaches the topic. It does not issue the Microsoft credential.
          Retired exams are omitted. The path shows the credential that replaced them.
        </p>
      </div>
      <div className="gc-legend">
        <div><i className="az-swatch az-swatch-fundamentals" /> Fundamentals</div>
        <div><i className="az-swatch az-swatch-associate" /> Associate</div>
        <div><i className="az-swatch az-swatch-expert" /> Expert</div>
        <div><span className="az-arrow" /> Recommended</div>
        <div><span className="az-arrow is-dashed" /> Optional</div>
      </div>
      <div className="gc-path-grid">
        {azurePaths.map((path) => (
          <AzurePathCard key={path.id} path={path} />
        ))}
        <article className="gc-card az-card gc-tone-violet" id="azure-path-applied-skills">
          <header className="gc-card-head">
            <span>12</span>
            <div>
              <h3>Credential levels and Applied Skills</h3>
              <p><strong>Best for: </strong>Professionals who want a hands-on task alongside a role credential.</p>
            </div>
          </header>
          <div className="gc-card-body">
            <div className="az-flow az-level-row">
              {levels.map((level) => (
                <div className="az-step" key={level.kind}>
                  <AzureShield kind={level.kind} />
                  <p className="az-caption">{level.label}<small>{level.note}</small></p>
                </div>
              ))}
            </div>
            <aside>
              <p>Role credentials are exam-based study targets. Applied Skills are short, scenario-based practice for a product or task. They can sit beside a certification path. IntelliAfrica does not award either.</p>
              <p><strong>Applied Skills: </strong>focused practice, a real task, and a check of practical skill.</p>
            </aside>
          </div>
        </article>
      </div>
      <div className="gc-chooser">
        <h3>How to choose</h3>
        <div>
          {azureChooser.map((item) => (
            <Link key={item.pathId} href={`#azure-path-${item.pathId}`}>
              <strong>{item.question}</strong>
              <span>{item.answer}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="az-changes">
        <h3>Current credentials in place of retired exams</h3>
        <ul>
          {azureReplacements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
