import type { Metadata } from "next";
import Image from "next/image";
import { ActionLink } from "@/components/Button";
import { CtaSection } from "@/components/CtaSection";
import { ImageReveal, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Cannon Contracting—our practical approach to plumbing, drainage and excavation across Newcastle, Lake Macquarie and the Hunter Region.",
  alternates: { canonical: "/about" },
};

const approachPillars = [
  {
    number: "01",
    title: "Understand the Project",
    description:
      "Every site has its own constraints, ground conditions and architectural details. We take the time to review plans, inspect the site and clarify scope before work begins.",
  },
  {
    number: "02",
    title: "Deliver with Precision",
    description:
      "From accurate trench depths and drainage fall to clean rough-in alignments, we execute each stage methodically so downstream trades and finishes align properly.",
  },
  {
    number: "03",
    title: "Focus on Quality",
    description:
      "We do not rush work or cut corners. Our focus is on tidy installations, durable materials and reliable outcomes that hold up over the life of the building.",
  },
];

const supportedWork = [
  {
    title: "Residential Construction",
    description:
      "Under-slab drainage, rough-in pipework and fit-off plumbing for new homes.",
    image: "/images/hero-architectural-home.jpg",
    alt: "Modern Australian residential home under construction",
  },
  {
    title: "Architectural Homes",
    description:
      "Detailed hydraulic coordination for custom architectural builds and coastal sites.",
    image: "/images/project-architectural-exterior.jpg",
    alt: "Completed modern Australian architectural residence",
  },
  {
    title: "Renovations",
    description:
      "Concealed wall rough-ins, kitchen and bathroom plumbing upgrades and drainage alterations.",
    image: "/images/service-renovation.jpg",
    alt: "Contemporary residential renovation rough-in",
  },
  {
    title: "Commercial Plumbing",
    description:
      "Structured plumbing installations and fitouts for commercial buildings and tenancies.",
    image: "/images/service-commercial-plumbing.jpg",
    alt: "Commercial overhead copper and stainless manifold pipework",
  },
  {
    title: "Plumbing Maintenance",
    description:
      "Fault finding, repairs and ongoing maintenance for residential and commercial properties.",
    image: "/images/service-maintenance-pipework.jpg",
    alt: "Precision copper and brass utility pipework",
  },
  {
    title: "Excavation & Drainage",
    description:
      "Site preparation, service trenching, stormwater and subsoil drainage solutions.",
    image: "/images/service-excavation.jpg",
    alt: "Compact excavator performing service trenching on a residential build",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* SECTION 1: HERO */}
      <section className="relative flex min-h-[65vh] items-end bg-[#101214] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="absolute inset-0">
          <Image
            src="/images/about-site-prep.jpg"
            alt="Construction site preparation and formwork in coastal New South Wales"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/70 to-[#101214]/55"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              About Cannon Contracting
            </span>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Built Around Quality. Grounded in Experience.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              Discover Cannon Contracting and our approach to plumbing, drainage
              and excavation across the Hunter Region.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SECTION 2: OUR STORY */}
      <section className="bg-[#FFFFFF] py-24 text-[#101214] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <Reveal>
                <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                  01 / Who We Are
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl lg:text-5xl">
                  Practical Expertise. A Commitment to Doing Things Right.
                </h2>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="mt-6 space-y-5 text-base leading-relaxed text-[#4f5659]">
                  <p>
                    Cannon Contracting is a plumbing, drainage and excavation
                    contractor servicing Newcastle, Lake Macquarie and the wider
                    Hunter Region in New South Wales.
                  </p>
                  <p>
                    We support a broad range of projects—from new residential
                    construction, architectural homes and detailed renovations
                    through to commercial plumbing works, ongoing maintenance
                    and site excavation.
                  </p>
                  <p>
                    Because we handle both the underground groundwork and the
                    final plumbing installations, builders, homeowners and
                    commercial clients benefit from clear accountability and
                    consistent workmanship across every phase of the job.
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <ImageReveal>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F5F3]">
                  <Image
                    src="/images/service-residential-plumbing.jpg"
                    alt="Plumber installing copper and PEX pipework inside a residential timber frame"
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

      {/* SECTION 3: OUR APPROACH */}
      <section className="bg-[#101214] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              02 / Our Approach
            </span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Considered Execution at Every Stage.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
            {approachPillars.map((pillar, index) => (
              <Reveal key={pillar.number} delay={index * 0.08}>
                <div className="flex h-full flex-col border border-white/10 bg-[#191D20] p-8">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-[0.2em] text-[#1B6CA8]">
                      {pillar.number}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#2D8A5E]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#92999C]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WORK WE SUPPORT */}
      <section className="bg-[#F4F5F3] py-24 text-[#101214] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 border-b border-[#101214]/10 pb-10 lg:flex-row lg:items-end">
            <Reveal>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
                03 / Scope of Work
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#101214] sm:text-4xl lg:text-5xl">
                Work We Support.
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <ActionLink href="/services" variant="outline-dark">
                Explore Detailed Services
              </ActionLink>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {supportedWork.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="group flex h-full flex-col border border-[#101214]/10 bg-white">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold text-[#101214]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4f5659]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: BRAND STATEMENT */}
      <section className="bg-[#191D20] py-24 text-white lg:py-32">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <Reveal>
            <span className="inline-block h-1 w-12 bg-[#1B6CA8]" />
            <blockquote className="mt-8 font-[family-name:var(--font-manrope)] text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Every detail matters.
              <br />
              Every project deserves the right approach.
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* SECTION 6: ABOUT CTA */}
      <CtaSection
        heading="Have a Project in Mind?"
        description="Speak with Cannon Contracting about residential plumbing, drainage, excavation or commercial works across Newcastle, Lake Macquarie and the Hunter Region."
        buttonLabel="Talk to Cannon Contracting"
      />
    </>
  );
}
