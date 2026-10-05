import { Footer } from "@/components/layout/Footer";
import { aboutContent } from "@/lib/data";

export function AboutSection() {
  return (
    <>
      <section className="ct-page-hero">
        <div className="ct-wrap">
          <p className="ct-kicker">{aboutContent.eyebrow}</p>
          <h1>{aboutContent.title}</h1>
          <p className="ct-lead">{aboutContent.intro}</p>
        </div>
      </section>
      <section className="ct-section">
        <div className="ct-wrap ct-about-copy">
          {aboutContent.sections.map((section) => (
            <p key={section.title}>
              <strong>{section.title}. </strong>
              {section.body}
            </p>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
