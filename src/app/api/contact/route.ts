import { NextRequest, NextResponse } from "next/server";

const ALLOWED_PROJECT_TYPES = new Set([
  "Residential Plumbing",
  "Commercial Plumbing",
  "Plumbing Maintenance",
  "Drainage",
  "Excavation",
  "Renovation",
  "New Construction",
  "Other",
]);

const ALLOWED_CONTACT_METHODS = new Set(["Email", "Phone"]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Honeypot spam protection
    const honeypot = String(formData.get("companyWebsite") || "").trim();
    if (honeypot.length > 0) {
      return NextResponse.json(
        { ok: true, message: "Enquiry received." },
        { status: 200 }
      );
    }

    const fullName = String(formData.get("fullName") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const projectType = String(formData.get("projectType") || "").trim();
    const location = String(formData.get("location") || "").trim();
    const preferredContact = String(
      formData.get("preferredContact") || ""
    ).trim();
    const description = String(formData.get("description") || "").trim();
    const privacyConsent = formData.get("privacyConsent") === "true";
    const attachment = formData.get("attachment");

    const errors: Record<string, string> = {};

    if (fullName.length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone.replace(/\D/g, "").length < 8) {
      errors.phone = "Please enter a valid Australian phone number.";
    }
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      errors.projectType = "Please select a valid project type.";
    }
    if (location.length < 2) {
      errors.location = "Please enter your project suburb or location.";
    }
    if (!ALLOWED_CONTACT_METHODS.has(preferredContact)) {
      errors.preferredContact = "Please select your preferred contact method.";
    }
    if (description.length < 15) {
      errors.description =
        "Please provide a brief description of your project (at least 15 characters).";
    }
    if (!privacyConsent) {
      errors.privacyConsent =
        "Please confirm you agree to our privacy policy before submitting.";
    }

    if (attachment instanceof File && attachment.size > 0) {
      if (attachment.size > MAX_FILE_SIZE_BYTES) {
        errors.attachment = "Uploaded file must be 10 MB or smaller.";
      }
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, errors, message: "Please check the highlighted fields." },
        { status: 400 }
      );
    }

    // Email provider integration (Resend) — requires RESEND_API_KEY & CONTACT_TO_EMAIL in production
    const resendApiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "enquiries@cannoncontracting.com.au";

    if (resendApiKey && toEmail) {
      const emailPayload: Record<string, unknown> = {
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `New Project Enquiry: ${projectType} — ${location}`,
        text: [
          `Name: ${fullName}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          `Project Type: ${projectType}`,
          `Location / Suburb: ${location}`,
          `Preferred Contact: ${preferredContact}`,
          "",
          "Project Description:",
          description,
        ].join("\n"),
      };

      if (attachment instanceof File && attachment.size > 0) {
        const buffer = Buffer.from(await attachment.arrayBuffer());
        emailPayload.attachments = [
          {
            filename: attachment.name,
            content: buffer.toString("base64"),
          },
        ];
      }

      const emailRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailPayload),
      });

      if (!emailRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "We could not deliver your enquiry at this moment. Please try again shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          delivered: true,
          message:
            "Thank you. Your project enquiry has been sent to Cannon Contracting.",
        },
        { status: 200 }
      );
    }

    // When email provider credentials are not yet configured in environment variables
    return NextResponse.json(
      {
        ok: true,
        delivered: false,
        message:
          "Enquiry validated and received. Note: Configure RESEND_API_KEY and CONTACT_TO_EMAIL to enable live email delivery.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
