import "server-only";

import { Resend } from "resend";

export type ResendSendResult = { ok: true } | { ok: false; reason: string };

const VERIFIED_MAIL_DOMAIN = "intelli-africa.com";
const DEFAULT_FROM = `IntelliAfrica Academy <noreply@${VERIFIED_MAIL_DOMAIN}>`;

function cleanEnv(value: string | undefined) {
  return (value ?? "").trim().replace(/^['"]+|['"]+$/g, "").trim();
}

function firstEnv(...keys: string[]) {
  for (const key of keys) {
    const value = cleanEnv(process.env[key]);
    if (value) {
      return value;
    }
  }
  return "";
}

function extractEmail(from: string) {
  const angled = from.match(/<([^>]+)>/);
  return (angled?.[1] ?? from).trim();
}

function mailDomain(email: string) {
  return email.split("@").at(-1)?.replace(/>/g, "").trim().toLowerCase() ?? "";
}

function normalizeFrom(from: string) {
  if (!from) {
    return DEFAULT_FROM;
  }
  const email = extractEmail(from);
  if (mailDomain(email) === VERIFIED_MAIL_DOMAIN) {
    return from.includes("<") ? from : `IntelliAfrica Academy <${email}>`;
  }
  return DEFAULT_FROM;
}

function getResendConfig() {
  const apiKey = firstEnv("RESEND_API_KEY");
  const from = normalizeFrom(
    firstEnv("RESEND_FROM", "EMAIL_FROM", "MAIL_FROM", "FROM"),
  );
  return {
    apiKey,
    from,
    to: firstEnv("CONTACT_TO_EMAIL", "CONTACT_EMAIL", "CONTACT_TO"),
  };
}

export function isResendConfigured() {
  return Boolean(getResendConfig().apiKey);
}

export function isOtpEmailConfigured() {
  return isResendConfigured();
}

export function isContactEmailConfigured() {
  const { to } = getResendConfig();
  return isResendConfigured() && Boolean(to);
}

async function sendMail({
  to,
  subject,
  text,
  html,
  replyTo,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<ResendSendResult> {
  const { apiKey, from } = getResendConfig();
  if (!apiKey) {
    return { ok: false, reason: "Email sending is not configured on this server." };
  }
  if (!to) {
    return { ok: false, reason: "No recipient address is set." };
  }

  const sender = from || DEFAULT_FROM;
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: sender,
      to: [to],
      ...(replyTo ? { replyTo } : {}),
      subject,
      text,
      html,
    });
    if (error) {
      const fromDomain = sender.split("@").at(-1)?.replace(">", "") ?? "";
      console.error("[resend]", { fromDomain, error });
      return { ok: false, reason: publicResendReason(error.message) };
    }
    return { ok: true };
  } catch (error) {
    console.error("[resend]", error);
    return { ok: false, reason: "Could not send the email." };
  }
}

export async function sendContactEmail({
  name,
  email,
  subject,
  message,
}: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<ResendSendResult> {
  const { to } = getResendConfig();
  if (!to) {
    return { ok: false, reason: "Set CONTACT_TO_EMAIL." };
  }

  return sendMail({
    to,
    replyTo: email,
    subject: `[IntelliAfrica] ${subject}`,
    text: [
      `New contact message from ${name} <${email}>`,
      "",
      `Subject: ${subject}`,
      "",
      message,
    ].join("\n"),
    html: `
      <p><strong>New contact message</strong></p>
      <p><strong>Name:</strong> ${escapeHtml(name)}<br />
      <strong>Email:</strong> ${escapeHtml(email)}<br />
      <strong>Subject:</strong> ${escapeHtml(subject)}</p>
      <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
    `,
  });
}

export type TrainingRequestMail = {
  courseTitle: string;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  country: string;
  trainingType: string;
  preferredDate: string;
  preferredLocation: string;
  numberOfParticipants: string;
  experienceLevel: string;
  message: string;
  submittedAt: string;
};

export async function sendTrainingRequestEmail(
  input: TrainingRequestMail,
): Promise<ResendSendResult> {
  const { to } = getResendConfig();
  if (!to) {
    return { ok: false, reason: "Set CONTACT_TO_EMAIL." };
  }

  const lines = [
    ["Course", input.courseTitle],
    ["Name", input.fullName],
    ["Email", input.email],
    ["Phone", input.phone],
    ["Organization", input.organization],
    ["Country", input.country],
    ["Training type", input.trainingType],
    ["Preferred date", input.preferredDate],
    ["Preferred location", input.preferredLocation],
    ["Participants", input.numberOfParticipants],
    ["Experience", input.experienceLevel],
    ["Submitted", input.submittedAt],
  ] as const;

  return sendMail({
    to,
    replyTo: input.email,
    subject: `[IntelliAfrica] Training request: ${input.courseTitle}`,
    text: [
      "A new training request was submitted.",
      "",
      ...lines.map(([label, value]) => `${label}: ${value}`),
      "",
      "Message:",
      input.message,
    ].join("\n"),
    html: `
      <p><strong>New training request</strong></p>
      <p>${lines
        .map(
          ([label, value]) =>
            `<strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}`,
        )
        .join("<br />")}</p>
      <p><strong>Message:</strong><br />${escapeHtml(input.message).replace(/\n/g, "<br />")}</p>
    `,
  });
}

export async function sendAccountOtpEmail({
  fullName,
  email,
  otpCode,
  purpose,
}: {
  fullName: string;
  email: string;
  otpCode: string;
  purpose: "verify" | "reset";
}): Promise<ResendSendResult> {
  const verifying = purpose === "verify";
  const subject = verifying
    ? "Your IntelliAfrica verification code"
    : "Your IntelliAfrica password reset code";
  const intro = verifying
    ? "Use this code to verify your IntelliAfrica account."
    : "Use this code to reset your IntelliAfrica password.";
  const name = fullName.trim() || "there";

  return sendMail({
    to: email,
    subject,
    text: [`Hello ${name},`, "", intro, "", otpCode, "", "This code expires in 10 minutes.", "", "If you did not ask for this, you can ignore the email."].join("\n"),
    html: `
      <p>Hello ${escapeHtml(name)},</p>
      <p>${escapeHtml(intro)}</p>
      <p style="font-size:28px;letter-spacing:6px;font-weight:700;">${escapeHtml(otpCode)}</p>
      <p>This code expires in 10 minutes.</p>
      <p>If you did not ask for this, you can ignore the email.</p>
    `,
  });
}

export async function sendQuoteEmail({
  fullName,
  email,
  courseTitle,
  amount,
  currency,
  message,
}: {
  fullName: string;
  email: string;
  courseTitle: string;
  amount: string;
  currency: string;
  message: string;
}): Promise<ResendSendResult> {
  const name = fullName.trim() || "there";
  const quoteLine = `${amount} ${currency}`.trim();
  const note = message.trim();

  return sendMail({
    to: email,
    subject: `[IntelliAfrica] Quote for ${courseTitle}`,
    text: [
      `Hello ${name},`,
      "",
      `Here is a quote for ${courseTitle}: ${quoteLine}.`,
      note ? "" : null,
      note || null,
      "",
      "This quote is from IntelliAfrica Academy.",
    ]
      .filter((line) => line !== null)
      .join("\n"),
    html: `
      <p>Hello ${escapeHtml(name)},</p>
      <p>Here is a quote for <strong>${escapeHtml(courseTitle)}</strong>: ${escapeHtml(quoteLine)}.</p>
      ${note ? `<p>${escapeHtml(note).replace(/\n/g, "<br />")}</p>` : ""}
      <p>This quote is from IntelliAfrica Academy.</p>
    `,
  });
}

function publicResendReason(message: string) {
  const text = message.trim();
  if (/not verified/i.test(text) || /testing emails/i.test(text)) {
    return "Resend rejected the From address. Send from an address at intelli-africa.com (for example noreply@intelli-africa.com), not a subdomain or Gmail.";
  }
  return text || "Could not send the email.";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
