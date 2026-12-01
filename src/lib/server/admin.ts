import "server-only";

import type { ContactStatus, EnrollmentStatus, EnrollmentRequestStatus, UserRole } from "@prisma/client";
import { prisma } from "@/lib/db";
import {
  getManyCourseProgress,
  type CourseProgressSummary,
} from "@/lib/server/lessons";

export async function getAdminShellCounts() {
  return prisma.contactMessage.count({ where: { status: "NEW" } });
}

export async function getAdminDashboardData() {
  const [
    totalStudents,
    totalCourses,
    publishedCourses,
    totalEnrollments,
    activeEnrollments,
    completedEnrollments,
    unreadMessages,
    recentEnrollments,
    recentMessages,
    trainingTotal,
    trainingNew,
    trainingContacted,
    trainingQuoted,
    trainingApproved,
    trainingRejected,
    clientCount,
    projectCount,
    handoverProjects,
  ] = await Promise.all([
    prisma.user.count({ where: { role: "STUDENT" } }),
    prisma.course.count(),
    prisma.course.count({ where: { published: true } }),
    prisma.enrollment.count(),
    prisma.enrollment.count({ where: { status: "ACTIVE" } }),
    prisma.enrollment.count({ where: { status: "COMPLETED" } }),
    prisma.contactMessage.count({ where: { status: "NEW" } }),
    prisma.enrollment.findMany({
      orderBy: { enrolledAt: "desc" },
      take: 8,
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { id: true, title: true, slug: true } },
      },
    }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        name: true,
        email: true,
        subject: true,
        status: true,
        createdAt: true,
      },
    }),
    prisma.enrollmentRequest.count(),
    prisma.enrollmentRequest.count({ where: { status: "NEW" } }),
    prisma.enrollmentRequest.count({ where: { status: "CONTACTED" } }),
    prisma.enrollmentRequest.count({ where: { status: "QUOTED" } }),
    prisma.enrollmentRequest.count({
      where: { status: { in: ["APPROVED", "APPROVED_PENDING_ACCOUNT"] } },
    }),
    prisma.enrollmentRequest.count({ where: { status: "REJECTED" } }),
    prisma.client.count(),
    prisma.project.count(),
    prisma.project.count({ where: { status: "HANDOVER" } }),
  ]);

  return {
    stats: {
      totalStudents,
      totalCourses,
      publishedCourses,
      draftCourses: totalCourses - publishedCourses,
      totalEnrollments,
      activeEnrollments,
      completedEnrollments,
      unreadMessages,
      trainingRequestsTotal: trainingTotal,
      trainingRequestsNew: trainingNew,
      trainingRequestsContacted: trainingContacted,
      trainingRequestsQuoted: trainingQuoted,
      trainingRequestsApproved: trainingApproved,
      trainingRequestsRejected: trainingRejected,
      clientCount,
      projectCount,
      handoverProjects,
    },
    recentEnrollments,
    recentMessages,
  };
}

export async function getAdminCourseCategories() {
  return prisma.courseCategory.findMany({
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, name: true, slug: true },
  });
}

export async function listAdminCourses(filters: {
  q?: string;
  categoryId?: string;
  published?: "true" | "false" | "";
}) {
  return prisma.course.findMany({
    where: {
      ...(filters.q
        ? {
            OR: [
              { title: { contains: filters.q, mode: "insensitive" } },
              { slug: { contains: filters.q, mode: "insensitive" } },
            ],
          }
        : {}),
      ...(filters.categoryId ? { categoryId: filters.categoryId } : {}),
      ...(filters.published === "true" ? { published: true } : {}),
      ...(filters.published === "false" ? { published: false } : {}),
    },
    orderBy: [{ sortOrder: "asc" }, { title: "asc" }],
    include: {
      category: { select: { name: true } },
      _count: {
        select: {
          modules: true,
          enrollments: true,
        },
      },
      modules: {
        select: { _count: { select: { lessons: true } } },
      },
    },
  });
}

export async function getAdminCourse(courseId: string) {
  return prisma.course.findUnique({
    where: { id: courseId },
    include: {
      category: true,
      _count: { select: { enrollments: true } },
    },
  });
}

export async function getAdminCourseStructure(courseId: string) {
  return prisma.course.findUnique({
    where: { id: courseId },
    include: {
      category: { select: { name: true } },
      modules: {
        orderBy: { sortOrder: "asc" },
        include: {
          lessons: {
            orderBy: { sortOrder: "asc" },
            select: {
              id: true,
              title: true,
              sortOrder: true,
              published: true,
              mediaType: true,
              videoUrl: true,
              pdfUrl: true,
            },
          },
        },
      },
    },
  });
}

export async function getAdminModule(moduleId: string) {
  return prisma.module.findUnique({
    where: { id: moduleId },
    include: {
      course: { select: { id: true, title: true, published: true } },
      lessons: {
        orderBy: { sortOrder: "asc" },
      },
    },
  });
}

export async function getAdminLesson(lessonId: string) {
  return prisma.lesson.findUnique({
    where: { id: lessonId },
    include: {
      module: {
        include: {
          course: { select: { id: true, title: true } },
        },
      },
    },
  });
}

export async function listAdminUsers(filters: {
  q?: string;
  role?: UserRole | "";
}) {
  return prisma.user.findMany({
    where: {
      ...(filters.role ? { role: filters.role } : {}),
      ...(filters.q
        ? {
            OR: [
              { name: { contains: filters.q, mode: "insensitive" } },
              { email: { contains: filters.q, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      enrollments: {
        select: {
          status: true,
        },
      },
      progress: {
        orderBy: { lastAccessedAt: "desc" },
        take: 1,
        select: { lastAccessedAt: true },
      },
    },
  });
}

export async function getAdminUser(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      enrollments: {
        orderBy: { enrolledAt: "desc" },
        include: {
          course: { select: { id: true, title: true, slug: true } },
        },
      },
    },
  });
}

export async function listAdminEnrollments(filters: {
  q?: string;
  courseId?: string;
  status?: EnrollmentStatus | "";
}) {
  const enrollments = await prisma.enrollment.findMany({
    where: {
      ...(filters.courseId ? { courseId: filters.courseId } : {}),
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.q
        ? {
            OR: [
              { user: { name: { contains: filters.q, mode: "insensitive" } } },
              { user: { email: { contains: filters.q, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
    orderBy: { enrolledAt: "desc" },
    include: {
      user: { select: { id: true, name: true, email: true } },
      course: { select: { id: true, title: true, slug: true } },
    },
  });

  const progress = await getManyCourseProgress(
    enrollments.map((enrollment) => ({
      userId: enrollment.userId,
      courseId: enrollment.courseId,
    })),
  );

  return enrollments.map((enrollment) => ({
    ...enrollment,
    progress: progress.get(`${enrollment.userId}:${enrollment.courseId}`) ?? {
      completedLessons: 0,
      totalLessons: 0,
      percent: 0,
    },
  }));
}

export async function attachEnrollmentProgress<
  T extends { userId: string; courseId: string },
>(enrollments: T[]): Promise<(T & { progress: CourseProgressSummary })[]> {
  const progress = await getManyCourseProgress(
    enrollments.map((enrollment) => ({
      userId: enrollment.userId,
      courseId: enrollment.courseId,
    })),
  );
  return enrollments.map((enrollment) => ({
    ...enrollment,
    progress: progress.get(`${enrollment.userId}:${enrollment.courseId}`) ?? {
      completedLessons: 0,
      totalLessons: 0,
      percent: 0,
    },
  }));
}

export async function listAdminMessages(filters: { status?: ContactStatus | "" }) {
  return prisma.contactMessage.findMany({
    where: filters.status ? { status: filters.status } : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminMessage(id: string) {
  return prisma.contactMessage.findUnique({ where: { id } });
}

export async function getAdminCourseOptions() {
  return prisma.course.findMany({
    orderBy: { title: "asc" },
    select: { id: true, title: true, published: true },
  });
}

export async function getAdminStudentOptions() {
  return prisma.user.findMany({
    where: { role: "STUDENT" },
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}

export async function listAdminWorkspace() {
  const [programmes, clients, projects] = await Promise.all([
    prisma.course.findMany({
      where: { programmeId: { not: null }, platform: "Programme" },
      orderBy: { title: "asc" },
      select: {
        id: true,
        title: true,
        slug: true,
        published: true,
        programme: { select: { slug: true, code: true } },
        _count: { select: { modules: true, enrollments: true } },
      },
    }),
    prisma.client.findMany({
      orderBy: { createdAt: "desc" },
      take: 80,
      include: {
        owner: { select: { id: true, name: true, email: true } },
        _count: { select: { projects: true } },
      },
    }),
    prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      take: 80,
      include: {
        owner: { select: { id: true, name: true, email: true } },
        client: { select: { name: true, organization: true } },
        programme: { select: { slug: true, shortName: true } },
        currentStage: { select: { number: true, title: true } },
        _count: { select: { files: true } },
      },
    }),
  ]);
  return { programmes, clients, projects };
}

const enrollmentRequestInclude = {
  course: { select: { id: true, title: true, slug: true } },
  user: { select: { id: true, name: true, email: true } },
  reviewedBy: { select: { id: true, name: true, email: true } },
} as const;

export async function getAdminEnrollmentRequestStats() {
  const [total, newCount, contacted, quoted, approved, rejected] = await Promise.all([
    prisma.enrollmentRequest.count(),
    prisma.enrollmentRequest.count({ where: { status: "NEW" } }),
    prisma.enrollmentRequest.count({ where: { status: "CONTACTED" } }),
    prisma.enrollmentRequest.count({ where: { status: "QUOTED" } }),
    prisma.enrollmentRequest.count({
      where: { status: { in: ["APPROVED", "APPROVED_PENDING_ACCOUNT"] } },
    }),
    prisma.enrollmentRequest.count({ where: { status: "REJECTED" } }),
  ]);

  return { total, newCount, contacted, quoted, approved, rejected };
}

export async function listAdminEnrollmentRequests(filters: {
  q?: string;
  status?: EnrollmentRequestStatus | "";
}) {
  return prisma.enrollmentRequest.findMany({
    where: {
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.q
        ? {
            OR: [
              { fullName: { contains: filters.q, mode: "insensitive" } },
              { email: { contains: filters.q, mode: "insensitive" } },
              { course: { title: { contains: filters.q, mode: "insensitive" } } },
            ],
          }
        : {}),
    },
    include: enrollmentRequestInclude,
    orderBy: { createdAt: "desc" },
  });
}

export async function getAdminEnrollmentRequest(id: string) {
  return prisma.enrollmentRequest.findUnique({
    where: { id },
    include: enrollmentRequestInclude,
  });
}


