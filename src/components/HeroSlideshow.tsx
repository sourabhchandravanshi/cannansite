"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  {
    src: "/images/hero-architectural-home.jpg",
    alt: "Modern Australian architectural home under construction in coastal New South Wales",
    label: "Architectural Builds",
  },
  {
    src: "/images/service-residential-plumbing.jpg",
    alt: "Plumber installing copper and PEX rough-in pipework inside a modern Australian home",
    label: "Plumbing",
  },
  {
    src: "/images/service-drainage.jpg",
    alt: "Stormwater and subsoil drainage pipe installation with gravel bedding on site",
    label: "Drainage",
  },
  {
    src: "/images/service-excavation.jpg",
    alt: "Compact excavator digging clean service trenches on a residential construction site",
    label: "Excavation",
  },
];

interface HeroSlideshowProps {
  slides?: HeroSlide[];
  intervalMs?: number;
}

export function HeroSlideshow({
  slides = DEFAULT_SLIDES,
  intervalMs = 5500,
}: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length, intervalMs]);

  const currentSlide = slides[currentIndex];

  return (
    <>
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentSlide.src}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              scale: { duration: 6.5, ease: "linear" },
            }}
            className="absolute inset-0"
          >
            <Image
              src={currentSlide.src}
              alt={currentSlide.alt}
              fill
              priority={currentIndex === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#101214] via-[#101214]/70 to-[#101214]/50"
        />
      </div>

      {/* Subtle Slide Indicators */}
      <div
        aria-label="Hero photography slides"
        className="absolute bottom-6 right-6 z-20 hidden items-center gap-3 md:flex lg:bottom-10 lg:right-10"
      >
        {slides.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={slide.label}
              type="button"
              onClick={() => setCurrentIndex(index)}
              aria-label={`Show ${slide.label} photography`}
              aria-pressed={isActive}
              className={`group flex flex-col items-start gap-1.5 text-left transition-opacity duration-300 focus-visible:outline-2 focus-visible:outline-[#1B6CA8] ${
                isActive ? "opacity-100" : "opacity-55 hover:opacity-85"
              }`}
            >
              <span className="text-[10px] font-semibold tracking-[0.18em] text-white uppercase">
                0{index + 1} · {slide.label}
              </span>
              <span className="block h-[2px] w-24 overflow-hidden bg-white/20">
                <span
                  className={`block h-full transition-all duration-500 ${
                    isActive ? "w-full bg-[#1B6CA8]" : "w-0 bg-white"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
