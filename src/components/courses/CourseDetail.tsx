import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import type { Course } from "@/lib/data";
import { AliCoursePaths } from "@/components/alibaba/AliCoursePaths";
import { AwsCoursePaths } from "@/components/aws/AwsCoursePaths";
import { AzureCoursePaths } from "@/components/azure/AzureCoursePaths";
import { FinOpsCoursePaths } from "@/components/finops/FinOpsCoursePaths";
import { GoogleCoursePaths } from "@/components/google/GoogleCoursePaths";
import { CourseHero } from "@/components/courses/CourseHero";
import { CourseOverview } from "@/components/courses/CourseOverview";
import { LearningOutcomes } from "@/components/courses/LearningOutcomes";
import { CourseCurriculum } from "@/components/courses/CourseCurriculum";
import { EnrolCTA, type EnrollmentCtaMode } from "@/components/courses/EnrolCTA";

type CourseDetailProps = {
  course: Course;
  courseId: string;
  enrollmentMode: EnrollmentCtaMode;
  learningPaths?: { slug: string; title: string }[];
};

export function CourseDetail({
  course,
  courseId,
  enrollmentMode,
  learningPaths = [],
}: CourseDetailProps) {
  const downloads = course.materials.filter((material) => material.href);
  const duration = course.durationLabel || "Confirmed when a class is scheduled";

  return (
    <>
      <CourseHero course={course} courseId={courseId} enrollmentMode={enrollmentMode} />
      <section className="course-studio-body" id="course-detail">
        <div className="container">
          <div className="course-studio-grid">
            <div className="course-studio-main">
              <CourseOverview course={course} />
              <GoogleCoursePaths slug={course.slug} />
              <AzureCoursePaths slug={course.slug} />
              <AwsCoursePaths slug={course.slug} />
              <FinOpsCoursePaths slug={course.slug} />
              <AliCoursePaths slug={course.slug} />
              <LearningOutcomes course={course} />
              <CourseCurriculum course={course} />
              {learningPaths.length > 0 ? (
                <section className="course-section" aria-labelledby="paths-heading">
                  <h2 id="paths-heading">Certificate training</h2>
                  <p>This course appears in the following study routes.</p>
                  <ul className="course-list">
                    {learningPaths.map((path) => (
                      <li key={path.slug}>
                        <Link href={`/learning-paths#${path.slug}`}>{path.title}</Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            <aside className="course-studio-aside">
              <div className="course-studio-card course-studio-enroll">
                <EnrolCTA courseId={courseId} slug={course.slug} mode={enrollmentMode} />
                {downloads.length > 0 ? (
                  <ul className="course-studio-downloads">
                    {downloads.map((material) => (
                      <li key={material.href}>
                        <a href={material.href}>Download {material.title}</a>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="course-studio-ask">
                  <h2>Have questions?</h2>
                  <p>Ask about a scheduled class, a quotation, or whether this course fits a team.</p>
                  <Link href="/contact">Enquire now</Link>
                </div>
              </div>

              <div className="course-studio-card">
                <h2>Course details</h2>
                <dl>
                  <div>
                    <dt>Duration</dt>
                    <dd>{duration}</dd>
                  </div>
                  <div>
                    <dt>Level</dt>
                    <dd>{course.level || "Not set"}</dd>
                  </div>
                  {course.platform ? (
                    <div>
                      <dt>Technology</dt>
                      <dd>{course.platform}</dd>
                    </div>
                  ) : null}
                  <div>
                    <dt>Certificate</dt>
                    <dd>Does not award a vendor certification</dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
