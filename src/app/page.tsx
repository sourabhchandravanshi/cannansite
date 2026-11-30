import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ActionLink } from "@/components/Button";
import { CtaSection } from "@/components/CtaSection";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { getProjects } from "@/lib/cms";
import {
  homeOverviewServices,
  serviceFaqs,
  siteSettings,
  whyCannonPillars,
} from "@/lib/data";

export default async function HomePage() {
  const projects = await getProjects();
  const featuredProjects = projects.slice(0, 4);

  return (
    <>
      {/* SECTION 2: HERO */}
      <section className="relative flex min-h-[92vh] items-end bg-[#101214] pb-20 pt-36 lg:pb-28 lg:pt-44">
        <HeroSlideshow />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <div className="max-w-3xl">
            <Reveal>
              <div className="inline-flex items-center gap-2.5 border border-white/15 bg-[#101214]/75 px-4 py-2 backdrop-blur-sm">
                <span className="h-2 w-2 rounded-full bg-[#2D8A5E]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] text-white/90 uppercase">
                  Proudly Servicing Newcastle &amp; The Hunter Region
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-7 text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[68px]">
                Built on Quality.
                <br />
                Driven by Precision.
              </h1>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                Professional plumbing, drainage and excavation services across
                Newcastle, Lake Macquarie and the Hunter Region. From
                architectural homes to commercial projects, Cannon Contracting
                delivers practical solutions with a commitment to quality
                workmanship.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ActionLink href="/contact" variant="primary">
                  Discuss Your Project
                </ActionLink>
                <ActionLink href="/projects" variant="outline-light">
                  Explore Our Work
                </ActionLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 3: EDITORIAL INTRODUCTION */}
      <section className="bg-[#FFFFFF] py-24 text-[#101214] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                  01 / Company Overview
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl lg:text-5xl">
                  More Than Just Getting the Job Done.
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#4f5659] sm:text-lg">
                  <p>
                    Every successful project starts with the right team. Cannon
                    Contracting brings together practical expertise across
                    plumbing, drainage and excavation, supporting residential
                    and commercial projects throughout the Hunter Region.
                  </p>
                  <p>
                    Whether it&apos;s a new architectural home, a renovation,
                    ongoing maintenance or a larger construction project, our
                    focus remains the same: considered solutions, quality
                    workmanship and getting the details right.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-8">
                  <ActionLink href="/about" variant="outline-dark">
                    About Cannon Contracting
                  </ActionLink>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal>
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#F4F5F3]">
                  <Image
                    src="/images/about-site-prep.jpg"
                    alt="Laser-graded site preparation and formwork for a coastal NSW residential build"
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

      {/* SECTION 4: SERVICES OVERVIEW */}
      <section className="bg-[#101214] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                02 / Core Capabilities
              </span>
              <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Expertise Across Every Stage of Your Project.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <ActionLink href="/services" variant="outline-light">
                View All Services
              </ActionLink>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {homeOverviewServices.map((service, index) => (
              <Reveal key={service.number} delay={index * 0.08}>
                <Link
                  href={service.href}
                  className="group flex h-full flex-col border border-white/10 bg-[#191D20] transition-colors duration-300 hover:border-[#1B6CA8]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101214]">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                    <div>
                      <span className="font-[family-name:var(--font-manrope)] text-xs font-semibold tracking-[0.2em] text-[#1B6CA8] uppercase">
                        {service.number} — Service
                      </span>
                      <h3 className="mt-3 text-2xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#92999C]">
                        {service.description}
                      </p>
                    </div>
                    <div className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-white transition-colors group-hover:text-[#1B6CA8]">
                      <span>Explore Service</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CANNON CONTRACTING */}
      <section className="bg-[#F4F5F3] py-24 text-[#101214] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              03 / Standards
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl lg:text-5xl">
              Good Workmanship. Thoughtful Execution.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyCannonPillars.map((pillar, index) => (
              <Reveal key={pillar.number} delay={index * 0.06}>
                <div className="flex h-full flex-col justify-between border border-[#101214]/10 bg-white p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#1B6CA8]">
                        {pillar.number}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#2D8A5E]" />
                    </div>
                    <h3 className="mt-6 text-xl font-bold text-[#101214]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4f5659]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FEATURED PROJECTS */}
      <section className="bg-[#191D20] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-10 lg:flex-row lg:items-end">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                04 / Project Showcase
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Work That Speaks for Itself.
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <ActionLink href="/projects" variant="outline-light">
                View Full Gallery
              </ActionLink>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.06}>
                <Link
                  href="/projects"
                  className="group block border border-white/10 bg-[#101214] transition-colors duration-300 hover:border-[#1B6CA8]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#1B6CA8] uppercase">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#92999C]">
                        <MapPin className="h-3.5 w-3.5 text-[#2D8A5E]" />
                        {project.location}
                      </span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#92999C]">
                      {project.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: PROJECT PROCESS */}
      <section className="bg-[#101214] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              05 / How We Work
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              A Clear Approach From Start to Finish.
            </h2>
          </Reveal>

          <ProcessTimeline />
        </div>
      </section>

      {/* SECTION 8: SERVICE AREA & AEO SUMMARY */}
      <section className="bg-[#FFFFFF] py-24 text-[#101214] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                  06 / Service Area
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl">
                  Locally Based. Regionally Connected.
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#4f5659]">
                  Supporting residential and commercial projects across
                  Newcastle, Lake Macquarie and the wider Hunter Region.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-8 space-y-3">
                  {siteSettings.serviceRegions.map((region) => (
                    <div
                      key={region}
                      className="flex items-center justify-between border border-[#101214]/10 bg-[#F4F5F3] px-5 py-4"
                    >
                      <span className="font-[family-name:var(--font-manrope)] text-base font-semibold text-[#101214]">
                        {region}
                      </span>
                      <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wider text-[#4f5659] uppercase">
                        <span className="h-2 w-2 rounded-full bg-[#2D8A5E]" />
                        NSW
                      </span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                  Common Questions
                </span>
                <div className="mt-6 divide-y divide-[#101214]/10 border-y border-[#101214]/10">
                  {serviceFaqs.slice(0, 4).map((faq) => (
                    <div key={faq.question} className="py-5">
                      <h3 className="text-base font-bold text-[#101214]">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4f5659]">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA */}
      <CtaSection
        heading="Planning Your Next Project?"
        description="Whether you're planning a new build, renovating, arranging plumbing works or need excavation support, let's talk about what you have in mind."
        buttonLabel="Request a Quote"
      />
    </>
  );
}
