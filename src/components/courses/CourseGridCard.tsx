import { CourseCaseCard } from "@/components/courses/CourseCaseCard";
import type { Course } from "@/lib/data";

type CourseGridCardProps = {
  course: Course;
};

export function CourseGridCard({ course }: CourseGridCardProps) {
  const tags = [course.platform || "Module", course.level].filter(
    (tag, index, list) => Boolean(tag) && list.indexOf(tag) === index,
  );
  const duration = course.durationLabel.trim();
  const showDuration =
    duration.length > 0 && !/confirmed|scheduled|tba|tbd/i.test(duration);
  const quote = course.learningOutcomes[0];
  const showQuote =
    Boolean(quote) && quote.trim().toLowerCase() !== course.shortDescription.trim().toLowerCase();

  return (
    <CourseCaseCard
      href={`/courses/${course.slug}`}
      title={course.title}
      description={course.shortDescription}
      image={course.image}
      tags={tags}
      kicker={course.category}
      stat={showDuration ? duration : undefined}
      quote={showQuote ? quote : undefined}
    />
  );
}
