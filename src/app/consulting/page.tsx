import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { programmes, site } from "@/lib/data";

export const metadata = {
  title: "Consulting",
  description: `Consulting for building, farm, and energy management systems at ${site.name}.`,
};

const stages = [
  {
    number: "01",
    title: "Brief",
    body: "Client, site, assets, bills, drawings, and what is already running.",
  },
  {
    number: "02",
    title: "Design",
    body: "MEP, BMS, FMS, or EMS options on the same site, with assumptions written down.",
  },
  {
    number: "03",
    title: "Prove",
    body: "Controls tests, metering, and pass or fail notes before anything is called live.",
  },
  {
    number: "04",
    title: "Handover",
    body: "Commissioning checklist, findings, and a pack the operator can run.",
  },
];

const steps = [
  {
    title: "Capture the brief",
    body: "Start with the client and the site, not a product list.",
    image: "/images/programmes/profile-step-brief.jpg",
  },
  {
    title: "Design the system",
    body: "Put HVAC, irrigation, solar, storage, and controls in one plan.",
    image: "/images/programmes/profile-step-design.jpg",
  },
  {
    title: "Hand over the pack",
    body: "Leave a commissioned record, not a slide deck.",
    image: "/images/programmes/profile-step-handover.jpg",
  },
];

export default function ConsultingPage() {
  return (
    <>
      <section className="ct-page-hero ct-programme-hero">
        <div className="ct-wrap ct-programme-hero-grid">
          <div className="ct-programme-hero-copy">
            <nav className="ct-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <span>Consulting</span>
            </nav>
            <h1>Consulting for buildings, farms, and energy</h1>
            <p className="ct-lead">
              The same four-stage job we teach in the academy is the job we
              run with a client: a brief, a system design, proof, and a
              handover pack.
            </p>
            <div className="ct-hero-actions">
              <Link className="ct-btn" href="/contact">
                Request a consulting conversation
              </Link>
            </div>
          </div>
          <div className="ct-programme-hero-visual">
            <img
              src="/images/programmes/hero-buildings.jpg"
              alt="Building management system overview"
            />
          </div>
        </div>
      </section>

      <section className="ct-section">
        <div className="ct-wrap">
          <h2>How a consulting job is framed</h2>
          <p className="ct-lead">
            Energy, buildings, and farms use one profile. The site changes.
            The sequence does not.
          </p>
          <ol className="ct-sequence ct-stages">
            {stages.map((stage) => (
              <li key={stage.number}>
                <strong>
                  <em>{stage.number}</em>
                  {stage.title}
                </strong>
                <span>{stage.body}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ct-section ct-profile">
        <div className="ct-wrap">
          <h2>What we deliver</h2>
          <p className="ct-lead">
            A consulting engagement ends with a pack the operator can use,
            not a vendor quote sitting on its own.
          </p>
          <ol className="ct-profile-steps">
            {steps.map((step, index) => (
              <li key={step.title}>
                <img src={step.image} alt="" />
                <h3>
                  {index + 1}. {step.title}
                </h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Three systems</h2>
          <p className="ct-lead">
            Ask for one domain or an integrated site. Training cohorts use
            the same method.
          </p>
          <div className="ct-tech">
            {programmes.map((programme) => (
              <Link
                className="ct-card"
                href={`/programmes/${programme.slug}`}
                key={programme.slug}
              >
                <img src={programme.heroImage} alt="" />
                <div>
                  <p className="ct-kicker">{programme.code}</p>
                  <h3>{programme.title}</h3>
                  <p>{programme.summary}</p>
                  <span>View programme</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ct-section ct-band">
        <div className="ct-wrap">
          <h2>Start a conversation</h2>
          <p className="ct-lead">
            Use the contact form for a site, a corporate cohort, or a
            consulting brief. Duration and fees are confirmed with the
            class or the job.
          </p>
          <div className="ct-hero-actions">
            <Link className="ct-btn" href="/contact">
              Contact the academy
            </Link>
            <Link className="ct-btn ct-btn-ghost" href="/programmes">
              View programmes
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
