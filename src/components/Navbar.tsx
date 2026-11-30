"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { navigationLinks } from "@/lib/data";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#101214]/92 backdrop-blur-md"
          : "border-b border-transparent bg-gradient-to-b from-[#101214]/85 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <BrandLogo variant="dark" />

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          {navigationLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? "text-white"
                    : "text-[#92999C] hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[#1B6CA8]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Trigger */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden items-center gap-2 bg-[#1B6CA8] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-[#2480C4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B6CA8] sm:inline-flex"
          >
            <span>Request a Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-11 w-11 items-center justify-center border border-white/15 bg-[#191D20] text-white transition-colors hover:border-[#1B6CA8] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-white/10 bg-[#101214] px-6 pb-8 pt-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-2">
              {navigationLinks.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between border-b border-white/10 py-3.5 text-base font-medium transition-colors ${
                      isActive ? "text-white" : "text-[#92999C] hover:text-white"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-2 w-2 rounded-full bg-[#2D8A5E]" aria-hidden="true" />
                    )}
                  </Link>
                );
              })}

              <div className="pt-5">
                <Link
                  href="/contact"
                  className="flex w-full items-center justify-center gap-2 bg-[#1B6CA8] px-6 py-4 text-sm font-medium text-white transition-colors hover:bg-[#2480C4]"
                >
                  <span>Request a Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <p className="pt-4 text-xs tracking-wider text-[#92999C] uppercase">
                Newcastle • Lake Macquarie • Hunter Region
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
