import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/data";
import { platformPages } from "@/lib/platform-pages";
import { getPublishedCourses } from "@/lib/server/courses";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Cloud platforms",
  description: `AWS, Microsoft Azure, Google Cloud, FinOps, and Alibaba Cloud training on ${site.name}.`,
};

export default async function PlatformsPage() {
  const courses = await getPublishedCourses();

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Cloud platforms</h6>
              <h2>Azure, Google Cloud, AWS, FinOps, and Alibaba Cloud</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="meetings-page">
        <div className="container vp-index">
          {platformPages.map((page) => {
            const titles = page.order
              .map((slug) => courses.find((course) => course.slug === slug)?.title)
              .filter((title) => title !== undefined);
            return (
              <Link
                className={`vp-index-card vp-index-${page.theme}`}
                href={`/platforms/${page.slug}`}
                key={page.slug}
              >
                <div>
                  <p>{page.kicker}</p>
                  <h2>{page.title}</h2>
                  <ol>
                    {titles.map((title, index) => (
                      <li key={title}>
                        <span>{index + 1}</span>
                        {title}
                      </li>
                    ))}
                  </ol>
                  <strong>Open this platform</strong>
                </div>
                <img src={page.image} alt="" />
              </Link>
            );
          })}
        </div>
        <Footer />
      </section>
    </>
  );
}
