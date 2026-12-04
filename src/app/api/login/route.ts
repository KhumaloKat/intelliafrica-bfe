import { AuthError } from "next-auth";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { resolvePostLoginPath } from "@/lib/auth/callback-url";
import { loginSchema } from "@/lib/auth/schemas";
import { prisma } from "@/lib/db";

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  const callbackUrl = formData.get("callbackUrl");

  if (!parsed.success) {
    redirect("/login?error=1");
  }

  const email = parsed.data.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email },
  });
  const passwordMatches = user
    ? await bcrypt.compare(parsed.data.password, user.passwordHash)
    : false;

  if (!user || !passwordMatches) {
    redirect("/login?error=1");
  }

  if (user.role === "STUDENT" && !user.isEmailVerified) {
    const callback =
      typeof callbackUrl === "string" && callbackUrl
        ? `&callbackUrl=${encodeURIComponent(callbackUrl)}`
        : "";
    redirect(`/verify-email?email=${encodeURIComponent(email)}${callback}`);
  }

  const destination = resolvePostLoginPath(
    user.role === "ADMIN" ? "ADMIN" : "STUDENT",
    typeof callbackUrl === "string" ? callbackUrl : undefined,
  );

  try {
    await signIn("credentials", {
      email,
      password: parsed.data.password,
      redirect: false,
    });
  } catch (error) {
    if (
      typeof error === "object" &&
      error !== null &&
      "digest" in error &&
      typeof error.digest === "string" &&
      error.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw error;
    }
    if (error instanceof AuthError) {
      redirect("/login?error=1");
    }
    console.error("[login]", error);
    redirect("/login?error=1");
  }

  redirect(destination);
}
