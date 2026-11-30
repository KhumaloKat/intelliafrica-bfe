import Image from "next/image";
import { site, type Course } from "@/lib/data";
import { EnrolCTA, type EnrollmentCtaMode } from "@/components/courses/EnrolCTA";
import { ShareCourse } from "@/components/courses/ShareCourse";

type CourseHeroProps = {
  course: Course;
  courseId: string;
  enrollmentMode: EnrollmentCtaMode;
};

export function CourseHero({ course, courseId, enrollmentMode }: CourseHeroProps) {
  const meta = [
    site.name,
    course.platform || null,
    course.level || null,
    course.durationLabel || null,
  ].filter(Boolean);

  return (
    <section className="course-studio-hero" id="top">
      <div className="container">
        <div className="course-studio-hero-grid">
          <div>
            <p className="course-studio-pill">{course.category}</p>
            <h1>{course.title}</h1>
            <p className="course-studio-meta">{meta.join(" · ")}</p>
            <p className="course-studio-lead">{course.shortDescription}</p>
            <div className="course-studio-actions">
              <EnrolCTA courseId={courseId} slug={course.slug} mode={enrollmentMode} />
              <ShareCourse title={course.title} />
            </div>
          </div>
          <Image className="course-studio-photo" src={course.image} alt="" width={640} height={420} />
        </div>
      </div>
    </section>
  );
}
