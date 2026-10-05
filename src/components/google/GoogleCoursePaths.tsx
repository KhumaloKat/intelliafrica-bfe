import { GooglePathCard } from "@/components/google/GooglePathCard";
import { pathsForCourse } from "@/lib/google-paths";

export function GoogleCoursePaths({ slug }: { slug: string }) {
  const paths = pathsForCourse(slug);
  if (paths.length === 0) return null;

  return (
    <section className="course-section gc-course-paths" aria-labelledby="gcp-path-heading">
      <h2 id="gcp-path-heading">Where this course sits</h2>
      <p>The same path card used on the Google Cloud platform. Open any emblem to study that step.</p>
      <div className="gc-course-path-list">
        {paths.map((path) => (
          <GooglePathCard key={path.id} path={path} />
        ))}
      </div>
    </section>
  );
}
