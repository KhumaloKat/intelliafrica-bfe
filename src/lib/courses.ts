export type CourseModule = {
  title: string;
  lessons: string[];
};

export type CourseMaterial = {
  title: string;
  href?: string;
};

export type Course = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  overview: string;
  image: string;
  previewVideoUrl?: string | null;
  category: string;
  level: string;
  platform: string;
  durationLabel: string;
  learningOutcomes: string[];
  industryApplications: string[];
  requirements: string[];
  targetAudience: string[];
  modules: CourseModule[];
  materials: CourseMaterial[];
};

export const courses: Course[] = [];

export function getCourseBySlug(slug: string) {
  return courses.find((item) => item.slug === slug);
}

export function getCourseCategories() {
  return Array.from(new Set(courses.map((item) => item.category)));
}
