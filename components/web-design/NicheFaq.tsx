/**
 * NicheFaq — the search-facing half of a niche page: what a website for this
 * trade includes, what it costs, the common questions, and links into the
 * related guides. The price matches the current offer on /web-design (£299 a
 * month: website, SEO and 30 social story creatives).
 */
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import type { Niche } from "@/lib/webDesignData";
import { getGuide } from "@/lib/nicheGuides";

/** The shared FAQs for the ecommerce offer (no published price). */
function ecommerceFaqs(trade: string): NicheFaqItem[] {
  return [
    {
      q: `How much does a website for ${trade} cost?`,
      a: "It's a monthly fee covering the store build, SEO every month and 30 story creatives a month. We go through the price on a call once we've seen your store.",
    },
    {
      q: "Do I need to be on Shopify already?",
      a: "No. If you sell on WooCommerce, Wix, Squarespace or something else, we move your products into Shopify, which runs checkout and orders behind your new site.",
    },
    {
      q: "Can I still manage my products myself?",
      a: "Yes. Products, stock, prices and orders stay in your Shopify admin, so you manage them the way you do now.",
    },
    {
      q: "Do you guarantee sales or rankings?",
      a: "No. Nobody can honestly promise rankings or sales. You get the build, SEO work every month and the stories, plus a monthly report so you can see what's changing.",
    },
  ];
}

export type NicheFaqItem = { q: string; a: string };

const INCLUDED = [
  "A design built around how your customers actually choose who to hire",
  "Works properly on phones and loads quickly",
  "Help with the words and layout so it reads well from day one",
  "Page titles, headings and structure set up so Google can understand every page",
  "Set up, launched and handed over ready to go",
  "Fast, secure hosting with SSL, backups and updates included",
  "Small changes done for you each month: new hours, prices, photos, text",
];

/** Lines every £299 site gets, shown after a niche's own "included" lines. */
const INCLUDED_CORE = [
  "Fast, secure hosting with SSL, backups and updates included",
  "Small changes done for you each month: new hours, prices, photos, text",
];

/** The niche's own "what's included" list, falling back to the shared one. */
function includedFor(niche: Niche): string[] {
  if (niche.pricing === "on-call") return INCLUDED_ECOMMERCE;
  const own = getGuide(niche.slug)?.included;
  return own?.length ? [...own, ...INCLUDED_CORE] : INCLUDED;
}

const INCLUDED_ECOMMERCE = [
  "A custom storefront designed for your brand, built in Next.js",
  "Shopify behind it for products, stock, checkout and orders",
  "Products moved over and old URLs redirected if you're changing platform",
  "Collection and product pages set up for search",
  "SEO every month, with a report on the 1st",
  "30 story creatives a month for Instagram and Facebook, approved by you",
];

export function nicheFaqItems(niche: Niche): NicheFaqItem[] {
  const trade = niche.name.toLowerCase();
  const one = niche.singular.toLowerCase();
  const extra = (getGuide(niche.slug)?.faqs ?? []).map((f) => ({ q: f.q, a: f.a }));
  if (niche.pricing === "on-call") return [...ecommerceFaqs(trade), ...extra];
  /* A niche with its own FAQs uses only those, so trade pages don't share
     near identical questions. The shared set below is the fallback. */
  if (extra.length) return extra;
  /* Accountants, law firms, dentists and the like aren't trades. */
  const others = niche.category === "trades" ? "other trades and service businesses" : "other businesses";
  return [
    {
      q: `How much does a website for ${trade} cost?`,
      a: `Integrate's current offer is £299 a month, covering your ${one} website, SEO and 30 story creatives for your socials. Bigger builds with portals, apps or integrations are quoted per project.`,
    },
    {
      q: `What should a ${one} website include?`,
      a: `The essentials are a clear way to call or message you from a phone, proof that you're qualified and trusted (accreditations, reviews and photos of real work), a page for each main service, the areas you cover, and a short enquiry form for jobs that can wait. Everything else is secondary to making it easy for a ready-to-buy customer to get in touch.`,
    },
    {
      q: `Will my website show up on Google?`,
      a: `Every site is built mobile-first and fast, with proper page titles, headings and a sitemap so Google can read and index each page. Nobody can honestly guarantee a ranking, but a well-built site gives you the foundations. For more enquiries on top, Integrate also runs lead generation and Facebook ads for trades.`,
    },
    {
      q: `Can I make changes after the site goes live?`,
      a: `Yes. Up to 30 minutes of edits a month are included in your monthly fee, so new prices, photos, opening hours or text are done for you. Bigger changes are quoted before any work starts.`,
    },
    {
      q: `Do you build websites for ${trade} anywhere in the UK?`,
      a: `Yes. Integrate works with ${trade} and ${others} across the UK. Everything can be done by phone, video call and email, so it doesn't matter where you're based.`,
    },
    ...extra,
  ];
}

export function nicheFaqJsonLd(items: NicheFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function NicheFaq({
  niche,
  items,
  related,
}: {
  niche: Niche;
  items: NicheFaqItem[];
  related: { slug: string; title: string }[];
}) {
  const trade = niche.name.toLowerCase();
  return (
    <section aria-labelledby="niche-faq-heading" className="container-x border-t border-graphite py-20 md:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow text-halo-dim">Websites for {trade}</p>
          <h2
            id="niche-faq-heading"
            className="mt-4 font-display-tuned text-[clamp(1.7rem,3vw,2.4rem)] font-medium leading-tight text-ivory"
          >
            What&rsquo;s included in a {niche.singular.toLowerCase()} website.
          </h2>
          <ul className="mt-6 flex flex-col gap-3">
            {includedFor(niche).map((item) => (
              <li key={item} className="flex gap-3 leading-snug text-mist">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-halo" />
                {item}
              </li>
            ))}
          </ul>
          {niche.pricing === "on-call" ? (
            <p className="mt-6 leading-relaxed text-mist">
              Billed monthly, priced on a call once we&rsquo;ve seen your store.{" "}
              <Link href="/ecommerce#get-started" className="text-ivory underline underline-offset-4 hover:text-halo">
                Tell us about your store
              </Link>
              .
            </p>
          ) : (
            <p className="mt-6 leading-relaxed text-mist">
              £299 a month for your website, SEO and 30 social story creatives.{" "}
              <Link href="/contact" className="text-ivory underline underline-offset-4 hover:text-halo">
                Get a quote for your {niche.singular.toLowerCase()} website
              </Link>
              .
            </p>
          )}
          {related.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow text-halo-dim">Guides for {trade}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {related.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="text-mist underline underline-offset-4 hover:text-ivory">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>

        <div>
          <h2 className="font-display-tuned text-[clamp(1.4rem,2.4vw,1.9rem)] font-medium leading-tight text-ivory">
            Web design for {trade}: common questions
          </h2>
          <div className="mt-6 flex flex-col divide-y divide-graphite">
            {items.map((f) => (
              <details key={f.q} className="group py-5 first:pt-0">
                <summary className="cursor-pointer list-none text-lg font-medium text-ivory marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-3 max-w-[60ch] leading-relaxed text-mist">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
