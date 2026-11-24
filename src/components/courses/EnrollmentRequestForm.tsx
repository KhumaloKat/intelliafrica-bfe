"use client";

import { useActionState } from "react";
import { createEnrollmentRequest } from "@/lib/enrollment-requests/actions";
import { initialCreateEnrollmentRequestState } from "@/lib/enrollment-requests/form-state";
import { EXPERIENCE_LEVELS, TRAINING_TYPES } from "@/lib/enrollment-requests/schemas";

type EnrollmentRequestFormProps = {
  courseId: string;
  courseTitle: string;
  defaultName?: string;
  defaultEmail?: string;
  submitted?: boolean;
};

export function EnrollmentRequestForm({
  courseId,
  courseTitle,
  defaultName,
  defaultEmail,
  submitted = false,
}: EnrollmentRequestFormProps) {
  const [state, formAction, pending] = useActionState(
    createEnrollmentRequest,
    initialCreateEnrollmentRequestState,
  );

  const success = submitted || state.status === "success";

  if (success) {
    return (
      <div className="training-request-success" role="status">
        <h3>Request submitted</h3>
        <p>
          Your training request has been submitted successfully. Our team will review
          your request and contact you with availability and a quotation.
        </p>
        {state.emailNote ? <p>{state.emailNote}</p> : null}
      </div>
    );
  }

  return (
    <form action={formAction} className="training-request-form" noValidate>
      <input type="hidden" name="courseId" value={courseId} />
      <p className="training-request-course">
        <strong>Course:</strong> {courseTitle}
      </p>
      {state.status === "error" ? (
        <p className="enrol-note" role="alert">
          {state.message}
        </p>
      ) : null}

      <p className="hp-field" aria-hidden="true">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </p>

      <h3>Applicant information</h3>
      <div className="row">
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="fullName">Full name *</label>
            <input
              id="fullName"
              name="fullName"
              defaultValue={defaultName ?? ""}
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              name="email"
              type="email"
              defaultValue={defaultEmail ?? ""}
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="phone">Phone number *</label>
            <input id="phone" name="phone" required />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="organization">Organization / Company</label>
            <input id="organization" name="organization" />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="country">Country</label>
            <input id="country" name="country" />
          </fieldset>
        </div>
      </div>

      <h3>Training information</h3>
      <div className="row">
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="trainingType">Training type *</label>
            <select id="trainingType" name="trainingType" required defaultValue="">
              <option value="" disabled>
                Select type
              </option>
              {TRAINING_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="preferredDate">Preferred training date</label>
            <input id="preferredDate" name="preferredDate" type="date" />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="preferredLocation">Preferred location</label>
            <input id="preferredLocation" name="preferredLocation" />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="numberOfParticipants">Number of participants *</label>
            <input
              id="numberOfParticipants"
              name="numberOfParticipants"
              type="number"
              min={1}
              max={500}
              defaultValue={1}
              required
            />
          </fieldset>
        </div>
        <div className="col-lg-6">
          <fieldset>
            <label htmlFor="experienceLevel">Experience level</label>
            <select id="experienceLevel" name="experienceLevel" defaultValue="">
              <option value="">Not specified</option>
              {EXPERIENCE_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </fieldset>
        </div>
        <div className="col-lg-12">
          <fieldset>
            <label htmlFor="message">Message / additional requirements</label>
            <textarea id="message" name="message" rows={5} />
          </fieldset>
        </div>
      </div>

      <fieldset>
        <button type="submit" className="button" disabled={pending}>
          {pending ? "Submitting..." : "Submit Training Request"}
        </button>
      </fieldset>
    </form>
  );
}
