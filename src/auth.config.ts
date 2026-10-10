import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  trustHost: true,
  secret: process.env["AUTH_SECRET"],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
  },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    session({ session, token }) {
      const role = token.role === "ADMIN" ? "ADMIN" : "STUDENT";
      session.user = {
        ...session.user,
        id: typeof token.id === "string" ? token.id : "",
        role,
      };
      return session;
    },
  },
} satisfies NextAuthConfig;
