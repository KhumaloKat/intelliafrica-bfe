"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import {
  findActiveToken,
  generateLoginGrant,
  generateOtp,
  issueHashedToken,
  isOtpResendLimited,
  LOGIN_GRANT_TTL_MS,
  OTP_TTL_MS,
  secretsMatch,
} from "@/lib/auth/otp";
import { passwordSchema } from "@/lib/auth/password-policy";
import { prisma } from "@/lib/db";
import { isOtpEmailConfigured } from "@/lib/email/resend";
import { sendPasswordResetOtp, sendVerificationOtp } from "@/lib/email/otp-mail";
import { fulfillApprovedPendingEnrollmentRequests } from "@/lib/enrollment-requests/fulfill";

export type AuthNoticeState = {
  error: string;
  message: string;
};

const GENERIC_CODE_ERROR = "That code is invalid or has expired.";
const GENERIC_RESET_NOTICE =
  "If an account exists for that email, a reset code has been sent.";

function normalizeEmail(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.trim().toLowerCase() : "";
}

function normalizeOtp(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.replace(/\s+/g, "") : "";
}

const DEV_OTP_COOKIE = "ia_dev_otp";

async function rememberDevOtp(otp: string) {
  if (process.env.NODE_ENV === "production") {
    return;
  }
  try {
    const jar = await cookies();
    jar.set(DEV_OTP_COOKIE, otp, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(OTP_TTL_MS / 1000),
    });
  } catch (error) {
    console.error("[verify-email] could not store local code", error);
  }
}

async function clearDevOtp() {
  try {
    const jar = await cookies();
    jar.delete(DEV_OTP_COOKIE);
  } catch {
    /* ignore */
  }
}

export async function readDevOtp() {
  if (process.env.NODE_ENV === "production") {
    return "";
  }
  try {
    const jar = await cookies();
    return jar.get(DEV_OTP_COOKIE)?.value ?? "";
  } catch {
    return "";
  }
}

export async function sendStudentVerification(user: {
  id: string;
  name: string;
  email: string;
}) {
  const otp = generateOtp();
  try {
    const result = await sendVerificationOtp({
      fullName: user.name,
      email: user.email,
      otpCode: otp,
    });
    await issueHashedToken(user.id, "VERIFY_EMAIL", otp, OTP_TTL_MS);
    if (result.sent) {
      await clearDevOtp();
    } else {
      await rememberDevOtp(otp);
    }
    return result;
  } catch (error) {
    console.error("[verify-email] send failed", error);
    await issueHashedToken(user.id, "VERIFY_EMAIL", otp, OTP_TTL_MS);
    await rememberDevOtp(otp);
    return { sent: false as const, reason: "Could not send the verification email." };
  }
}

export async function verifyEmailAction(
  _prev: AuthNoticeState,
  formData: FormData,
): Promise<AuthNoticeState> {
  const email = normalizeEmail(formData.get("email"));
  const otp = normalizeOtp(formData.get("otp"));
  const callbackUrl =
    typeof formData.get("callbackUrl") === "string"
      ? String(formData.get("callbackUrl"))
      : undefined;

  if (!email || !/^\d{6}$/.test(otp)) {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isEmailVerified: true,
    },
  });

  if (!user || user.role !== "STUDENT") {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  if (user.isEmailVerified) {
    redirect("/login");
  }

  const token = await findActiveToken(user.id, "VERIFY_EMAIL");
  if (!token || !secretsMatch(otp, token.tokenHash)) {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  await prisma.$transaction([
    prisma.emailVerificationToken.update({
      where: { id: token.id },
      data: { usedAt: new Date() },
    }),
    prisma.user.update({
      where: { id: user.id },
      data: {
        isEmailVerified: true,
        emailVerified: new Date(),
      },
    }),
  ]);

  await fulfillApprovedPendingEnrollmentRequests(user);

  const grant = generateLoginGrant();
  await issueHashedToken(user.id, "LOGIN_GRANT", grant, LOGIN_GRANT_TTL_MS);
  await signIn("credentials", {
    email: user.email,
    loginGrant: grant,
    redirect: false,
  });

  redirect(
    callbackUrl && callbackUrl.startsWith("/") && !callbackUrl.startsWith("//")
      ? callbackUrl
      : "/student/dashboard",
  );
}

export async function resendVerificationOtpAction(
  _prev: AuthNoticeState,
  formData: FormData,
): Promise<AuthNoticeState> {
  const email = normalizeEmail(formData.get("email"));
  const generic = {
    error: "",
    message: "If that account needs verification, a new code has been sent.",
  };
  if (!email) {
    return generic;
  }

  const wait = isOtpResendLimited(`verify:${email}`);
  if (wait > 0) {
    return { error: `Please wait ${wait}s before requesting another code.`, message: "" };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, name: true, email: true, role: true, isEmailVerified: true },
  });

  if (user && user.role === "STUDENT" && !user.isEmailVerified) {
    try {
      const result = await sendStudentVerification(user);
      if (!result.sent) {
        return {
          error:
            result.reason ||
            "We could not send the verification email. Please try again in a moment.",
          message: "",
        };
      }
    } catch (error) {
      console.error("[verify-email] resend failed", error);
      return {
        error:
          "We could not send the verification email. Please try again in a moment.",
        message: "",
      };
    }
  }

  return generic;
}

export async function requestPasswordResetAction(
  _prev: AuthNoticeState,
  formData: FormData,
): Promise<AuthNoticeState> {
  const email = normalizeEmail(formData.get("email"));
  if (!email) {
    return { error: "", message: GENERIC_RESET_NOTICE };
  }

  const wait = isOtpResendLimited(`reset:${email}`);
  if (wait > 0) {
    return { error: "", message: GENERIC_RESET_NOTICE };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true, name: true, email: true },
  });

  if (user) {
    try {
      const otp = generateOtp();
      const result = await sendPasswordResetOtp({
        fullName: user.name,
        email: user.email,
        otpCode: otp,
      });
      if (
        result.sent ||
        (!isOtpEmailConfigured() && process.env.NODE_ENV !== "production")
      ) {
        await issueHashedToken(user.id, "RESET_PASSWORD", otp, OTP_TTL_MS);
      }
    } catch (error) {
      console.error("[reset-password] send failed", error);
    }
  }

  return { error: "", message: GENERIC_RESET_NOTICE };
}

export async function resetPasswordAction(
  _prev: AuthNoticeState,
  formData: FormData,
): Promise<AuthNoticeState> {
  const email = normalizeEmail(formData.get("email"));
  const otp = normalizeOtp(formData.get("otp"));
  const password = typeof formData.get("password") === "string" ? String(formData.get("password")) : "";
  const confirmPassword =
    typeof formData.get("confirmPassword") === "string"
      ? String(formData.get("confirmPassword"))
      : "";

  if (!email || !/^\d{6}$/.test(otp) || password !== confirmPassword) {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  const parsedPassword = passwordSchema.safeParse(password);
  if (!parsedPassword.success) {
    return {
      error:
        "Enter a new password with 8+ characters, including uppercase, lowercase, and a number.",
      message: "",
    };
  }

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });
  if (!user) {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  const token = await findActiveToken(user.id, "RESET_PASSWORD");
  if (!token || !secretsMatch(otp, token.tokenHash)) {
    return { error: GENERIC_CODE_ERROR, message: "" };
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.$transaction([
    prisma.user.update({
      where: { id: user.id },
      data: { passwordHash },
    }),
    prisma.emailVerificationToken.update({
      where: { id: token.id },
      data: { usedAt: new Date() },
    }),
    prisma.emailVerificationToken.updateMany({
      where: { userId: user.id, purpose: "RESET_PASSWORD", usedAt: null },
      data: { usedAt: new Date() },
    }),
  ]);

  redirect("/login?reset=1");
}
