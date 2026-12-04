import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "@/auth.config";
import { findActiveToken, secretsMatch } from "@/lib/auth/otp";
import { loginSchema } from "@/lib/auth/schemas";
import { getAuthSecret } from "@/lib/auth/secret";
import { prisma } from "@/lib/db";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  secret: getAuthSecret() || undefined,
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        loginGrant: { label: "Grant", type: "text" },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === "string"
            ? credentials.email.trim().toLowerCase()
            : "";
        const loginGrant =
          typeof credentials?.loginGrant === "string" ? credentials.loginGrant : "";

        if (email && loginGrant) {
          const user = await prisma.user.findUnique({ where: { email } });
          if (!user || !user.isEmailVerified) {
            return null;
          }
          const token = await findActiveToken(user.id, "LOGIN_GRANT");
          if (!token || !secretsMatch(loginGrant, token.tokenHash)) {
            return null;
          }
          await prisma.emailVerificationToken.update({
            where: { id: token.id },
            data: { usedAt: new Date() },
          });
          return {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role,
          };
        }

        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) {
          return null;
        }

        const user = await prisma.user.findUnique({
          where: { email: parsed.data.email.trim().toLowerCase() },
        });

        if (!user) {
          await bcrypt.hash(parsed.data.password, 12);
          return null;
        }

        const matches = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!matches) {
          return null;
        }

        if (user.role === "STUDENT" && !user.isEmailVerified) {
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };
      },
    }),
  ],
});
