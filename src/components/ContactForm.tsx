"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { CheckCircle2, AlertCircle, Upload, Loader2 } from "lucide-react";

const PROJECT_TYPES = [
  "Residential Plumbing",
  "Commercial Plumbing",
  "Plumbing Maintenance",
  "Drainage",
  "Excavation",
  "Renovation",
  "New Construction",
  "Other",
] as const;

interface FormErrors {
  [key: string]: string;
}

export function ContactForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState<string>("Residential Plumbing");
  const [location, setLocation] = useState("");
  const [preferredContact, setPreferredContact] = useState<"Email" | "Phone">(
    "Email"
  );
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(""); // Honeypot

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const validateClient = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 8) {
      nextErrors.phone = "Please enter a valid Australian phone number.";
    }
    if (location.trim().length < 2) {
      nextErrors.location = "Please enter your project suburb or location.";
    }
    if (description.trim().length < 15) {
      nextErrors.description =
        "Please provide at least 15 characters describing your project.";
    }
    if (!privacyConsent) {
      nextErrors.privacyConsent =
        "Please agree to our privacy policy to submit your enquiry.";
    }
    if (file && file.size > 10 * 1024 * 1024) {
      nextErrors.attachment = "File must be 10 MB or smaller.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitStatus(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("fullName", fullName.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("projectType", projectType);
      formData.append("location", location.trim());
      formData.append("preferredContact", preferredContact);
      formData.append("description", description.trim());
      formData.append("privacyConsent", String(privacyConsent));
      formData.append("companyWebsite", companyWebsite);
      if (file) {
        formData.append("attachment", file);
      }

      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as {
        ok: boolean;
        message: string;
        errors?: FormErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setSubmitStatus({
          type: "error",
          message:
            data.message || "Please review the highlighted fields and try again.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message: data.message,
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setLocation("");
      setDescription("");
      setFile(null);
      setPrivacyConsent(false);
    } catch {
      setSubmitStatus({
        type: "error",
        message: "Unable to send your enquiry right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-white/10 bg-[#191D20] p-6 sm:p-10"
    >
      {/* Honeypot field hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="companyWebsite">Company Website</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Full Name <span className="text-[#1B6CA8]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white placeholder-[#92999C]/60 transition-colors focus:border-[#1B6CA8] focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Email Address <span className="text-[#1B6CA8]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com.au"
            className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white placeholder-[#92999C]/60 transition-colors focus:border-[#1B6CA8] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Phone Number <span className="text-[#1B6CA8]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="04XX XXX XXX"
            className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white placeholder-[#92999C]/60 transition-colors focus:border-[#1B6CA8] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-red-400">{errors.phone}</p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <label
            htmlFor="projectType"
            className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Project Type <span className="text-[#1B6CA8]">*</span>
          </label>
          <select
            id="projectType"
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white transition-colors focus:border-[#1B6CA8] focus:outline-none"
          >
            {PROJECT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-[#101214] text-white">
                {type}
              </option>
            ))}
          </select>
          {errors.projectType && (
            <p className="mt-1.5 text-xs text-red-400">{errors.projectType}</p>
          )}
        </div>

        {/* Project Location */}
        <div>
          <label
            htmlFor="location"
            className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
          >
            Project Location / Suburb <span className="text-[#1B6CA8]">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Merewether, Warners Bay, Maitland"
            className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white placeholder-[#92999C]/60 transition-colors focus:border-[#1B6CA8] focus:outline-none"
          />
          {errors.location && (
            <p className="mt-1.5 text-xs text-red-400">{errors.location}</p>
          )}
        </div>

        {/* Preferred Contact Method */}
        <div>
          <span className="block text-xs font-semibold tracking-[0.14em] text-white uppercase">
            Preferred Contact Method <span className="text-[#1B6CA8]">*</span>
          </span>
          <div className="mt-2.5 grid grid-cols-2 gap-3">
            {(["Email", "Phone"] as const).map((method) => (
              <button
                key={method}
                type="button"
                onClick={() => setPreferredContact(method)}
                aria-pressed={preferredContact === method}
                className={`border py-3.5 text-sm font-medium transition-colors ${
                  preferredContact === method
                    ? "border-[#1B6CA8] bg-[#1B6CA8]/20 text-white"
                    : "border-white/15 bg-[#101214] text-[#92999C] hover:border-white/30"
                }`}
              >
                {method}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Description */}
      <div className="mt-6">
        <label
          htmlFor="description"
          className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
        >
          Project Description <span className="text-[#1B6CA8]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          rows={5}
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Tell us about your project scope, timing, site access or any plans you already have..."
          className="mt-2.5 w-full border border-white/15 bg-[#101214] px-4 py-3.5 text-sm text-white placeholder-[#92999C]/60 transition-colors focus:border-[#1B6CA8] focus:outline-none"
        />
        {errors.description && (
          <p className="mt-1.5 text-xs text-red-400">{errors.description}</p>
        )}
      </div>

      {/* File Upload */}
      <div className="mt-6">
        <label
          htmlFor="attachment"
          className="block text-xs font-semibold tracking-[0.14em] text-white uppercase"
        >
          Optional Plans or Site Photographs
        </label>
        <label
          htmlFor="attachment"
          className="mt-2.5 flex cursor-pointer items-center justify-between border border-dashed border-white/20 bg-[#101214] px-4 py-4 transition-colors hover:border-[#1B6CA8]"
        >
          <div className="flex items-center gap-3 text-sm text-[#92999C]">
            <Upload className="h-4 w-4 text-[#1B6CA8]" />
            <span>
              {file ? file.name : "Upload PDF plans or site photos (max 10 MB)"}
            </span>
          </div>
          <span className="text-xs font-medium text-white uppercase">
            {file ? "Change" : "Browse"}
          </span>
          <input
            id="attachment"
            name="attachment"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,.webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="sr-only"
          />
        </label>
        {errors.attachment && (
          <p className="mt-1.5 text-xs text-red-400">{errors.attachment}</p>
        )}
      </div>

      {/* Privacy Consent */}
      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={privacyConsent}
            onChange={(e) => setPrivacyConsent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#1B6CA8]"
          />
          <span className="text-xs leading-relaxed text-[#92999C]">
            I agree to Cannon Contracting collecting and using my enquiry details
            to respond to this project request in accordance with the{" "}
            <Link
              href="/privacy-policy"
              className="text-white underline underline-offset-4 hover:text-[#1B6CA8]"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.privacyConsent && (
          <p className="mt-1.5 text-xs text-red-400">{errors.privacyConsent}</p>
        )}
      </div>

      {/* Submission Status */}
      {submitStatus && (
        <div
          role="status"
          className={`mt-6 flex items-start gap-3 border p-4 text-sm ${
            submitStatus.type === "success"
              ? "border-[#2D8A5E]/50 bg-[#2D8A5E]/10 text-white"
              : "border-red-500/40 bg-red-500/10 text-red-200"
          }`}
        >
          {submitStatus.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2D8A5E]" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          )}
          <span>{submitStatus.message}</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="mt-8">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2.5 bg-[#1B6CA8] px-8 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#2480C4] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>{submitting ? "Submitting Enquiry..." : "Submit Project Enquiry"}</span>
        </button>
      </div>
    </form>
  );
}
