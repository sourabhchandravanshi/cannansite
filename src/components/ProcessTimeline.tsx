"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/lib/data";

export function ProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mt-14">
      {/* Progress Track (Desktop) */}
      <div className="relative mb-10 hidden h-[2px] w-full bg-white/10 lg:block">
        <motion.div
          className="absolute left-0 top-0 h-full bg-[#1B6CA8]"
          initial={false}
          animate={{
            width: `${((activeIndex + 1) / processSteps.length) * 100}%`,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {processSteps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={step.number}
              type="button"
              onClick={() => setActiveIndex(index)}
              onMouseEnter={() => setActiveIndex(index)}
              className={`group text-left transition-all duration-300 border p-6 sm:p-8 focus-visible:outline-2 focus-visible:outline-[#1B6CA8] ${
                isActive
                  ? "border-[#1B6CA8] bg-[#191D20]"
                  : "border-white/10 bg-[#101214] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-[family-name:var(--font-manrope)] text-sm font-semibold tracking-[0.18em] ${
                    isActive ? "text-[#1B6CA8]" : "text-[#92999C]"
                  }`}
                >
                  {step.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition-colors ${
                    isActive ? "bg-[#2D8A5E]" : "bg-white/15"
                  }`}
                />
              </div>

              <h3 className="mt-6 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#92999C]">
                {step.description}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
