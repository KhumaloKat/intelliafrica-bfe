import type { Course } from "@/lib/data";

type CourseApplicationsProps = {
  course: Course;
};

export function CourseApplications({ course }: CourseApplicationsProps) {
  return (
    <section className="course-section" aria-labelledby="applications-heading">
      <h2 id="applications-heading">Topics</h2>
      <ul className="course-list">
        {course.industryApplications.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}
