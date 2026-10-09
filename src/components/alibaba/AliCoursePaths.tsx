import { AliPathCard } from "@/components/alibaba/AliPathCard";
import { aliPathsForCourse } from "@/lib/alibaba-paths";

export function AliCoursePaths({ slug }: { slug: string }) {
  const paths = aliPathsForCourse(slug);
  if (paths.length === 0) return null;

  return (
    <section className="course-section gc-course-paths" aria-labelledby="alibaba-path-heading">
      <h2 id="alibaba-path-heading">Where this course sits</h2>
      <p>The same path card used on the Alibaba Cloud platform. Open any emblem to study that step.</p>
      <div className="gc-course-path-list">
        {paths.map((path) => (
          <AliPathCard key={path.id} path={path} />
        ))}
      </div>
    </section>
  );
}
