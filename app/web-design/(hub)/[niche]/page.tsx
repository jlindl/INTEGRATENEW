import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NicheDetailHero } from "@/components/web-design/NicheDetailHero";
import { NicheDetailContent } from "@/components/web-design/NicheDetailContent";
import { NichePager } from "@/components/web-design/NichePager";
import { ContactBand } from "@/components/web-design/ContactBand";
import { allSlugs, getNiche } from "@/lib/webDesignData";
import { JsonLd } from "@/components/seo/JsonLd";
import { webDesignServiceGraph } from "@/lib/schema";
import { NicheFaq, nicheFaqItems, nicheFaqJsonLd } from "@/components/web-design/NicheFaq";
import { getAllPosts } from "@/lib/blog";
import { NicheGuide } from "@/components/web-design/NicheGuide";
import { getGuide } from "@/lib/nicheGuides";
import type { Niche } from "@/lib/webDesignData";
import { DEFAULT_OG_IMAGE } from "@/lib/site";

/** Meta description length the SEO engine and Search Console snippets work to. */
const DESC_MIN = 140;
const DESC_MAX = 160;

/**
 * Search-led meta description: the niche's own, or one built from the
 * published offer. The candidates run longest first and the first one inside
 * 140 to 160 characters wins, so every niche lands in range whatever the
 * length of its name. Only claims the page already makes: fast, mobile-first
 * sites (the FAQ), the £299 offer (or no price for "on-call" niches) and the
 * live demo where there is one.
 */
function nicheDescription(niche: Niche, withDemo: boolean): string {
  if (niche.metaDescription) return niche.metaDescription;
  const lead = `Web design for ${niche.name.toLowerCase()} across the UK`;
  const offer =
    niche.pricing === "on-call"
      ? "Website, SEO and 30 story creatives a month, priced on a call."
      : "Website, SEO and 30 story creatives for £299 a month.";
  const demo = withDemo && niche.demo ? " See the live demo." : "";
  const candidates = [
    `${lead}. Fast, mobile-first websites built to win enquiries. ${offer}${demo}`,
    `${lead}: fast, mobile-first websites built to win enquiries. ${offer}${demo}`,
    `${lead}: fast, mobile-first websites built to win enquiries. ${offer}`,
    `${lead}: mobile-first websites built to win enquiries. ${offer}`,
    `${lead}. Mobile-first websites that win enquiries. ${offer}`,
  ];
  return (
    candidates.find((c) => c.length >= DESC_MIN && c.length <= DESC_MAX) ??
    candidates.find((c) => c.length <= DESC_MAX) ??
    candidates[candidates.length - 1]
  );
}

/**
 * Keyword-first title, e.g. "Web design for plumbers | Plumber websites that
 * win work | Integrate": the longest form that fits the engine's 70 characters.
 */
function nicheTitle(niche: Niche): string {
  if (niche.seoTitle) return niche.seoTitle;
  const base = `Web design for ${niche.name.toLowerCase()}`;
  const one = niche.singular.charAt(0) + niche.singular.slice(1).toLowerCase();
  const forms = [
    `${base} | ${one} websites that win work | Integrate`,
    `${base} | Websites that win work | Integrate`,
    `${base} | Integrate`,
  ];
  return forms.find((t) => t.length <= 70) ?? forms[forms.length - 1];
}

/** Blog guides written for this trade, e.g. "ai-chatbot-for-electricians". */
function relatedPosts(slug: string) {
  if (slug === "ecommerce" || slug === "kitchens") return [];
  const key = slug.replace(/-decorators$/, "").replace(/s$/, "");
  return getAllPosts()
    .filter((p) => p.slug.includes(key))
    .sort((a, b) => Number(b.slug.startsWith("websites-for")) - Number(a.slug.startsWith("websites-for")))
    .slice(0, 4)
    .map((p) => ({ slug: p.slug, title: p.title }));
}

/**
 * The niche detail template. One dynamic route serves every case study — adding
 * a niche is a data change in lib/webDesignData, not new code here. Pages are
 * statically generated from the data at build time.
 */

type Params = { niche: string };

export function generateStaticParams(): Params[] {
  return allSlugs().map((niche) => ({ niche }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { niche: slug } = await params;
  const niche = getNiche(slug);
  if (!niche) return { title: "Not found | Integrate Web Design" };

  const title = nicheTitle(niche);
  const description = nicheDescription(niche, true);
  const path = `/web-design/${niche.slug}`;
  return {
    title: { absolute: title },
    description,
    // Each niche page gets its own share card text; without this every niche
    // inherited the /web-design layout's Open Graph and Twitter title. Setting
    // openGraph here replaces the inherited image too, so it is listed.
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      siteName: "Integrate",
      locale: "en_GB",
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE.url] },
    alternates: { canonical: path },
  };
}

export default async function NicheDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { niche: slug } = await params;
  const niche = getNiche(slug);
  if (!niche) notFound();
  const faq = nicheFaqItems(niche);
  const guide = getGuide(niche.slug);

  return (
    <>
      <JsonLd
        data={webDesignServiceGraph({
          slug: niche.slug,
          name: niche.h1 ?? `Web design for ${niche.name.toLowerCase()}`,
          description: nicheDescription(niche, false),
        })}
      />
      <JsonLd data={nicheFaqJsonLd(faq)} />
      <NicheDetailHero niche={niche} />
      <NicheDetailContent niche={niche} />
      {guide && <NicheGuide guide={guide} />}
      <NicheFaq niche={niche} items={faq} related={relatedPosts(niche.slug)} />
      <NichePager slug={niche.slug} />
      <ContactBand nicheName={niche.singular} />
    </>
  );
}
