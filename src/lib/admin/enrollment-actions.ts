"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import {
  firstZodError,
  requireAdminActor,
  type AdminFormState,
} from "@/lib/admin/action-utils";
import { idSchema } from "@/lib/admin/schemas";
import { prisma } from "@/lib/db";

const enrolStudentSchema = z.object({
  userId: idSchema,
  courseId: idSchema,
});

export async function setEnrollmentStatus(formData: FormData) {
  await requireAdminActor();
  const enrollmentId = idSchema.safeParse(formData.get("enrollmentId"));
  const nextStatus = formData.get("status");
  if (!enrollmentId.success || (nextStatus !== "ACTIVE" && nextStatus !== "CANCELLED")) {
    return;
  }

  const enrollment = await prisma.enrollment.findUnique({
    where: { id: enrollmentId.data },
    select: { id: true, status: true, userId: true, courseId: true },
  });
  if (!enrollment) {
    return;
  }

  if (enrollment.status === "COMPLETED") {
    return;
  }

  await prisma.enrollment.update({
    where: { id: enrollment.id },
    data: {
      status: nextStatus,
      completedAt: null,
    },
  });

  revalidatePath("/admin/enrollments");
  revalidatePath("/admin/dashboard");
  revalidatePath(`/admin/students/${enrollment.userId}`);
  revalidatePath("/student/dashboard");
}

export async function enrolStudentAction(
  _state: AdminFormState,
  formData: FormData,
): Promise<AdminFormState> {
  await requireAdminActor();
  const parsed = enrolStudentSchema.safeParse({
    userId: formData.get("userId"),
    courseId: formData.get("courseId"),
  });
  if (!parsed.success) {
    return firstZodError(parsed.error);
  }

  const [student, course] = await Promise.all([
    prisma.user.findUnique({
      where: { id: parsed.data.userId },
      select: { id: true, role: true, name: true },
    }),
    prisma.course.findUnique({
      where: { id: parsed.data.courseId },
      select: { id: true, title: true, published: true, slug: true },
    }),
  ]);

  if (!student || student.role !== "STUDENT") {
    return { error: "Choose a student account." };
  }
  if (!course) {
    return { error: "Choose a course." };
  }
  if (!course.published) {
    return { error: "Publish the course before enrolling a student." };
  }

  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: student.id,
        courseId: course.id,
      },
    },
    select: { id: true, status: true },
  });

  if (!existing) {
    await prisma.enrollment.create({
      data: {
        userId: student.id,
        courseId: course.id,
        status: "ACTIVE",
      },
    });
  } else if (existing.status === "CANCELLED") {
    await prisma.enrollment.update({
      where: { id: existing.id },
      data: {
        status: "ACTIVE",
        enrolledAt: new Date(),
        completedAt: null,
      },
    });
  } else {
    return {
      error: "",
      message: `${student.name} is already enrolled in ${course.title}.`,
    };
  }

  revalidatePath("/admin/enrollments");
  revalidatePath("/admin/dashboard");
  revalidatePath(`/admin/students/${student.id}`);
  revalidatePath("/student/dashboard");
  revalidatePath(`/student/courses/${course.slug}`);

  return {
    error: "",
    message: `${student.name} is now enrolled in ${course.title}.`,
  };
}
