"use client";

import { useActionState } from "react";
import { contactInfo, enquirySubjects } from "@/lib/data";
import { Footer } from "@/components/layout/Footer";
import { submitContactMessage } from "@/lib/contact/actions";
import { initialContactFormState } from "@/lib/contact/form-state";

export function ContactUs() {
  const [state, formAction, pending] = useActionState(
    submitContactMessage,
    initialContactFormState,
  );

  return (
    <section className="contact-us" id="contact">
      <div className="container">
        <div className="row">
          <div className="col-lg-9 align-self-center">
            <div className="row">
              <div className="col-lg-12">
                <form id="contact" action={formAction}>
                  <div className="row">
                    <div className="col-lg-12">
                      <h2>Contact the academy</h2>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <input
                          name="name"
                          type="text"
                          id="name"
                          placeholder="YOURNAME...*"
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <input
                          name="email"
                          type="email"
                          id="email"
                          placeholder="YOUR EMAIL..."
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-4">
                      <fieldset>
                        <select name="subject" id="subject" required defaultValue="">
                          <option value="" disabled>
                            Enquiry type *
                          </option>
                          {enquirySubjects.map((subject) => (
                            <option key={subject} value={subject}>
                              {subject}
                            </option>
                          ))}
                        </select>
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <textarea
                          name="message"
                          className="form-control"
                          id="message"
                          placeholder="YOUR MESSAGE..."
                          required
                        />
                      </fieldset>
                    </div>
                    <div className="col-lg-12">
                      <fieldset>
                        <button
                          type="submit"
                          id="form-submit"
                          className="button"
                          disabled={pending}
                        >
                          {pending ? "SENDING..." : "SEND MESSAGE NOW"}
                        </button>
                      </fieldset>
                    </div>
                    {state.status !== "idle" ? (
                      <div className="col-lg-12">
                        <p
                          className={
                            state.status === "error"
                              ? "contact-form-error"
                              : "contact-form-success"
                          }
                          role={state.status === "error" ? "alert" : "status"}
                        >
                          {state.message}
                        </p>
                      </div>
                    ) : null}
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <div className="right-info">
              <ul>
                <li>
                  <h6>Phone Number</h6>
                  <span>{contactInfo.phone}</span>
                </li>
                <li>
                  <h6>Email Address</h6>
                  <span>{contactInfo.email}</span>
                </li>
                <li>
                  <h6>Street Address</h6>
                  <span>{contactInfo.address}</span>
                </li>
                <li>
                  <h6>Website URL</h6>
                  <span>
                    <a href={contactInfo.websiteUrl}>{contactInfo.website}</a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </section>
  );
}
