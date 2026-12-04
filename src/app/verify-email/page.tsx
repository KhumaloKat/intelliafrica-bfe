import { Footer } from "@/components/layout/Footer";
import { VerifyEmailForm } from "@/components/auth/VerifyEmailForm";
import { readDevOtp } from "@/lib/auth/verification-actions";
import { site } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Verify email",
  description: `Verify your ${site.name} student account.`,
};

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; callbackUrl?: string; mail?: string }>;
}) {
  const { email, callbackUrl, mail } = await searchParams;
  const devOtp = await readDevOtp();

  return (
    <>
      <section className="heading-page header-text" id="top">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h6>Your account</h6>
              <h2>Verify email</h2>
            </div>
          </div>
        </div>
      </section>
      <section className="contact-us">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 offset-lg-2 align-self-center">
              <VerifyEmailForm
                email={email?.trim().toLowerCase() ?? ""}
                callbackUrl={callbackUrl}
                mailFailed={mail === "0"}
                devOtp={devOtp}
              />
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}
