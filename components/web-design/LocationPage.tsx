/**
 * LocationPage: /web-design/<place> (Wigan, Chorley, Lancashire and so on).
 *
 * Laid out exactly like a blog post (same light theme, reading column, "On this
 * page" box, <PostBody> markdown, FAQ block and closing CTA), because these
 * pages are read like an article. Copy lives in lib/webDesignLocations.ts.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { ContactCta } from "@/components/blog/ContactCta";
import { PostBody } from "@/components/blog/mdx";
import { JsonLd } from "@/components/seo/JsonLd";
import { postFaqs, postHeadings } from "@/lib/blog";
import { getLocation, locationBody, type WebDesignLocation } from "@/lib/webDesignLocations";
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

          {/* See the work */}
          <p className="mt-10 rounded-2xl bg-card p-6 hairline leading-relaxed text-ink-2">
            Want to see what we build first?{" "}
            <Link href="/web-design" className="font-medium text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent">
              Browse our web design work
            </Link>{" "}
            by trade, with live demo sites you can click through.
          </p>

          <ContactCta variant="closing" />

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
      </div>
    </article>
  );
}
