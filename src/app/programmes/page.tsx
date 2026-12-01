import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { programmes, site } from "@/lib/data";

export const metadata = {
  title: "Programmes",
  description: `Energy, buildings, and farms programmes at ${site.name}.`,
};

export default function ProgrammesPage() {
  return (
    <>
      <section className="ct-page-hero">
        <div className="ct-wrap">
          <p className="ct-kicker">{site.name}</p>
          <h1>Three programmes</h1>
          <p className="ct-lead">
            Energy, buildings, and farms. Each programme is 21 modules on a
            four-stage consulting job. Request a cohort, or open a single
            module.
          </p>
        </div>
      </section>
      <section className="ct-section">
        <div className="ct-wrap">
          <div className="ct-tech">
            {programmes.map((programme) => (
              <Link
                className="ct-card"
                href={`/programmes/${programme.slug}`}
                key={programme.slug}
              >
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
      <Footer />
    </>
  );
}
