import Link from "next/link";
import { Instagram, ArrowUpRight, MapPin } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { navigationLinks, siteSettings } from "@/lib/data";

const footerServices = [
  { label: "Residential Plumbing", href: "/services#residential-plumbing" },
  { label: "Commercial Plumbing", href: "/services#commercial-plumbing" },
  { label: "Plumbing Maintenance", href: "/services#plumbing-maintenance" },
  { label: "Drainage Solutions", href: "/services#drainage" },
  { label: "Excavation", href: "/services#excavation" },
  { label: "Renovations & New Builds", href: "/services#renovations-new-construction" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#101214] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#92999C]">
              {siteSettings.tagline} Delivering practical plumbing, drainage and
              excavation solutions for residential, architectural and commercial
              projects.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={siteSettings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/15 bg-[#191D20] px-4 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:border-[#1B6CA8] hover:text-[#1B6CA8]"
              >
                <Instagram className="h-4 w-4 text-[#1B6CA8]" />
                <span>{siteSettings.instagramHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#92999C]" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#92999C] uppercase">
              Navigation
            </h2>
            <ul className="mt-5 space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/85 transition-colors hover:text-[#1B6CA8]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#92999C] uppercase">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {footerServices.map((service) => (
                <li key={service.href}>
                  <Link
                    href={service.href}
                    className="text-sm text-white/85 transition-colors hover:text-[#1B6CA8]"
                  >
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas & Enquiries */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#92999C] uppercase">
              Service Areas
            </h2>
            <ul className="mt-5 space-y-2.5">
              {siteSettings.serviceRegions.map((region) => (
                <li
                  key={region}
                  className="flex items-center gap-2.5 text-sm text-white/85"
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2D8A5E]" />
                  <span>{region}, NSW</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-white/10 pt-6">
              <p className="text-xs text-[#92999C]">
                Planning a build, renovation or site works?
              </p>
              <Link
                href="/contact"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#1B6CA8] transition-colors hover:text-[#2480C4]"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#92999C] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {siteSettings.businessName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-white"
            >
              Project Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
