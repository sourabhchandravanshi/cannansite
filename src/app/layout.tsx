import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { siteSettings } from "@/lib/data";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://cannoncontracting.com.au";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Cannon Contracting | Plumbing, Drainage & Excavation — Newcastle & Hunter Region",
    template: "%s | Cannon Contracting",
  },
  description:
    "Professional plumbing, drainage and excavation services across Newcastle, Lake Macquarie and the Hunter Region, NSW. Residential, architectural, commercial and maintenance works.",
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: siteSettings.businessName,
    title:
      "Cannon Contracting | Plumbing, Drainage & Excavation — Newcastle & Hunter Region",
    description:
      "Professional plumbing, drainage and excavation services across Newcastle, Lake Macquarie and the Hunter Region, NSW.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cannon Contracting | Plumbing, Drainage & Excavation",
    description:
      "Servicing Newcastle, Lake Macquarie and the Hunter Region, NSW.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["Plumber", "GeneralContractor"],
    name: siteSettings.businessName,
    legalName: siteSettings.legalEntity,
    description: siteSettings.tagline,
    url: siteUrl,
    areaServed: [
      { "@type": "City", name: "Newcastle", addressRegion: "NSW", addressCountry: "AU" },
      { "@type": "City", name: "Lake Macquarie", addressRegion: "NSW", addressCountry: "AU" },
      { "@type": "AdministrativeArea", name: "Hunter Region", addressRegion: "NSW", addressCountry: "AU" },
    ],
    sameAs: [siteSettings.instagramUrl],
  };

  return (
    <html lang="en-AU" className={`${manrope.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-[#101214] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
