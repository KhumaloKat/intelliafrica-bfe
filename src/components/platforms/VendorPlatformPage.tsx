import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { AliPathList } from "@/components/alibaba/AliPathList";
import { AwsPathList } from "@/components/aws/AwsPathList";
import { AzurePathList } from "@/components/azure/AzurePathList";
import { FinOpsPathList } from "@/components/finops/FinOpsPathList";
import { GooglePathList } from "@/components/google/GooglePathList";
import { groupCoursesByTier } from "@/lib/course-tiers";
import type { Course } from "@/lib/courses";
import type { PlatformPageConfig } from "@/lib/platform-pages";

type VendorPlatformPageProps = {
  page: PlatformPageConfig;
  courses: Course[];
};

export function VendorPlatformPage({ page, courses }: VendorPlatformPageProps) {
  return (
    <div className={`vp vp-${page.theme}`}>
      <section className="vp-hero">
        <div className="vp-hero-copy">
          <p className="vp-kicker">{page.kicker}</p>
          <h1>{page.title}</h1>
          <p className="vp-lede">{page.lede}</p>
          <div className="vp-actions">
            <a className="vp-btn vp-btn-fill" href="#sequence">
              Start the sequence
            </a>
            <Link className="vp-btn vp-btn-outline" href="/contact">
              Ask about a cohort
            </Link>
          </div>
        </div>
        <div className="vp-art">
          <Image className="vp-art-photo" src={page.image} alt="" fill sizes="(min-width: 900px) 48vw, 100vw" />
        </div>
      </section>

      {page.slug === "google-cloud" ? <GooglePathList /> : null}
      {page.slug === "azure" ? <AzurePathList /> : null}
      {page.slug === "aws" ? <AwsPathList /> : null}
      {page.slug === "finops" ? <FinOpsPathList /> : null}
      {page.slug === "alibaba-cloud" ? <AliPathList /> : null}

      <section className="vp-board" id="sequence">
        <div className="vp-board-inner">
          <div className="vp-board-head">
            <p className="vp-kicker">{page.kicker}</p>
            <h2>{page.boardTitle}</h2>
            <p>{page.boardCopy}</p>
          </div>
          {groupCoursesByTier(courses).map((group, groupIndex, groups) => {
            const start =
              groups
                .slice(0, groupIndex)
                .reduce((total, item) => total + item.courses.length, 0) + 1;
            const end = start + group.courses.length - 1;
            return (
              <div className="vp-tier" key={group.level}>
                <h3>
                  {group.level}
                  <span>{start === end ? `Course ${start}` : `Courses ${start}–${end}`}</span>
                </h3>
                <ol className="vp-track" data-count={group.courses.length}>
                  {group.courses.map((course, index) => {
                    const step = start + index;
                    return (
                      <li key={course.slug}>
                        <Link href={`/courses/${course.slug}`}>
                          <span className="vp-step">{step}</span>
                          <span className="vp-photo">
                            <Image
                              src={course.image}
                              alt=""
                              width={640}
                              height={400}
                            />
                            <span className="vp-photo-label">
                              {step} · {group.level}
                            </span>
                          </span>
                          <span className="vp-card-copy">
                            <strong>{course.title}</strong>
                            <span>{course.shortDescription}</span>
                            <em>Open course</em>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              </div>
            );
          })}
        </div>
      </section>
      <Footer />
    </div>
  );
}
