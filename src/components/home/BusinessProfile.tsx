import Link from "next/link";

const steps = [
  {
    title: "Capture the brief",
    body: "Start with the client, the site, and what is already there: drawings, bills, maps, meters, and plant.",
    image: "/images/programmes/profile-step-brief.jpg",
  },
  {
    title: "Design the system",
    body: "Lay out BMS, FMS, or EMS options so HVAC, irrigation, solar, storage, and controls sit in one plan.",
    image: "/images/programmes/profile-step-design.jpg",
  },
  {
    title: "Hand over the pack",
    body: "Prove the design, commission what was built, and leave a pack the operator can run.",
    image: "/images/programmes/profile-step-handover.jpg",
  },
];

const systems = [
  {
    slug: "energy",
    code: "EMS",
    title: "See the whole energy picture",
    image: "/images/programmes/hero-energy.jpg",
    paragraphs: [
      "An energy job is not a pile of invoices. The EMS profile turns utility bills, meters, and plant into a baseline, then into options a client can fund.",
      "Solar, storage, generators, and controls are compared against the same site, so the recommendation pack is a decision, not a catalogue.",
    ],
  },
  {
    slug: "buildings",
    code: "BMS",
    title: "See the building as a managed system",
    image: "/images/programmes/hero-buildings.jpg",
    paragraphs: [
      "A building survey becomes MEP and BMS design: HVAC, electrical, plumbing, fire, and the controls that tie them together.",
      "The same profile is used to test those controls and hand over a commissioned pack the operator can live with.",
    ],
  },
  {
    slug: "farms",
    code: "FMS",
    title: "See the farm as a production system",
    image: "/images/programmes/hero-farms.jpg",
    paragraphs: [
      "The farm brief records land, water, housing, and machinery before anyone specifies sensors or drones.",
      "Production gaps become a precision design and a phased roadmap, so investment follows the crop and the livestock, not the gadget list.",
    ],
  },
];

export function BusinessProfile() {
  return (
    <>
      <section className="ct-section ct-profile" aria-labelledby="profile-heading">
        <div className="ct-wrap">
          <h2 id="profile-heading">One job profile. Three systems.</h2>
          <p className="ct-lead">
            Energy, buildings, and farms use the same consulting shape: a
            client, a site, a system to design, and a pack to hand over.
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
      {systems.map((system, index) => (
        <section
          className={`ct-section ct-profile-feature${index % 2 === 1 ? " is-flip" : ""}`}
          key={system.slug}
        >
          <div className="ct-wrap ct-profile-grid">
            <div className="ct-profile-visual">
              <img src={system.image} alt="" />
            </div>
            <div className="ct-profile-copy">
              <p className="ct-kicker">{system.code}</p>
              <h2>{system.title}</h2>
              {system.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link className="ct-profile-link" href={`/programmes/${system.slug}`}>
                View {system.code} programme
              </Link>
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
