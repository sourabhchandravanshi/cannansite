import type { Metadata } from "next";
import Image from "next/image";
import { Instagram, MapPin, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/MotionPrimitives";
import { ActionLink } from "@/components/Button";
import { siteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact & Request a Quote",
  description:
    "Request a quote or discuss your plumbing, drainage or excavation project with Cannon Contracting across Newcastle, Lake Macquarie and the Hunter Region.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#101214] pb-14 pt-36 text-white lg:pb-20 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              Contact &amp; Quotes
            </span>
            <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Let&apos;s Talk About Your Project.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#92999C] sm:text-lg">
              Tell us a little about what you&apos;re planning. Whether it&apos;s
              plumbing, drainage, excavation or a construction project, we&apos;d
              be happy to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FORM & REGIONAL DETAILS */}
      <section className="bg-[#101214] pb-24 text-white lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Enquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            {/* Sidebar Details */}
            <aside className="space-y-8 lg:col-span-4">
              <div className="border border-white/10 bg-[#191D20] p-7 sm:p-8">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#1B6CA8] uppercase">
                  Service Locations
                </span>
                <h2 className="mt-3 text-xl font-bold text-white">
                  Where We Work
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#92999C]">
                  Servicing residential, architectural and commercial projects
                  throughout:
                </p>
                <ul className="mt-6 space-y-3">
                  {siteSettings.serviceRegions.map((region) => (
                    <li
                      key={region}
                      className="flex items-center gap-3 border-b border-white/10 pb-3 text-sm font-medium text-white last:border-b-0 last:pb-0"
                    >
                      <MapPin className="h-4 w-4 shrink-0 text-[#2D8A5E]" />
                      <span>{region}, NSW</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/10 bg-[#191D20] p-7 sm:p-8">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#1B6CA8] uppercase">
                  Social &amp; Updates
                </span>
                <h2 className="mt-3 text-xl font-bold text-white">
                  Follow Our Work
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#92999C]">
                  See recent site updates and contracting work on Instagram.
                </p>
                <a
                  href={siteSettings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex w-full items-center justify-between border border-white/15 bg-[#101214] px-4 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#1B6CA8]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Instagram className="h-4 w-4 text-[#1B6CA8]" />
                    <span>{siteSettings.instagramHandle}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#92999C]" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FINAL SECTION */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#191D20] py-24 lg:py-28">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-architectural-home.jpg"
            alt="Architectural residential construction project in NSW"
            fill
            sizes="100vw"
            className="object-cover opacity-20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#101214] via-[#101214]/90 to-[#101214]/75"
          />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start a Conversation With Cannon Contracting.
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#92999C]">
              Ready to review plans or scope upcoming plumbing, drainage or
              excavation works? Send through your project details above.
            </p>
          </div>
          <ActionLink href="/services" variant="outline-light">
            Review Our Services
          </ActionLink>
        </div>
      </section>
    </>
  );
}
