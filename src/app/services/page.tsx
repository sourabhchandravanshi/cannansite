import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { ActionLink } from "@/components/Button";
import { CtaSection } from "@/components/CtaSection";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { getServices } from "@/lib/cms";
import { serviceFaqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Residential plumbing, commercial plumbing, plumbing maintenance, drainage solutions, excavation and renovation support across Newcastle, Lake Macquarie and the Hunter Region.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[62vh] items-end bg-[#101214] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="absolute inset-0">
          <Image
            src="/images/service-commercial-plumbing.jpg"
            alt="Commercial and construction plumbing pipework installation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/75 to-[#101214]/55"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              Services
            </span>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Practical Solutions. Quality Workmanship.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              From residential plumbing to drainage and excavation, Cannon
              Contracting supports projects across Newcastle, Lake Macquarie and
              the Hunter Region.
            </p>
          </Reveal>

          {/* Quick anchor nav */}
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap gap-2.5">
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="border border-white/15 bg-[#191D20]/85 px-4 py-2 text-xs font-medium tracking-wider text-white/90 uppercase transition-colors hover:border-[#1B6CA8] hover:text-white"
                >
                  {service.number} · {service.shortTitle}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ALTERNATING SERVICE SECTIONS */}
      <div>
        {services.map((service, index) => {
          const isDark = index % 2 === 1;
          const isReversed = index % 2 === 1;

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-24 py-24 lg:py-32 ${
                isDark
                  ? "bg-[#191D20] text-white"
                  : "bg-[#FFFFFF] text-[#101214]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-6 lg:px-10">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                  {/* Text Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <Reveal>
                      <span className="font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                        Service {service.number}
                      </span>
                      <h2
                        className={`mt-3 text-3xl font-bold tracking-tight sm:text-4xl ${
                          isDark ? "text-white" : "text-[#101214]"
                        }`}
                      >
                        {service.title}
                      </h2>
                      <p
                        className={`mt-4 text-base font-medium leading-relaxed sm:text-lg ${
                          isDark ? "text-white/90" : "text-[#101214]/90"
                        }`}
                      >
                        {service.summary}
                      </p>
                    </Reveal>

                    <Reveal delay={0.08}>
                      <div
                        className={`mt-5 space-y-4 text-sm leading-relaxed sm:text-base ${
                          isDark ? "text-[#92999C]" : "text-[#4f5659]"
                        }`}
                      >
                        {service.description.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </Reveal>

                    <Reveal delay={0.14}>
                      <ul
                        className={`mt-7 space-y-2.5 border-t pt-6 ${
                          isDark ? "border-white/10" : "border-[#101214]/10"
                        }`}
                      >
                        {service.scopeItems.map((item) => (
                          <li
                            key={item}
                            className={`flex items-start gap-3 text-sm ${
                              isDark ? "text-white/85" : "text-[#101214]/85"
                            }`}
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2D8A5E]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Reveal>

                    <Reveal delay={0.18}>
                      <div className="mt-8">
                        <ActionLink
                          href="/contact"
                          variant={isDark ? "primary" : "outline-dark"}
                        >
                          Enquire About {service.shortTitle}
                        </ActionLink>
                      </div>
                    </Reveal>
                  </div>

                  {/* Image Column */}
                  <div
                    className={`lg:col-span-6 ${
                      isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <ImageReveal>
                      <div
                        className={`relative aspect-[4/3] w-full overflow-hidden ${
                          isDark ? "bg-[#101214]" : "bg-[#F4F5F3]"
                        }`}
                      >
                        <Image
                          src={service.image}
                          alt={service.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                      </div>
                    </ImageReveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* AEO FAQ SECTION */}
      <section className="bg-[#F4F5F3] py-24 text-[#101214] lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              Service Information
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {serviceFaqs.map((faq, idx) => (
              <Reveal key={faq.question} delay={idx * 0.04}>
                <div className="h-full border border-[#101214]/10 bg-white p-7">
                  <h3 className="text-base font-bold text-[#101214]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4f5659]">
                    {faq.answer}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaSection
        heading="Let's Get Your Project Moving."
        description="Tell us about your plumbing, drainage or excavation requirements across Newcastle, Lake Macquarie or the Hunter Region."
        buttonLabel="Request a Quote"
      />
    </>
  );
}
