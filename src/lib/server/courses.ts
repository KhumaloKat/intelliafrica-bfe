import "server-only";

import { Prisma } from "@prisma/client";
import {
  courses as catalogueCourses,
  getCourseBySlug,
  getCourseCategories,
  type Course,
} from "@/lib/courses";
import { resolveCourseSlug } from "@/lib/course-slug-aliases";
import { prisma } from "@/lib/db";

const publishedCourse = {
  published: true,
} satisfies Prisma.CourseWhereInput;

const publishedModule = {
  published: true,
  platform: "Module",
} satisfies Prisma.CourseWhereInput;

const courseDetailInclude = {
  category: true,
  modules: {
    orderBy: { sortOrder: "asc" },
    include: {
      lessons: {
        orderBy: { sortOrder: "asc" },
      },
    },
  },
  materials: {
    orderBy: { createdAt: "asc" },
  },
} satisfies Prisma.CourseInclude;

type CourseRecord = Prisma.CourseGetPayload<{
  include: typeof courseDetailInclude;
}>;

function logCourseQuery(context: string, error: unknown) {
  console.error(`[courses] ${context}; showing the catalogue shipped with the site`, error);
}

function toPublicCourse(course: CourseRecord): Course {
  return {
    slug: course.slug,
    title: course.title,
    shortDescription: course.shortDescription,
    description: course.description,
    overview: course.overview,
    image: course.image,
    previewVideoUrl: course.previewVideoUrl,
    category: course.category.name,
    level: course.level,
    platform: course.platform,
    durationLabel: course.durationLabel,
    learningOutcomes: course.learningOutcomes,
    industryApplications: course.industryApplications,
    requirements: course.requirements,
    targetAudience: course.targetAudience,
    modules: course.modules.map((module) => ({
      title: module.title,
      lessons: module.lessons.map((lesson) => lesson.title),
    })),
    materials: course.materials.map((material) => ({
      title: material.title,
      href: material.url || undefined,
    })),
  };
}

export async function getPublishedCourses(): Promise<Course[]> {
  try {
    const courses = await prisma.course.findMany({
      where: publishedModule,
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      include: courseDetailInclude,
    });

    return courses.map(toPublicCourse);
  } catch (error) {
    logCourseQuery("getPublishedCourses", error);
    return catalogueCourses;
  }
}

export async function getPublishedCourseBySlug(
  slug: string,
): Promise<Course | null> {
  try {
    const canonicalSlug = resolveCourseSlug(slug);
    const course = await prisma.course.findFirst({
      where: {
        ...publishedCourse,
        slug: canonicalSlug,
      },
      include: courseDetailInclude,
    });

    return course ? toPublicCourse(course) : null;
  } catch (error) {
    logCourseQuery("getPublishedCourseBySlug", error);
    return getCourseBySlug(slug) ?? null;
  }
}

export async function getPublishedCoursePageData(
  slug: string,
): Promise<{ id: string; course: Course } | null> {
  try {
    const canonicalSlug = resolveCourseSlug(slug);
    const course = await prisma.course.findFirst({
      where: {
        ...publishedCourse,
        slug: canonicalSlug,
      },
      include: courseDetailInclude,
    });

    if (!course) {
      return null;
    }

    return {
      id: course.id,
      course: toPublicCourse(course),
    };
  } catch (error) {
    logCourseQuery("getPublishedCoursePageData", error);
    const fallback = getCourseBySlug(slug);
    return fallback ? { id: fallback.slug, course: fallback } : null;
  }
}

export async function getPublishedCourseCategories(): Promise<string[]> {
  try {
    const categories = await prisma.courseCategory.findMany({
      where: {
        courses: {
          some: publishedModule,
        },
      },
      orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
      select: {
        name: true,
      },
    });

    return categories.map((category) => category.name);
  } catch (error) {
    logCourseQuery("getPublishedCourseCategories", error);
    return getCourseCategories();
  }
}

export async function getPublishedCoursesByCategory(
  categoryName: string,
): Promise<Course[]> {
  try {
    const courses = await prisma.course.findMany({
      where: {
        ...publishedModule,
        category: {
          name: categoryName,
        },
      },
      orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
      include: courseDetailInclude,
    });

    return courses.map(toPublicCourse);
  } catch (error) {
    logCourseQuery("getPublishedCoursesByCategory", error);
    return catalogueCourses.filter((course) => course.category === categoryName);
  }
}
