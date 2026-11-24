"use client";

export default function VerifyEmailError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="heading-page header-text">
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <h6>Your account</h6>
            <h2>Unable to load this page</h2>
            <p className="page-heading-intro">
              The verification page hit a server error. Reload and try Resend
              code again.
            </p>
            <button type="button" className="btn btn-primary" onClick={reset}>
              Try again
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
