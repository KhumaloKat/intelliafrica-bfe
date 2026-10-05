import { AzurePathCard } from "@/components/azure/AzurePathCard";
import { azurePathsForCourse } from "@/lib/azure-paths";

export function AzureCoursePaths({ slug }: { slug: string }) {
  const paths = azurePathsForCourse(slug);
  if (paths.length === 0) return null;

  return (
    <section className="course-section gc-course-paths" aria-labelledby="azure-path-heading">
      <h2 id="azure-path-heading">Where this course sits</h2>
      <p>The same path card used on the Microsoft Azure platform. Open any shield to study that step.</p>
      <div className="gc-course-path-list">
        {paths.map((path) => (
          <AzurePathCard key={path.id} path={path} />
        ))}
      </div>
    </section>
  );
}
