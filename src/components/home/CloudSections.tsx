import Link from "next/link";
import { pathwaySteps } from "@/lib/data";
import { learningPaths } from "@/lib/learning-paths";
import { HomeStudy } from "@/components/home/HomeStudy";

export function CloudSections() {
  return (
    <>
      <HomeStudy />

      <section className="cloud-section cloud-section-soft" id="pathway">
        <div className="container">
          <p className="cloud-kicker">Career path</p>
          <h2>How a learner moves through the academy.</h2>
          <ol className="home-steps">
            {pathwaySteps.map((step) => (
              <li key={step.title}>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cloud-section" id="careers">
        <div className="container home-split">
          <div>
            <p className="cloud-kicker">Career pathways</p>
            <h2>Study routes, not job titles you are awarded.</h2>
            <p className="cloud-lead">
              Each name opens a recommended course sequence. It is not a placement
              or a licence.
            </p>
          </div>
          <ul className="home-roles">
            {learningPaths.map((path) => (
              <li key={path.slug}>
                <Link href={`/learning-paths#${path.slug}`}>{path.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cloud-band" id="enterprise">
        <div className="container">
          <h2>Enterprise and government training</h2>
          <p>
            Ask about a private cohort for a company, department, or academic
            group. Scope is agreed after the enquiry, not assumed here.
          </p>
          <Link className="cloud-btn" href="/contact">
            Talk to the training team
          </Link>
        </div>
      </section>
    </>
  );
}
