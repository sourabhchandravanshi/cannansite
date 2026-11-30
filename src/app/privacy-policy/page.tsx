import type { Metadata } from "next";
import { siteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Cannon Contracting regarding project enquiries and website usage.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#101214] pb-24 pt-36 text-white lg:pb-32 lg:pt-44">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
          Legal
        </span>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Privacy Policy
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-[#92999C] sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-white">
              1. Information We Collect
            </h2>
            <p className="mt-2">
              When you submit a project enquiry through the{" "}
              {siteSettings.businessName} website, we collect the details you
              provide in the enquiry form, including your name, email address,
              phone number, project location, project description and any plans
              or photographs you choose to upload.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              2. How We Use Your Information
            </h2>
            <p className="mt-2">
              We use this information solely to respond to your enquiry, assess
              your project requirements, prepare quotes and communicate with you
              regarding plumbing, drainage or excavation works.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">
              3. Storage and Disclosure
            </h2>
            <p className="mt-2">
              We do not sell, rent or trade your personal information to third
              parties. Information is only shared where necessary to deliver
              your requested service or where required by Australian law.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-white">4. Enquiries</h2>
            <p className="mt-2">
              If you have questions about how your enquiry information is
              handled or wish to request an update or removal of your details,
              please contact us via the project enquiry form on our Contact
              page.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
