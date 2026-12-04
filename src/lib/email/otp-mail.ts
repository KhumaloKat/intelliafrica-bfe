import "server-only";

import { isOtpEmailConfigured, sendAccountOtpEmail } from "@/lib/email/resend";

type OtpMailInput = {
  fullName: string;
  email: string;
  otpCode: string;
};

export type OtpSendResult = { sent: boolean; reason?: string };

function logDevOtp(kind: string, email: string, otp: string) {
  if (process.env.NODE_ENV !== "production") {
    console.info(`[email:${kind}] OTP for ${email}: ${otp}`);
  }
}

async function deliver(
  kind: "verify" | "reset",
  input: OtpMailInput,
): Promise<OtpSendResult> {
  if (!isOtpEmailConfigured()) {
    logDevOtp(kind, input.email, input.otpCode);
    return { sent: false, reason: "Email sending is not configured on this server." };
  }

  const result = await sendAccountOtpEmail({
    fullName: input.fullName,
    email: input.email,
    otpCode: input.otpCode,
    purpose: kind,
  });
  if (!result.ok) {
    logDevOtp(kind, input.email, input.otpCode);
    return { sent: false, reason: result.reason };
  }
  return { sent: true };
}

export async function sendVerificationOtp(input: OtpMailInput): Promise<OtpSendResult> {
  return deliver("verify", input);
}

export async function sendPasswordResetOtp(input: OtpMailInput): Promise<OtpSendResult> {
  return deliver("reset", input);
}
