"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

const roles = [
  "Hackathon Organiser",
  "Company Representative",
  "Student Community",
  "College / University",
  "Other",
];

const collaborationTypes = [
  "Monetary Sponsorship",
  "Goodies / Merchandise",
  "Technology Credits",
  "Prizes / Rewards",
  "Infrastructure Support",
  "Mentorship / Speakers",
  "General Partnership",
];

type FormFields = {
  fullName: string;
  email: string;
  organisation: string;
  role: string;
  collaborationType: string;
  eventName: string;
  eventDate: string;
  audienceSize: string;
  requirements: string;
  message: string;
};

const initialFields: FormFields = {
  fullName: "",
  email: "",
  organisation: "",
  role: "",
  collaborationType: "",
  eventName: "",
  eventDate: "",
  audienceSize: "",
  requirements: "",
  message: "",
};

const requiredFields: (keyof FormFields)[] = [
  "fullName",
  "email",
  "organisation",
  "role",
  "collaborationType",
  "requirements",
];

export default function PartnershipEnquiryForm() {
  const [fields, setFields] = useState(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof FormFields, string>>>({});
  const [notice, setNotice] = useState(false);\n  const [referenceId, setReferenceId] = useState<string | null>(null);\n  const [submissionError, setSubmissionError] = useState<string | null>(null);\n  const [isSubmitting, setIsSubmitting] = useState(false);
  const pendingValidationFocus = useRef(false);

  useEffect(() => {
    if (!pendingValidationFocus.current) return;
    document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
    pendingValidationFocus.current = false;
  }, [errors]);

  const updateField = (name: keyof FormFields, value: string) => {
    setFields((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice(false);\n    setReferenceId(null);\n    setSubmissionError(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: Partial<Record<keyof FormFields, string>> = {};

    requiredFields.forEach((name) => {
      if (!fields[name].trim()) nextErrors[name] = "This field is required.";
    });

    if (
      fields.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())
    ) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (
      fields.audienceSize &&
      (!Number.isFinite(Number(fields.audienceSize)) ||
        Number(fields.audienceSize) < 1)
    ) {
      nextErrors.audienceSize = "Enter a number greater than zero.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      pendingValidationFocus.current = true;
      return;
    }

    setNotice(true);
  };

  const inputClass = (name: keyof FormFields) =>
    `fx-form__control${errors[name] ? " has-error" : ""}`;

  const renderError = (name: keyof FormFields) =>
    errors[name] ? (
      <span className="fx-form__error" id={`${name}-error`}>
        {errors[name]}
      </span>
    ) : null;

  return (
    <form className="fx-form" onSubmit={handleSubmit} noValidate>
      <div className="fx-form__heading">
        <span className="fx-eyebrow">START A CONVERSATION</span>
        <span className="fx-form__required-note">* REQUIRED</span>
      </div>

      {notice && (
        <div className="fx-form__notice" role="status">
          <CheckCircle2 aria-hidden="true" />
          <p>
            Your enquiry is ready, but online submission is not connected yet.
            Please email{" "}
            <a href={`mailto:${siteConfig.contact.partnershipsEmail}`}>
              {siteConfig.contact.partnershipsEmail}
            </a>{" "}
            to reach the team.
          </p>
        </div>
      )}

      <div className="fx-form__grid">
        <label className="fx-form__field">
          <span>Full Name *</span>
          <input
            className={inputClass("fullName")}
            name="fullName"
            autoComplete="name"
            value={fields.fullName}
            onChange={(event) => updateField("fullName", event.target.value)}
            required
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
          />
          {renderError("fullName")}
        </label>

        <label className="fx-form__field">
          <span>Email Address *</span>
          <input
            className={inputClass("email")}
            name="email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => updateField("email", event.target.value)}
            required
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {renderError("email")}
        </label>

        <label className="fx-form__field">
          <span>Organisation / Company *</span>
          <input
            className={inputClass("organisation")}
            name="organisation"
            autoComplete="organization"
            value={fields.organisation}
            onChange={(event) => updateField("organisation", event.target.value)}
            required
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={
              errors.organisation ? "organisation-error" : undefined
            }
          />
          {renderError("organisation")}
        </label>

        <label className="fx-form__field">
          <span>Your Role *</span>
          <select
            className={inputClass("role")}
            name="role"
            value={fields.role}
            onChange={(event) => updateField("role", event.target.value)}
            required
            aria-invalid={Boolean(errors.role)}
            aria-describedby={errors.role ? "role-error" : undefined}
          >
            <option value="">Select a role</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
          {renderError("role")}
        </label>

        <label className="fx-form__field">
          <span>Type of Collaboration *</span>
          <select
            className={inputClass("collaborationType")}
            name="collaborationType"
            value={fields.collaborationType}
            onChange={(event) =>
              updateField("collaborationType", event.target.value)
            }
            required
            aria-invalid={Boolean(errors.collaborationType)}
            aria-describedby={
              errors.collaborationType
                ? "collaborationType-error"
                : undefined
            }
          >
            <option value="">Select a collaboration</option>
            {collaborationTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {renderError("collaborationType")}
        </label>

        <label className="fx-form__field">
          <span>Event / Community Name</span>
          <input
            className={inputClass("eventName")}
            name="eventName"
            value={fields.eventName}
            onChange={(event) => updateField("eventName", event.target.value)}
          />
        </label>

        <label className="fx-form__field">
          <span>Expected Event Date</span>
          <input
            className={inputClass("eventDate")}
            name="eventDate"
            type="date"
            value={fields.eventDate}
            onChange={(event) => updateField("eventDate", event.target.value)}
          />
        </label>

        <label className="fx-form__field">
          <span>Estimated Audience Size</span>
          <input
            className={inputClass("audienceSize")}
            name="audienceSize"
            type="number"
            min="1"
            inputMode="numeric"
            value={fields.audienceSize}
            onChange={(event) => updateField("audienceSize", event.target.value)}
          />
        </label>

        <label className="fx-form__field fx-form__field--wide">
          <span>Sponsorship or Collaboration Requirements *</span>
          <textarea
            className={inputClass("requirements")}
            name="requirements"
            rows={3}
            value={fields.requirements}
            onChange={(event) => updateField("requirements", event.target.value)}
            required
            aria-invalid={Boolean(errors.requirements)}
            aria-describedby={
              errors.requirements ? "requirements-error" : undefined
            }
          />
          {renderError("requirements")}
        </label>

        <label className="fx-form__field fx-form__field--wide">
          <span>Additional Message</span>
          <textarea
            className={inputClass("message")}
            name="message"
            rows={2}
            value={fields.message}
            onChange={(event) => updateField("message", event.target.value)}
          />
        </label>
      </div>

      <div className="fx-form__footer">
        <p>Enquiries will be reviewed by the FLUXON team. Support is not guaranteed.</p>
        <button className="fx-button fx-button--primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "SENDING..." : "SUBMIT ENQUIRY"} <ArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
