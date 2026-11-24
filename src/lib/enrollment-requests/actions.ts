"use server";

import { headers } from "next/headers";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import type { CreateEnrollmentRequestState } from "@/lib/enrollment-requests/form-state";
import { isEnrollmentRequestRateLimited } from "@/lib/enrollment-requests/rate-limit";
import { createEnrollmentRequestSchema } from "@/lib/enrollment-requests/schemas";
import { sendTrainingRequestEmail } from "@/lib/email/resend";

const SUCCESS_MESSAGE =
  "Your training request has been submitted successfully. Our team will review your request and contact you with availability and a quotation.";
const GENERIC_ERROR =
  "Your training request could not be submitted. Please try again shortly.";

function dash(value: string | null | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : "—";
}

function parsePreferredDate(value: string | undefined) {
  if (!value) {
    return { ok: true as const, date: null };
  }
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) {
    return { ok: false as const };
  }
  return { ok: true as const, date: parsed };
}

export async function createEnrollmentRequest(
  _prev: CreateEnrollmentRequestState,
  formData: FormData,
): Promise<CreateEnrollmentRequestState> {
  const honeypot = String(formData.get("website") ?? "").trim();
  if (honeypot) {
    return { status: "success", message: SUCCESS_MESSAGE };
  }

  const parsed = createEnrollmentRequestSchema.safeParse({
    courseId: formData.get("courseId"),
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    organization: formData.get("organization"),
    country: formData.get("country"),
    trainingType: formData.get("trainingType"),
    preferredDate: formData.get("preferredDate"),
    preferredLocation: formData.get("preferredLocation"),
    numberOfParticipants: formData.get("numberOfParticipants"),
    experienceLevel: formData.get("experienceLevel"),
    message: formData.get("message"),
    website: formData.get("website"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Please complete the required fields.",
    };
  }

  const preferredDate = parsePreferredDate(parsed.data.preferredDate);
  if (!preferredDate.ok) {
    return { status: "error", message: "Enter a valid preferred training date." };
  }

  const headerStore = await headers();
  const ip =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown";
  const email = parsed.data.email.trim().toLowerCase();
  if (isEnrollmentRequestRateLimited(`${ip}:${email}`)) {
    return {
      status: "error",
      message: "Too many requests were submitted. Please wait a few minutes and try again.",
    };
  }

  const course = await prisma.course.findUnique({
    where: { id: parsed.data.courseId },
    select: { id: true, title: true, published: true },
  });

  if (!course || !course.published) {
    return { status: "error", message: "This course is not available for training requests." };
  }

  const session = await auth();
  let userId: string | null = null;
  if (session?.user?.id) {
    const sessionUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { id: true, role: true },
    });
    if (sessionUser?.role === "STUDENT") {
      userId = sessionUser.id;
      const enrolled = await prisma.enrollment.findUnique({
        where: {
          userId_courseId: { userId: sessionUser.id, courseId: course.id },
        },
        select: { status: true },
      });
      if (enrolled && enrolled.status !== "CANCELLED") {
        return {
          status: "error",
          message: "You are already enrolled in this course.",
        };
      }
    }
  }

  const recentDuplicate = await prisma.enrollmentRequest.findFirst({
    where: {
      courseId: course.id,
      email,
      status: { in: ["NEW", "CONTACTED", "QUOTED", "APPROVED_PENDING_ACCOUNT"] },
      createdAt: { gte: new Date(Date.now() - 2 * 60 * 1000) },
    },
    orderBy: { createdAt: "desc" },
  });

  if (recentDuplicate) {
    return {
      status: "success",
      message: SUCCESS_MESSAGE,
      requestId: recentDuplicate.id,
    };
  }

  try {
    const request = await prisma.enrollmentRequest.create({
      data: {
        courseId: course.id,
        userId,
        fullName: parsed.data.fullName,
        email,
        phone: parsed.data.phone,
        organization: parsed.data.organization || null,
        country: parsed.data.country || null,
        trainingType: parsed.data.trainingType,
        preferredDate: preferredDate.date,
        preferredLocation: parsed.data.preferredLocation || null,
        numberOfParticipants: parsed.data.numberOfParticipants,
        experienceLevel: parsed.data.experienceLevel || null,
        message: parsed.data.message || null,
        status: "NEW",
      },
    });

    const mailed = await sendTrainingRequestEmail({
      courseTitle: course.title,
      fullName: request.fullName,
      email: request.email,
      phone: request.phone,
      organization: dash(request.organization),
      country: dash(request.country),
      trainingType: request.trainingType,
      preferredDate: request.preferredDate
        ? request.preferredDate.toISOString().slice(0, 10)
        : "—",
      preferredLocation: dash(request.preferredLocation),
      numberOfParticipants: String(request.numberOfParticipants),
      experienceLevel: dash(request.experienceLevel),
      message: dash(request.message),
      submittedAt: request.createdAt.toISOString(),
    });
    await recordEnrollmentRequestNotification(request.id, mailed.ok);
    if (!mailed.ok) {
      console.error("[createEnrollmentRequest] mail", mailed.reason);
    }

    return {
      status: "success",
      message: SUCCESS_MESSAGE,
      requestId: request.id,
      emailNote: mailed.ok
        ? undefined
        : "Your request was saved. We could not send the automatic admin email, but the academy can still see it in the dashboard.",
    };
  } catch (error) {
    console.error("[createEnrollmentRequest]", error);
    return { status: "error", message: GENERIC_ERROR };
  }
}

export async function recordEnrollmentRequestNotification(
  requestId: string,
  sent: boolean,
) {
  if (!requestId) {
    return;
  }

  try {
    await prisma.enrollmentRequest.update({
      where: { id: requestId },
      data: sent
        ? { notificationSentAt: new Date(), notificationError: null }
        : {
            notificationError:
              "Admin email notification could not be sent. The request is still saved.",
          },
    });
  } catch (error) {
    console.error("[recordEnrollmentRequestNotification]", error);
  }
}

