import Image from "next/image";
import { ActionLink } from "./Button";
import { Reveal } from "./MotionPrimitives";

interface CtaSectionProps {
  heading: string;
  description: string;
  buttonLabel: string;
  buttonHref?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function CtaSection({
  heading,
  description,
  buttonLabel,
  buttonHref = "/contact",
  backgroundImage = "/images/project-architectural-exterior.jpg",
  backgroundAlt = "Cannon Contracting site review at an Australian construction project",
}: CtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#101214] py-24 lg:py-32">
      <div className="absolute inset-0">
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#101214] via-[#101214]/90 to-[#101214]/75"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl border-l-2 border-[#1B6CA8] pl-6 sm:pl-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#92999C] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2D8A5E]" />
              Newcastle • Lake Macquarie • Hunter Region
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {heading}
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-5 text-base leading-relaxed text-[#92999C] sm:text-lg">
              {description}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <ActionLink href={buttonHref} variant="primary">
                {buttonLabel}
              </ActionLink>
              <ActionLink href="/services" variant="outline-light">
                Explore Our Services
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
