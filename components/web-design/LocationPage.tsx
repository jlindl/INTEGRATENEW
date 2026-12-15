/**
 * LocationPage: /web-design/<place> (Wigan, Chorley, Lancashire and so on).
 *
 * Laid out like a blog post (light theme, reading column, "On this page" box,
 * <PostBody> markdown, FAQ block), because these pages are read like an
 * article, but branded as Integrate Web Design: its own header and footer, a
 * strip of portfolio work and every route leading back into /web-design.
 * Copy lives in lib/webDesignLocations.ts.
 */
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { PostBody } from "@/components/blog/mdx";
import { JsonLd } from "@/components/seo/JsonLd";
import { postFaqs, postHeadings } from "@/lib/blog";
import { getLocation, locationBody, type WebDesignLocation } from "@/lib/webDesignLocations";
import { getNiche, type Niche } from "@/lib/webDesignData";
import { ORG_ID } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site";

export function locationMetadata(slug: string): Metadata {
  const loc = getLocation(slug);
  if (!loc) return { title: "Not found | Integrate Web Design" };
  const path = `/web-design/${loc.slug}`;
  return {
    title: { absolute: loc.seoTitle },
    description: loc.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      title: loc.seoTitle,
      description: loc.metaDescription,
      url: path,
      siteName: "Integrate",
      locale: "en_GB",
    },
    twitter: { card: "summary_large_image", title: loc.seoTitle, description: loc.metaDescription },
  };
}

function locationJsonLd(loc: WebDesignLocation, body: string) {
  const url = absoluteUrl(`/web-design/${loc.slug}`);
  const faqs = postFaqs(body);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: `Web design in ${loc.name}`,
        serviceType: "Web design",
        description: loc.metaDescription,
        url,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": loc.schemaType, name: loc.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Web design", item: absoluteUrl("/web-design") },
          { "@type": "ListItem", position: 2, name: `Web design in ${loc.name}`, item: url },
        ],
      },
      ...(faqs.length
        ? [
            {
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]
        : []),
    ],
  };
}

export function LocationPage({ slug }: { slug: string }) {
  const loc = getLocation(slug);
  if (!loc) notFound();
  const body = locationBody(loc);
  const sections = postHeadings(body);
  const related = loc.related.map(getLocation).filter((l): l is WebDesignLocation => Boolean(l));
  const showcase = loc.showcase.map(getNiche).filter((n): n is Niche => Boolean(n));

  return (
    <article className="relative overflow-hidden pt-32 pb-28 md:pt-40 md:pb-36">
      <JsonLd data={locationJsonLd(loc, body)} />
      <div className="glow-accent pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative">
        <div className="mx-auto max-w-[44rem]">
          {/* Breadcrumb */}
          <Reveal className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-3">
            <Link href="/web-design" className="transition-colors hover:text-ink">
              Web design
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-accent">{loc.name}</span>
          </Reveal>

          {/* Title */}
          <Reveal as="h1" delay={0.05}>
            <span className="mt-6 block font-display-tuned text-[clamp(2.1rem,5vw,3.6rem)] font-medium leading-[1.06] text-ink">
              {loc.h1}
            </span>
          </Reveal>

          {/* Deck */}
          <Reveal as="p" delay={0.09} className="mt-6 text-xl leading-relaxed text-ink-2">
            {loc.lede}
          </Reveal>

          {/* Meta line: the facts that matter for this place */}
          <Reveal delay={0.12} className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-8 font-mono text-[0.75rem] text-ink-3">
            {loc.points.map((p, i) => (
              <span key={p} className="flex items-center gap-4">
                {i > 0 && <span className="h-[3px] w-[3px] rounded-full bg-line-2" aria-hidden="true" />}
                {p}
              </span>
            ))}
          </Reveal>

          {/* On this page */}
          {sections.length > 1 && (
            <Reveal delay={0.15} className="mt-10">
              <nav aria-label="On this page" className="rounded-2xl bg-card p-6 hairline">
                <p className="font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-3">On this page</p>
                <ol className="mt-4 space-y-2.5">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="leading-snug text-ink-2 underline decoration-accent/60 decoration-1 underline-offset-4 transition-colors hover:text-ink"
                      >
                        {s.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Reveal>
          )}

          {/* Body */}
          <Reveal delay={0.16} className="mt-4">
            <PostBody source={body} />
          </Reveal>

          {/* Closing CTA: web design, not the agency's lead generation */}
          <div id="contact" className="mt-16 scroll-mt-24 rounded-3xl bg-paper-2 p-8 text-center md:p-12">
            <p className="font-display-tuned text-[clamp(1.5rem,3vw,2.1rem)] font-medium leading-tight text-ink">
              Want a website like these for your {loc.name} business?
            </p>
            <p className="mx-auto mt-4 max-w-[46ch] leading-relaxed text-ink-2">
              Tell us about your business and how you win customers. We&apos;ll design a site built to sell the way you actually sell.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/contact" className="rounded-full bg-ink px-7 py-3.5 font-medium text-paper transition-opacity hover:opacity-85">
                Book a call
              </Link>
              <Link href="/web-design#work" className="rounded-full px-7 py-3.5 font-medium text-ink hairline transition-colors hover:bg-card">
                See all our work
              </Link>
            </div>
          </div>

          {/* Other areas */}
          {related.length > 0 && (
            <nav aria-labelledby="areas-heading" className="mt-16">
              <h2 id="areas-heading" className="eyebrow flex items-center gap-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                Web design in other areas
              </h2>
              <ul className="mt-6 flex flex-wrap gap-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/web-design/${r.slug}`}
                      className="inline-block rounded-full bg-card px-5 py-2.5 text-ink-2 hairline transition-colors hover:text-ink"
                    >
                      Web design in {r.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {showcase.length > 0 && (
          <section aria-labelledby="work-heading" className="mx-auto mt-24 max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 id="work-heading" className="eyebrow flex items-center gap-3">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                From our portfolio
              </h2>
              <Link href="/web-design#work" className="font-mono text-[0.75rem] uppercase tracking-[0.16em] text-ink-3 transition-colors hover:text-ink">
                See all our work →
              </Link>
            </div>
            <ul className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {showcase.map((n) => (
                <li key={n.slug}>
                  <Link href={`/web-design/${n.slug}`} className="group block overflow-hidden rounded-3xl bg-card hairline">
                    {n.cover && (
                      <div className="relative aspect-[16/10] overflow-hidden bg-paper-2">
                        <Image
                          src={n.cover.src}
                          alt={`Website design for ${n.name.toLowerCase()}`}
                          fill
                          sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <p className="font-display-tuned text-xl font-medium text-ink">Web design for {n.name.toLowerCase()}</p>
                      <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{n.positioning}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
