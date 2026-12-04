"use client";

import Link from "next/link";
import { useActionState } from "react";
import { OtpInput } from "@/components/auth/OtpInput";
import {
  resendVerificationOtpAction,
  verifyEmailAction,
  type AuthNoticeState,
} from "@/lib/auth/verification-actions";

const initial: AuthNoticeState = { error: "", message: "" };

export function VerifyEmailForm({
  email,
  callbackUrl,
  mailFailed,
  devOtp,
}: {
  email: string;
  callbackUrl?: string;
  mailFailed?: boolean;
  devOtp?: string;
}) {
  const [verifyState, verifyAction, verifying] = useActionState(verifyEmailAction, initial);
  const [resendState, resendAction, resending] = useActionState(
    resendVerificationOtpAction,
    initial,
  );

  return (
    <div>
      <form id="contact" action={verifyAction}>
        <div className="row">
          <div className="col-lg-12">
            <h2>Verify your email</h2>
            <p className="auth-form-copy">
              Enter the 6-digit code we email to{" "}
              <strong>{email || "your email"}</strong>. Check spam if it is not
              in your inbox. The code is created when you register, sign in
              before verifying, or tap Resend.
            </p>
            {mailFailed && !devOtp ? (
              <p className="auth-form-error" role="alert">
                We could not email that code. Check spam, wait a minute, then
                tap Resend. If you keep seeing this, the From address on the
                host must be a domain verified in Resend.
              </p>
            ) : null}
            {devOtp ? (
              <p className="auth-form-success" role="status">
                This local app is not using the online Resend keys. Your
                verification code is <strong>{devOtp}</strong>.
              </p>
            ) : null}
          </div>
          <input type="hidden" name="email" value={email} />
          {callbackUrl ? <input type="hidden" name="callbackUrl" value={callbackUrl} /> : null}
          <div className="col-lg-12">
            <OtpInput disabled={verifying} />
          </div>
          {verifyState.error ? (
            <div className="col-lg-12">
              <p className="auth-form-error" role="alert">
                {verifyState.error}
              </p>
            </div>
          ) : null}
          <div className="col-lg-12">
            <fieldset>
              <button type="submit" className="button" disabled={verifying || !email}>
                {verifying ? "Verifying..." : "Verify email"}
              </button>
            </fieldset>
          </div>
        </div>
      </form>
      <form action={resendAction}>
        <input type="hidden" name="email" value={email} />
        <p className="auth-form-copy">
          Didn&apos;t receive it?{" "}
          <button type="submit" className="auth-text-button" disabled={resending || !email}>
            {resending ? "Sending..." : "Resend code"}
          </button>
        </p>
        {resendState.error ? (
          <p className="auth-form-error" role="alert">
            {resendState.error}
          </p>
        ) : null}
        {resendState.message ? (
          <p className="auth-form-success" role="status">
            {resendState.message}
          </p>
        ) : null}
        <p className="auth-form-copy">
          <Link href="/login">Back to login</Link>
        </p>
      </form>
    </div>
  );
}
