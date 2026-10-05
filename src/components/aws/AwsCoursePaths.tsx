import { AwsPathCard } from "@/components/aws/AwsPathCard";
import { awsPathsForCourse } from "@/lib/aws-paths";

export function AwsCoursePaths({ slug }: { slug: string }) {
  const paths = awsPathsForCourse(slug);
  if (paths.length === 0) return null;

  return (
    <section className="course-section gc-course-paths" aria-labelledby="aws-path-heading">
      <h2 id="aws-path-heading">Where this course sits</h2>
      <p>The same path card used on the AWS platform. Open any hexagon to study that step.</p>
      <div className="gc-course-path-list">
        {paths.map((path) => (
          <AwsPathCard key={path.id} path={path} />
        ))}
      </div>
    </section>
  );
}
