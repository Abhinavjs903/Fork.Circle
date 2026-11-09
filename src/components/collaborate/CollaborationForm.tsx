"use client";

import React, { useState } from "react";
import { CheckCircle2, AlertCircle, ArrowUpRight, Copy, Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import Button from "@/components/ui/Button";

interface FormState {
  fullName: string;
  email: string;
  organization: string;
  role: string;
  collaborationType: string;
  eventName: string;
  expectedDate: string;
  estimatedAudience: string;
  message: string;
}

const initialFormState: FormState = {
  fullName: "",
  email: "",
  organization: "",
  role: "",
  collaborationType: "",
  eventName: "",
  expectedDate: "",
  estimatedAudience: "",
  message: "",
};

export function CollaborationForm() {
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submissionSuccess, setSubmissionSuccess] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.organization.trim()) {
      newErrors.organization = "Organization / Company / College is required.";
    }

    if (!formData.role.trim()) {
      newErrors.role = "Your role is required (e.g., Lead Organizer, DevRel Lead).";
    }

    if (!formData.collaborationType) {
      newErrors.collaborationType = "Please select a collaboration type.";
    }

    if (!formData.eventName.trim()) {
      newErrors.eventName = "Event or Organization name is required.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please describe your collaboration requirements.";
    } else if (formData.message.trim().length < 15) {
      newErrors.message = "Message must be at least 15 characters long.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/collaborate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...formData, source: "collaborate" }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        if (result.errors) {
          setErrors(result.errors);
        }
        setServerError(
          result.message || "Failed to submit request. Please check your inputs."
        );
      } else {
        setSubmissionSuccess({
          referenceId: result.referenceId,
          message: result.message,
        });
        setFormData(initialFormState);
      }
    } catch (err) {
      console.error("Submission failed:", err);
      setServerError(
        "Network connection failed. Unable to reach the server. Please check your internet or email us directly at contact@fluxon.community."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = () => {
    if (submissionSuccess?.referenceId) {
      navigator.clipboard.writeText(submissionSuccess.referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (submissionSuccess) {
    return (
      <div className="p-8 sm:p-12 bg-surface border border-cyan-electric/40 editorial-box space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-cyan-electric/10 border border-cyan-electric flex items-center justify-center text-cyan-electric">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric block">
              REQUEST RECORDED // TRANSMITTED
            </span>
            <h3 className="text-2xl font-bold text-white uppercase">
              Collaboration Request Logged
            </h3>
          </div>
        </div>

        <p className="text-offwhite-200 text-base leading-relaxed">
          {submissionSuccess.message}
        </p>

        <div className="p-4 bg-surface-elevated border border-surface-border flex items-center justify-between font-mono text-xs">
          <div>
            <span className="text-offwhite-300 block mb-1">
              INQUIRY REFERENCE ID:
            </span>
            <span className="text-cyan-electric font-bold text-sm tracking-widest">
              {submissionSuccess.referenceId}
            </span>
          </div>
          <button
            onClick={handleCopyReference}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-surface border border-surface-border hover:border-cyan-electric/50 text-offwhite-200 hover:text-white transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-cyan-electric" />
                <span>COPIED</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-offwhite-300" />
                <span>COPY ID</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2 text-xs font-mono text-offwhite-300 pt-2 border-t border-surface-border">
          <div>
            Need immediate follow-up? Mention this Reference ID when reaching out to{" "}
            <a
              href={`mailto:${siteConfig.contact.partnershipsEmail}`}
              className="text-cyan-electric underline underline-offset-2"
            >
              {siteConfig.contact.partnershipsEmail}
            </a>
          </div>
        </div>

        <div className="pt-4">
          <Button
            onClick={() => setSubmissionSuccess(null)}
            variant="secondary"
            size="md"
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-8 sm:p-10 bg-surface border border-surface-border space-y-6 editorial-box"
      noValidate
    >
      <div className="flex items-center justify-between border-b border-surface-border pb-4">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-electric">
          // COLLABORATION DISPATCH FORM
        </span>
        <span className="font-mono text-[10px] text-offwhite-300 uppercase">
          * REQUIRED FIELDS
        </span>
      </div>

      {serverError && (
        <div className="p-4 bg-red-950/40 border border-red-500/40 text-red-200 text-xs font-mono flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
          <div>{serverError}</div>
        </div>
      )}

      {/* Row 1: Name and Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="e.g. Alex Mercer"
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.fullName ? "border-red-500" : "border-surface-border"
            }`}
          />
          {errors.fullName && (
            <p className="font-mono text-xs text-red-400">{errors.fullName}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="name@organization.com"
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.email ? "border-red-500" : "border-surface-border"
            }`}
          />
          {errors.email && (
            <p className="font-mono text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      {/* Row 2: Organization and Role */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Organization / Company / College *
          </label>
          <input
            type="text"
            name="organization"
            value={formData.organization}
            onChange={handleChange}
            placeholder="e.g. ACM Club / TechCorp / Apex Univ"
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.organization ? "border-red-500" : "border-surface-border"
            }`}
          />
          {errors.organization && (
            <p className="font-mono text-xs text-red-400">{errors.organization}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Your Role *
          </label>
          <input
            type="text"
            name="role"
            value={formData.role}
            onChange={handleChange}
            placeholder="e.g. Lead Organizer / DevRel Lead / President"
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.role ? "border-red-500" : "border-surface-border"
            }`}
          />
          {errors.role && (
            <p className="font-mono text-xs text-red-400">{errors.role}</p>
          )}
        </div>
      </div>

      {/* Row 3: Collaboration Type & Event Name */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Collaboration Type *
          </label>
          <select
            name="collaborationType"
            value={formData.collaborationType}
            onChange={handleChange}
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.collaborationType ? "border-red-500" : "border-surface-border"
            }`}
          >
            <option value="" disabled className="bg-canvas text-offwhite-300">
              Select Collaboration Type
            </option>
            {siteConfig.collaborationTypes.map((type) => (
              <option key={type} value={type} className="bg-canvas text-white">
                {type}
              </option>
            ))}
          </select>
          {errors.collaborationType && (
            <p className="font-mono text-xs text-red-400">
              {errors.collaborationType}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Event / Organization Name *
          </label>
          <input
            type="text"
            name="eventName"
            value={formData.eventName}
            onChange={handleChange}
            placeholder="e.g. HackCon '26 / Autumn BuildSprint"
            className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors ${
              errors.eventName ? "border-red-500" : "border-surface-border"
            }`}
          />
          {errors.eventName && (
            <p className="font-mono text-xs text-red-400">{errors.eventName}</p>
          )}
        </div>
      </div>

      {/* Row 4: Optional fields (Expected Date & Estimated Audience) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Expected Event Date <span className="text-offwhite-300 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            name="expectedDate"
            value={formData.expectedDate}
            onChange={handleChange}
            placeholder="e.g. October 2026 or Q4"
            className="w-full bg-surface-elevated border border-surface-border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
            Estimated Audience / Reach <span className="text-offwhite-300 font-normal">(Optional)</span>
          </label>
          <input
            type="text"
            name="estimatedAudience"
            value={formData.estimatedAudience}
            onChange={handleChange}
            placeholder="e.g. 300+ builders / 15 colleges"
            className="w-full bg-surface-elevated border border-surface-border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors"
          />
        </div>
      </div>

      {/* Row 5: Message / Requirements */}
      <div className="space-y-2">
        <label className="block font-mono text-xs uppercase tracking-wider text-offwhite-200">
          Message / Requirements *
        </label>
        <textarea
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Describe your event or organization, what kind of support or sponsorship you need, and any timelines we should be aware of..."
          className={`w-full bg-surface-elevated border px-4 py-3 text-sm text-white placeholder-dim focus:outline-none focus:border-cyan-electric transition-colors resize-y ${
            errors.message ? "border-red-500" : "border-surface-border"
          }`}
        />
        {errors.message && (
          <p className="font-mono text-xs text-red-400">{errors.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <div className="pt-4 border-t border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-xs text-offwhite-300">
          Reviewed within 48 business hours by the FLUXON Ecosystem team.
        </div>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isSubmitting}
          showArrow
          className="w-full sm:w-auto"
        >
          SUBMIT COLLABORATION REQUEST
        </Button>
      </div>
    </form>
  );
}

export default CollaborationForm;
