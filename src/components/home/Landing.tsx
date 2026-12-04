import Link from "next/link";
import type { Course } from "@/lib/courses";
import { BusinessProfile } from "@/components/home/BusinessProfile";
import { programmes, site } from "@/lib/data";

type LandingProps = { courses: Course[] };

export function Landing({ courses }: LandingProps) {
  const preview = courses.slice(0, 3);

  return (
    <div>
      <section className="ct-hero" aria-label="Highlights">
        <div className="ct-hero-viewport">
          <div className="ct-hero-track">
            <div className="ct-hero-slide">
              <div className="ct-wrap ct-hero-grid">
                <div>
                  <p className="ct-kicker">{site.name}</p>
                  <h1>
                    Building, farm, and energy <span>management</span>
                  </h1>
                  <p>
                    Train people to take a client from a brief through design,
                    commissioning, and handover. Three programmes. Four stages
                    on each job.
                  </p>
                  <div className="ct-hero-actions">
                    <Link className="ct-btn" href="/programmes">
                      View programmes
                    </Link>
                    <Link className="ct-btn ct-btn-line" href="/contact">
                      Enquire
                    </Link>
                  </div>
                </div>
                <div
                  className="ct-orbits ct-offer-marks"
                  role="img"
                  aria-label="Building, farm, and energy management"
                >
                  <img
                    className="ct-offer is-fms"
                    src="/images/areas/offer-fms.png?v=2"
                    alt=""
                  />
                  <img
                    className="ct-offer is-bms"
                    src="/images/areas/offer-bms.png?v=2"
                    alt=""
                  />
                  <img
                    className="ct-offer is-ems"
                    src="/images/areas/offer-ems.png?v=2"
                    alt=""
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="ct-stripe" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Programmes</h2>
          <p className="ct-lead">
            Energy, buildings, and farms. Each programme follows the same
            consulting workspace: a numbered stage, a deliverable, and a
            decision.
          </p>
          <div className="ct-tech">
            {programmes.map((programme) => (
              <Link className="ct-card" href={`/programmes/${programme.slug}`} key={programme.slug}>
                <img src={programme.image} alt="" />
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

      <BusinessProfile />

      {preview.length > 0 ? (
        <section className="ct-section ct-band">
          <div className="ct-wrap">
            <h2>Published courses</h2>
            <div className="ct-tech">
              {preview.map((course) => (
                <Link className="ct-card" href={`/courses/${course.slug}`} key={course.slug}>
                  {course.image ? <img src={course.image} alt="" /> : null}
                  <div>
                    <h3>{course.title}</h3>
                    <p>{course.level}</p>
                    <span>View course</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
