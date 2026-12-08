import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/ui/Reveal";
import { BlogCard } from "@/components/blog/BlogCard";
import { ContactCta } from "@/components/blog/ContactCta";
import { PostBody } from "@/components/blog/mdx";
import { PostJsonLd } from "@/components/blog/PostJsonLd";
import { PreferredSourceCard } from "@/components/blog/PreferredSourceCard";
import { allPostSlugs, getPost, getRelatedPosts, postHeadings } from "@/lib/blog";
import { hubForService, getHub } from "@/lib/serviceHubs";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return allPostSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found | Integrate Blog" };

  const images = post.heroImage
    ? [{ url: post.heroImage, width: 1080, height: 1080, alt: post.heroImageAlt }]
    : undefined;

  return {
    // Google shows roughly 60 characters: only add the brand when it still fits.
    title: { absolute: post.title.length <= 47 ? `${post.title} | Integrate` : post.title },
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: "Integrate",
      locale: "en_GB",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      ...(images ? { images } : {}),
    },
    twitter: {
      card: post.heroImage ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(post.heroImage ? { images: [post.heroImage] } : {}),
    },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post);
  const sections = postHeadings(post.body);
  const hub = hubForService(post.service) ?? (post.type === "location" ? getHub("lead-generation") : undefined);

  return (
    <article className="relative overflow-hidden pt-32 pb-28 md:pt-40 md:pb-36">
      <PostJsonLd post={post} />
      <div className="glow-accent pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-x relative">
        <div className="mx-auto max-w-[44rem]">
          {/* Breadcrumb */}
          <Reveal className="flex items-center gap-3 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-3">
            <Link href="/blog" className="transition-colors hover:text-ink">
              All posts
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-accent">{post.category}</span>
          </Reveal>

          {/* Title + meta */}
          <Reveal as="h1" delay={0.05}>
            <span className="mt-6 block font-display-tuned text-[clamp(2.1rem,5vw,3.6rem)] font-medium leading-[1.06] text-ink">
              {post.title}
            </span>
          </Reveal>

          {/* Deck: the one-line summary, same text as the meta description */}
          <Reveal as="p" delay={0.09} className="mt-6 text-xl leading-relaxed text-ink-2">
            {post.description}
          </Reveal>

          <Reveal delay={0.12} className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-line pb-8 font-mono text-[0.75rem] text-ink-3">
            <span>{post.author}</span>
            <span className="h-[3px] w-[3px] rounded-full bg-line-2" aria-hidden="true" />
            <time dateTime={post.date}>{post.dateLabel}</time>
            {post.updated && post.updated !== post.date && (
              <>
                <span className="h-[3px] w-[3px] rounded-full bg-line-2" aria-hidden="true" />
                <span>
                  Updated <time dateTime={post.updated}>{post.updatedLabel}</time>
                </span>
              </>
            )}
            <span className="h-[3px] w-[3px] rounded-full bg-line-2" aria-hidden="true" />
            <span>{post.readMinutes} min read</span>
          </Reveal>

          {/* Hero */}
          {post.heroImage && (
            <Reveal delay={0.14} className="mt-10">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-paper-2 hairline">
                <Image
                  src={post.heroImage}
                  alt={post.heroImageAlt ?? ""}
                  fill
                  priority
                  sizes="(min-width: 768px) 44rem, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          )}

          {/* On this page: every section, linked. One column, so it shows on phones too. */}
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
            <PostBody source={post.body} />
          </Reveal>

          <PreferredSourceCard name="Integrate" domain="integrate-tech.co.uk" className="mt-10 text-ink" />

          {/* Up-link to the service hub this post belongs to */}
          {hub && (
            <p className="mt-10 rounded-2xl bg-card p-6 hairline leading-relaxed text-ink-2">
              Part of our guide to{" "}
              <Link href={`/services/${hub.id}`} className="font-medium text-ink underline decoration-accent/60 underline-offset-4 hover:text-accent">
                {hub.name.toLowerCase()}
              </Link>
              : how it works, what good looks like, and every related guide in one place.
            </p>
          )}

          {/* Closing CTA: always rendered, independent of the post body */}
          <ContactCta variant="closing" />

          {/* Back */}
          <div className="mt-12 text-center">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-mono text-[0.75rem] uppercase tracking-[0.16em] text-ink-3 transition-colors hover:text-ink"
            >
              <span aria-hidden="true">←</span> Back to all posts
            </Link>
          </div>
        </div>

        {/* Related posts */}
        {related.length > 0 && (
          <section aria-labelledby="related-heading" className="mx-auto mt-24 max-w-6xl">
            <h2 id="related-heading" className="eyebrow flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              Keep reading
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
