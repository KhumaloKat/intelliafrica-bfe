import { Footer } from "@/components/layout/Footer";
import { CourseCatalogue } from "@/components/courses/CourseCatalogue";
import { site } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cloud & AI courses",
  description: `${site.name} course catalogue for cloud computing, artificial intelligence, data, DevOps, security, and FinOps.`,
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const courses = await getPublishedCourses();

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Cloud and AI training</h6>
              <h2>Courses</h2>
              <p className="page-heading-intro">
                Filter the catalogue by All, AWS, Google Cloud, MS Azure, FinOps, or Alibaba Cloud.
                Duration and fees are added when a cohort is confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page" id="course-catalogue">
        <div className="container">
          <div className="row">
            <CourseCatalogue
              courses={courses}
              initialQuery={params.q ?? ""}
              initialCategory={params.category ?? ""}
            />
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
