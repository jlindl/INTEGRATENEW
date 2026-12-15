import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { CookieBanner } from "@/components/analytics/CookieBanner";
import { ContactClickTracker } from "@/components/analytics/ContactClickTracker";
import { SITE_URL } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationGraph } from "@/lib/schema";

/* Editorial display face — variable, with optical sizing (opsz/SOFT/WONK) */
const fraunces = localFont({
  src: [
    { path: "../assets/fonts/fraunces/fraunces-100-900.woff2", weight: "100 900", style: "normal" },
    { path: "../assets/fonts/fraunces/fraunces-100-900-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  // Not preloaded: the two variable files are ~270 kB together, and with
  // preload on, every page (including ones that never use Fraunces, or only
  // the 15 kB homepage subset) downloads them before its headline can paint.
  // Pages that use Fraunces still load it as soon as their CSS asks for it.
  preload: false,
});

/* Clean, highly legible body face */
const instrument = localFont({
  src: [
    { path: "../assets/fonts/instrument-sans/instrument-sans-400-700.woff2", weight: "400 700", style: "normal" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

/* Engineered mono for labels, numbers, system readouts */
const plexMono = localFont({
  src: [
    { path: "../assets/fonts/ibm-plex-mono/ibm-plex-mono-400.woff2", weight: "400", style: "normal" },
    { path: "../assets/fonts/ibm-plex-mono/ibm-plex-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  // Resolves relative OG images and canonicals to absolute URLs.
  metadataBase: new URL(SITE_URL),
  title: "Integrate | AI automation and websites for UK trades",
  description:
    "Integrate builds AI automation, lead generation and websites for UK trades and service businesses. Missed calls answered, quotes sent, jobs booked.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${instrument.variable} ${plexMono.variable}`}
    >
      <body>
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-2.5 text-paper focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        {/* The business (ProfessionalService) and WebSite nodes on every page, so
            the Service, BlogPosting and FAQ schema on inner pages, which point
            at #organization as provider or publisher, resolve on the same page. */}
        <JsonLd data={organizationGraph()} />
        {children}
        {/* Film grain over everything — gives the light theme physical texture */}
        <div className="grain" aria-hidden="true" />
        {/* Vercel Web Analytics: cookieless page-view counts (see the Cookie Policy). */}
        <Analytics />
        {/* Integrate Analytics: our own cookieless dashboard, incl. call/form/WhatsApp enquiries (see the Cookie Policy). */}
        <Script
          src="https://integrate-analytics.vercel.app/t.js"
          data-site="892b3a06-e0c2-4688-9e5b-9f037534165e"
          strategy="lazyOnload"
        />
        {/* Google Analytics 4: Consent Mode v2, cookies only after "Accept" in the banner. */}
        <GoogleAnalytics />
        {/* Meta Pixel: only loaded after "Accept" in the banner (see the Cookie Policy). */}
        <MetaPixel />
        <ContactClickTracker />
        <CookieBanner />
      </body>
    </html>
  );
}
