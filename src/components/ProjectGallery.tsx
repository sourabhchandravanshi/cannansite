"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Expand, MapPin, X } from "lucide-react";
import { projectCategories } from "@/lib/data";
import { ProjectCategory, ProjectItem } from "@/lib/types";

interface ProjectGalleryProps {
  items: ProjectItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter(
          (item) =>
            item.category === selectedCategory ||
            item.tags.includes(selectedCategory)
        );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightboxItem ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxItem]);

  return (
    <div>
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2 border-b border-white/10 pb-8"
      >
        {projectCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#1B6CA8] ${
                active
                  ? "bg-[#1B6CA8] text-white"
                  : "border border-white/15 bg-[#191D20] text-[#92999C] hover:border-white/30 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Masonry / Asymmetric Grid */}
      <motion.div
        layout={!prefersReducedMotion}
        className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, idx) => {
            const isWide = idx % 3 === 0;
            return (
              <motion.article
                key={item.id}
                layout={!prefersReducedMotion}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`group flex flex-col border border-white/10 bg-[#191D20] ${
                  isWide ? "lg:col-span-7" : "lg:col-span-5"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  aria-label={`View full size image: ${item.title}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#101214] text-left focus-visible:outline-2 focus-visible:outline-[#1B6CA8]"
                >
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes={
                      isWide
                        ? "(max-width: 1024px) 100vw, 58vw"
                        : "(max-width: 1024px) 100vw, 42vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101214]/70 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80"
                  />
                  <span className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center border border-white/20 bg-[#101214]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-[0.18em] text-[#1B6CA8] uppercase">
                        {item.category}
                      </span>
                      {item.isIllustrative && (
                        <span className="border border-white/10 bg-[#101214] px-2.5 py-1 text-[10px] font-medium tracking-wider text-[#92999C] uppercase">
                          Capability Showcase
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#92999C]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#92999C]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#2D8A5E]" />
                      {item.location}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="font-medium text-white transition-colors hover:text-[#1B6CA8]"
                    >
                      View Larger
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Accessible Image Lightbox */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#101214]/95 p-4 backdrop-blur-md sm:p-8"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl border border-white/15 bg-[#191D20]"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#101214]/90 text-white transition-colors hover:border-[#1B6CA8]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[16/10] w-full bg-[#101214]">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-white/10 p-6 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-semibold tracking-[0.18em] text-[#1B6CA8] uppercase">
                    {lightboxItem.category}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-white">
                    {lightboxItem.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#92999C]">
                    {lightboxItem.description}
                  </p>
                </div>
                <div className="shrink-0 text-xs text-[#92999C]">
                  {lightboxItem.location}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
