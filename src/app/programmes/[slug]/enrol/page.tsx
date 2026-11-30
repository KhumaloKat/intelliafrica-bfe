import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { Footer } from "@/components/layout/Footer";
import { EnrollmentRequestForm } from "@/components/courses/EnrollmentRequestForm";
import { getPublishedCoursePageData } from "@/lib/server/courses";
import { getProgrammePageData } from "@/lib/server/workspace";
import { site } from "@/lib/data";

type ProgrammeEnrolPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ submitted?: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProgrammeEnrolPageProps) {
  const { slug } = await params;
  const programme = await getProgrammePageData(slug);
  return {
    title: programme ? `Request training — ${programme.title}` : "Request training",
    description: `Submit a training request for ${site.name}.`,
  };
}

export default async function ProgrammeEnrolPage({
  params,
  searchParams,
}: ProgrammeEnrolPageProps) {
  const { slug } = await params;
  const { submitted } = await searchParams;
  const programme = await getProgrammePageData(slug);
  const enrolSlug = programme?.courses[0]?.slug;
  const pageData = enrolSlug ? await getPublishedCoursePageData(enrolSlug) : null;
  if (!programme || !pageData) {
    notFound();
  }

  const session = await auth();
  if (session?.user?.role === "ADMIN") {
    notFound();
  }

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Training request</h6>
              <h2>{programme.title}</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 offset-lg-1">
              <div className="section-heading">
                <h2>Request this programme</h2>
                <p className="training-request-intro">
                  This requests a cohort for all {programme.stages.reduce((sum, stage) => sum + stage.courses.length, 0)} modules.
                  Submitting the form does not enrol you in the LMS. The academy
                  reviews the request and sends availability and a quotation.
                </p>
              </div>
              <EnrollmentRequestForm
                courseId={pageData.id}
                courseTitle={pageData.course.title}
                defaultName={session?.user?.name ?? undefined}
                defaultEmail={session?.user?.email ?? undefined}
                submitted={submitted === "1"}
              />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
