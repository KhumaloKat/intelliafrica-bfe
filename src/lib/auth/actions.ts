"use server";

import { AuthError } from "next-auth";
import { Prisma } from "@prisma/client";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn, signOut } from "@/auth";
import { resolvePostLoginPath } from "@/lib/auth/callback-url";
import { sendStudentVerification } from "@/lib/auth/verification-actions";
import { loginSchema, registerSchema } from "@/lib/auth/schemas";
import { prisma } from "@/lib/db";

export type AuthFormState = {
  error: string;
};

const GENERIC_LOGIN_ERROR = "Invalid email or password.";
const GENERIC_REGISTER_ERROR = "Could not create the account. Please try again.";

function isNavigationError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string" &&
    (error.digest.startsWith("NEXT_REDIRECT") ||
      error.digest.startsWith("NEXT_HTTP_ERROR_FALLBACK"))
  );
}

export async function loginAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  try {
    return await signInWithPassword(formData);
  } catch (error) {
    if (isNavigationError(error)) {
      throw error;
    }
    console.error(error);
    return { error: GENERIC_LOGIN_ERROR };
  }
}

export async function signInWithPassword(formData: FormData): Promise<AuthFormState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: GENERIC_LOGIN_ERROR };
  }

  const email = parsed.data.email.trim().toLowerCase();
  const callbackUrl = formData.get("callbackUrl");
  const user = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      isEmailVerified: true,
      passwordHash: true,
    },
  });

  if (user) {
    const matches = await bcrypt.compare(parsed.data.password, user.passwordHash);
    if (matches && user.role === "STUDENT" && !user.isEmailVerified) {
      const mail = await sendStudentVerification({
        id: user.id,
        name: user.name,
        email: user.email,
      });
      const callback =
        typeof callbackUrl === "string" && callbackUrl
          ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
          : "";
      const mailQuery = mail.sent ? "" : "&mail=0";
      redirect(
        `/verify-email?email=${encodeURIComponent(email)}${callback}${mailQuery}`,
      );
    }
  }

  try {
    const result = await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirect: false,
    });

    if (
      result &&
      typeof result === "object" &&
      "error" in result &&
      result.error
    ) {
      return { error: GENERIC_LOGIN_ERROR };
    }
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: GENERIC_LOGIN_ERROR };
    }
    throw error;
  }

  if (!user) {
    return { error: GENERIC_LOGIN_ERROR };
  }

  redirect(
    resolvePostLoginPath(
      user.role === "ADMIN" ? "ADMIN" : "STUDENT",
      typeof callbackUrl === "string" ? callbackUrl : undefined,
    ),
  );
}

export async function registerAction(
  _prev: AuthFormState,
  formData: FormData,
): Promise<AuthFormState> {
  const parsed = registerSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return {
      error:
        "Enter a valid name, email, and password (8+ characters, including uppercase, lowercase, and a number).",
    };
  }

  const email = parsed.data.email.trim().toLowerCase();
  const callbackUrl = formData.get("callbackUrl");

  try {
    let user:
      | { id: string; name: string; email: string; role: string }
      | null = null;

    try {
      user = await prisma.user.create({
        data: {
          name: parsed.data.name,
          email,
          passwordHash: await bcrypt.hash(parsed.data.password, 12),
          role: "STUDENT",
          isEmailVerified: false,
        },
        select: { id: true, name: true, email: true, role: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const existing = await prisma.user.findUnique({
          where: { email },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            isEmailVerified: true,
          },
        });
        if (
          existing &&
          existing.role === "STUDENT" &&
          !existing.isEmailVerified
        ) {
          user = existing;
        } else {
          return { error: GENERIC_REGISTER_ERROR };
        }
      } else {
        console.error("[register] create failed", error);
        return { error: GENERIC_REGISTER_ERROR };
      }
    }

    if (!user) {
      return { error: GENERIC_REGISTER_ERROR };
    }

    const mail = await sendStudentVerification(user);
    const callback =
      typeof callbackUrl === "string" && callbackUrl
        ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "";
    const mailQuery = mail.sent ? "" : "&mail=0";
    redirect(
      `/verify-email?email=${encodeURIComponent(email)}${callback}${mailQuery}`,
    );
  } catch (error) {
    if (
      typeof error === "object" &&
      error &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    console.error("[register]", error);
    return { error: GENERIC_REGISTER_ERROR };
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
