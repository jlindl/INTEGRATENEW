/**
 * Site-wide constants shared by metadata, the sitemap, JSON-LD and the SEO
 * engine. SITE_URL can be overridden per environment (e.g. preview builds).
 */
export const SITE_URL = (process.env.SITE_URL || "https://www.integrate-tech.co.uk").replace(/\/$/, "");

export const SITE_NAME = "Integrate";

/** The one page every blog post must point to. */
export const CONTACT_PATH = "/contact";

/** Absolute URL for a root-relative path. */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * The default share card (app/opengraph-image.tsx). Pages that set their own
 * openGraph object replace the inherited one, image included, so they list
 * this explicitly unless they have a card of their own.
 */
export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Integrate. AI automation, lead generation and web design.",
};
