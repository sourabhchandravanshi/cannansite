import type { Metadata } from "next";
import Image from "next/image";
import { CtaSection } from "@/components/CtaSection";
import { Reveal } from "@/components/MotionPrimitives";
import { ProjectGallery } from "@/components/ProjectGallery";
import { getProjects } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Projects & Gallery",
  description:
    "Explore residential, architectural, commercial, drainage and excavation work supported by Cannon Contracting across Newcastle and the Hunter Region.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[58vh] items-end bg-[#101214] pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="absolute inset-0">
          <Image
            src="/images/project-architectural-exterior.jpg"
            alt="Completed modern Australian architectural home exterior"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/70 to-[#101214]/55"
          />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-6 lg:px-10">
          <Reveal>
            <span className="text-xs font-semibold tracking-[0.22em] text-[#1B6CA8] uppercase">
              Projects &amp; Gallery
            </span>
            <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Projects. Progress. Craftsmanship.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              A closer look at the residential and commercial work supported by
              Cannon Contracting.
            </p>
          </Reveal>
        </div>
      </section>

      {/* GALLERY */}
      <section className="bg-[#101214] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 border-l-2 border-[#2D8A5E] pl-4 text-xs leading-relaxed text-[#92999C]">
            Note: Items marked <span className="text-white">Capability Showcase</span>{" "}
            are illustrative photography representing our scope of work. Verified
            completed Cannon Contracting client projects can be published
            directly via the CMS.
          </div>

          <ProjectGallery items={projects} />
        </div>
      </section>

      {/* FINAL CTA */}
      <CtaSection
        heading="Have Something Similar in Mind?"
        description="Share your plans, site location or project timeline with Cannon Contracting to discuss how we can support your build."
        buttonLabel="Discuss Your Project"
      />
    </>
  );
}
