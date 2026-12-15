/**
 * Structured data for a blog post: BlogPosting, a BreadcrumbList, a FAQPage
 * built from the post's own FAQ section, and for posts tied to a place or
 * service, a Service node describing what Integrate offers and where. No address or ratings are asserted, only facts the post
 * itself establishes.
 */
import { postFaqs, type Post } from "@/lib/blog";
import { absoluteUrl } from "@/lib/site";
import { ORG_ID } from "@/lib/schema";

export function PostJsonLd({ post }: { post: Post }) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  /* The full business node (with logo, address and profiles) is emitted on
     every page by the root layout; the post only points at it. */
  const org = { "@id": ORG_ID };

  const place = post.location
    ? {
        "@type": "Place",
        name: post.location,
        ...(post.region
          ? { containedInPlace: { "@type": "AdministrativeArea", name: post.region } }
          : {}),
      }
    : undefined;

  const serviceName = post.service ?? (post.trade ? `Lead generation for ${post.trade}` : undefined);
  const service =
    serviceName || place
      ? {
          "@type": "Service",
          name: serviceName ?? post.targetKeyword,
          provider: { "@id": org["@id"] },
          ...(place ? { areaServed: place } : { areaServed: { "@type": "Country", name: "United Kingdom" } }),
        }
      : undefined;

  const faqs = postFaqs(post.body);

  const graph: Record<string, unknown>[] = [
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      url,
      mainEntityOfPage: url,
      datePublished: post.date,
      dateModified: post.updated ?? post.date,
      inLanguage: "en-GB",
      keywords: post.targetKeyword,
      articleSection: post.category,
      author: { "@id": org["@id"] },
      publisher: { "@id": org["@id"] },
      ...(post.heroImage ? { image: absoluteUrl(post.heroImage) } : {}),
      ...(place ? { contentLocation: place, spatialCoverage: place } : {}),
      ...(service ? { about: service } : {}),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Blog", item: absoluteUrl("/blog") },
        { "@type": "ListItem", position: 2, name: post.title, item: url },
      ],
    },
  ];

  if (faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
