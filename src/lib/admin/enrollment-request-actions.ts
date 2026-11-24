"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { requireAdminActor } from "@/lib/admin/action-utils";
import { prisma } from "@/lib/db";
import {
  enrollmentRequestIdSchema,
  enrollmentRequestNoteSchema,
  sendEnrollmentQuoteSchema,
  updateEnrollmentRequestStatusSchema,
} from "@/lib/enrollment-requests/schemas";
import { isResendConfigured, sendQuoteEmail } from "@/lib/email/resend";

export type AdminEnrollmentRequestState = {
  error: string;
  message?: string;
};

function revalidateRequestPaths(requestId: string, courseSlug?: string, userId?: string | null) {
  revalidatePath("/admin/dashboard");
  revalidatePath("/admin/enrollment-requests");
  revalidatePath(`/admin/enrollment-requests/${requestId}`);
  revalidatePath("/admin/enrollments");
  if (courseSlug) {
    revalidatePath(`/courses/${courseSlug}`);
    revalidatePath(`/student/courses/${courseSlug}`);
  }
  if (userId) {
    revalidatePath("/student/dashboard");
  }
}

export async function updateEnrollmentRequestStatus(formData: FormData) {
  const admin = await requireAdminActor();
  const parsed = updateEnrollmentRequestStatusSchema.safeParse({
    requestId: formData.get("requestId"),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return;
  }

  await prisma.enrollmentRequest.update({
    where: { id: parsed.data.requestId },
    data: {
      status: parsed.data.status,
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });
  revalidateRequestPaths(parsed.data.requestId);
}

export async function addEnrollmentRequestNote(
  _prev: AdminEnrollmentRequestState,
  formData: FormData,
): Promise<AdminEnrollmentRequestState> {
  const admin = await requireAdminActor();
  const parsed = enrollmentRequestNoteSchema.safeParse({
    requestId: formData.get("requestId"),
    adminNotes: formData.get("adminNotes"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Enter a note.", message: "" };
  }

  await prisma.enrollmentRequest.update({
    where: { id: parsed.data.requestId },
    data: {
      adminNotes: parsed.data.adminNotes,
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });
  revalidateRequestPaths(parsed.data.requestId);
  return { error: "", message: "Note saved." };
}

export async function sendEnrollmentQuote(
  _prev: AdminEnrollmentRequestState,
  formData: FormData,
): Promise<AdminEnrollmentRequestState> {
  const admin = await requireAdminActor();
  const parsed = sendEnrollmentQuoteSchema.safeParse({
    requestId: formData.get("requestId"),
    quoteAmount: formData.get("quoteAmount"),
    quoteCurrency: formData.get("quoteCurrency"),
    quoteMessage: formData.get("quoteMessage"),
  });
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message ?? "Enter a valid quote.",
      message: "",
    };
  }

  const request = await prisma.enrollmentRequest.findUnique({
    where: { id: parsed.data.requestId },
    select: {
      id: true,
      email: true,
      fullName: true,
      course: { select: { title: true } },
    },
  });
  if (!request) {
    return { error: "Training request could not be found.", message: "" };
  }

  await prisma.enrollmentRequest.update({
    where: { id: request.id },
    data: {
      status: "QUOTED",
      quoteAmount: new Prisma.Decimal(parsed.data.quoteAmount),
      quoteCurrency: parsed.data.quoteCurrency,
      quoteMessage: parsed.data.quoteMessage || null,
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });

  if (!isResendConfigured()) {
    revalidateRequestPaths(request.id);
    return {
      error: "",
      message:
        "Quote saved. Mail is not configured, so the applicant was not emailed.",
    };
  }

  const mailed = await sendQuoteEmail({
    fullName: request.fullName,
    email: request.email,
    courseTitle: request.course.title,
    amount: String(parsed.data.quoteAmount),
    currency: parsed.data.quoteCurrency,
    message: parsed.data.quoteMessage || "",
  });

  if (mailed.ok) {
    await prisma.enrollmentRequest.update({
      where: { id: request.id },
      data: { quoteSentAt: new Date() },
    });
  } else {
    console.error("[sendEnrollmentQuote]", mailed.reason);
  }

  revalidateRequestPaths(request.id);
  return {
    error: "",
    message: mailed.ok
      ? "Quote saved and emailed to the applicant."
      : "Quote saved. The email to the applicant could not be sent.",
  };
}

export async function rejectEnrollmentRequest(formData: FormData) {
  const admin = await requireAdminActor();
  const parsed = enrollmentRequestIdSchema.safeParse({
    requestId: formData.get("requestId"),
  });
  if (!parsed.success) {
    return;
  }

  await prisma.enrollmentRequest.update({
    where: { id: parsed.data.requestId },
    data: {
      status: "REJECTED",
      rejectedAt: new Date(),
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });
  revalidateRequestPaths(parsed.data.requestId);
}

export async function archiveEnrollmentRequest(formData: FormData) {
  const admin = await requireAdminActor();
  const parsed = enrollmentRequestIdSchema.safeParse({
    requestId: formData.get("requestId"),
  });
  if (!parsed.success) {
    return;
  }

  await prisma.enrollmentRequest.update({
    where: { id: parsed.data.requestId },
    data: {
      status: "ARCHIVED",
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });
  revalidateRequestPaths(parsed.data.requestId);
}

export async function approveEnrollmentRequest(
  _prev: AdminEnrollmentRequestState,
  formData: FormData,
): Promise<AdminEnrollmentRequestState> {
  const admin = await requireAdminActor();
  const parsed = enrollmentRequestIdSchema.safeParse({
    requestId: formData.get("requestId"),
  });
  if (!parsed.success) {
    return { error: "Training request could not be found.", message: "" };
  }

  const request = await prisma.enrollmentRequest.findUnique({
    where: { id: parsed.data.requestId },
    include: {
      course: { select: { id: true, slug: true, title: true } },
    },
  });
  if (!request) {
    return { error: "Training request could not be found.", message: "" };
  }

  const applicant = await prisma.user.findUnique({
    where: { email: request.email },
    select: { id: true, role: true },
  });

  if (!applicant || applicant.role !== "STUDENT") {
    await prisma.enrollmentRequest.update({
      where: { id: request.id },
      data: {
        status: "APPROVED_PENDING_ACCOUNT",
        approvedAt: new Date(),
        reviewedAt: new Date(),
        reviewedById: admin.id,
      },
    });
    revalidateRequestPaths(request.id, request.course.slug);
    return {
      error: "",
      message:
        applicant?.role === "ADMIN"
          ? "This email belongs to an admin account, so LMS enrolment was not created. The request is marked pending an applicant student account."
          : "Approved. No student account exists for this email yet, so enrolment will be created when the applicant registers with the same email.",
    };
  }

  const existing = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId: applicant.id,
        courseId: request.courseId,
      },
    },
  });

  if (!existing) {
    await prisma.enrollment.create({
      data: {
        userId: applicant.id,
        courseId: request.courseId,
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
  }

  await prisma.enrollmentRequest.update({
    where: { id: request.id },
    data: {
      userId: applicant.id,
      status: "APPROVED",
      approvedAt: new Date(),
      reviewedAt: new Date(),
      reviewedById: admin.id,
    },
  });
  revalidateRequestPaths(request.id, request.course.slug, applicant.id);
  return {
    error: "",
    message: existing && existing.status !== "CANCELLED"
      ? "Request approved. The applicant was already enrolled, so no duplicate enrolment was created."
      : `Request approved. ${request.course.title} is now available in the student LMS.`,
  };
}
