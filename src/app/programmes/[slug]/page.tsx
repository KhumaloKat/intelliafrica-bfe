import Link from "next/link";
import { notFound } from "next/navigation";
import { CourseCaseCard } from "@/components/courses/CourseCaseCard";
import { Footer } from "@/components/layout/Footer";
import { getProgramme } from "@/lib/data";
import { getProgrammePageData } from "@/lib/server/workspace";

type ProgrammePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProgrammePageProps) {
  const { slug } = await params;
  const programme = await getProgrammePageData(slug);
  if (!programme) {
    return { title: "Programme" };
  }
  return {
    title: programme.title,
    description: programme.summary,
  };
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { slug } = await params;
  const programme = await getProgrammePageData(slug);
  if (!programme) {
    notFound();
  }

  const enrolSlug = programme.courses[0]?.slug;
  const moduleCount = programme.stages.reduce((sum, stage) => sum + stage.courses.length, 0);
  const heroImage = getProgramme(programme.slug)?.heroImage;

  return (
    <>
      <section className="ct-page-hero ct-programme-hero">
        <div className="ct-wrap ct-programme-hero-grid">
          <div className="ct-programme-hero-copy">
            <nav className="ct-crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">›</span>
              <Link href="/programmes">Programmes</Link>
              <span aria-hidden="true">›</span>
              <span>{programme.code}</span>
            </nav>
            <h1>{programme.title}</h1>
            <p className="ct-lead">{programme.summary}</p>
            <div className="ct-hero-actions">
              {enrolSlug ? (
                <Link className="ct-btn" href={`/programmes/${programme.slug}/enrol`}>
                  Request this programme
                </Link>
              ) : (
                <Link className="ct-btn" href="/contact">
                  Enquire
                </Link>
              )}
            </div>
          </div>
          {heroImage ? (
            <div className="ct-programme-hero-visual">
              <img src={heroImage} alt={`${programme.title} overview`} />
            </div>
          ) : null}
        </div>
      </section>
      <section className="ct-section">
        <div className="ct-wrap">
          <h2>Four stages</h2>
          <p className="ct-lead">
            {moduleCount} modules sit under the consulting job. Request a
            cohort for the whole programme, or open a single module.
          </p>
          <ol className="ct-sequence ct-stages">
            {programme.stages.map((stage) => (
              <li key={stage.id}>
                <strong>
                  <em>{stage.number}</em>
                  {stage.title}
                </strong>
                <span>{stage.summary}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      {programme.stages.map((stage) => (
        <section className="ct-section ct-band" key={stage.id}>
          <div className="ct-wrap">
            <p className="ct-kicker">
              Stage {stage.number}
            </p>
            <h2>{stage.title}</h2>
            <p className="ct-lead">{stage.summary}</p>
            <div className="case-card-grid case-card-grid--programme">
              {stage.courses.map((course) => (
                <CourseCaseCard
                  key={course.slug}
                  href={`/courses/${course.slug}`}
                  title={course.title}
                  description={course.shortDescription}
                  image={course.image}
                  tags={["Module", stage.title]}
                />
              ))}
            </div>
          </div>
        </section>
      ))}
      <Footer />
    </>
  );
}
