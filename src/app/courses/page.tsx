import { Footer } from "@/components/layout/Footer";
import { CourseCatalogue } from "@/components/courses/CourseCatalogue";
import { site } from "@/lib/data";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Courses",
  description: `${site.name} course catalogue.`,
};

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const courses = await getPublishedCourses();

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Training catalogue</h6>
              <h2>Courses</h2>
              <p className="page-heading-intro">
                Sixty-three modules across energy, buildings, and farms.
                Request a single module or a full programme. Duration and fees
                are confirmed with the class.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page meetings-page--catalogue" id="course-catalogue">
        <div className="container">
          <div className="row">
            <CourseCatalogue courses={courses} initialQuery={params.q ?? ""} />
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
