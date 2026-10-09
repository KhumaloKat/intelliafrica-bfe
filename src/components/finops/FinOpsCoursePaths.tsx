import { FinOpsPathCard } from "@/components/finops/FinOpsPathCard";
import { finopsPathsForCourse } from "@/lib/finops-paths";

export function FinOpsCoursePaths({ slug }: { slug: string }) {
  const paths = finopsPathsForCourse(slug);
  if (paths.length === 0) return null;

  return (
    <section className="course-section gc-course-paths" aria-labelledby="finops-path-heading">
      <h2 id="finops-path-heading">Where this course sits</h2>
      <p>The same path card used on the FinOps platform. Open any emblem to study that step.</p>
      <div className="gc-course-path-list">
        {paths.map((path) => (
          <FinOpsPathCard key={path.id} path={path} />
        ))}
      </div>
    </section>
  );
}
