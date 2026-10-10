import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/auth/LoginForm";
import { Footer } from "@/components/layout/Footer";
import { getSafeCallbackUrl, resolvePostLoginPath } from "@/lib/auth/callback-url";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Login",
  description: `Sign in to ${site.name}.`,
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string; error?: string }>;
}) {
  const session = await auth();
  const { callbackUrl, error } = await searchParams;
  const safeCallback = getSafeCallbackUrl(callbackUrl, "");

  if (session?.user?.role) {
    redirect(resolvePostLoginPath(session.user.role, callbackUrl));
  }

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Your account</h6>
              <h2>Login</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 align-self-center">
              <LoginForm
                callbackUrl={safeCallback || undefined}
                error={error ? "Invalid email or password." : undefined}
              />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
