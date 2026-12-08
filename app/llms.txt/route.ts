import { getAllPosts } from "@/lib/blog";
import { COMPANY } from "@/lib/legalData";
import { SERVICE_HUBS } from "@/lib/serviceHubs";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import { NICHES } from "@/lib/webDesignData";

export const dynamic = "force-static";

/**
 * llms.txt (llmstxt.org): a plain summary of the site for AI search and
 * assistants. Built from the same data as the pages, so it never drifts:
 * service guides from lib/serviceHubs, web design pages from
 * lib/webDesignData and every blog post from content/blog. Only facts the
 * site already publishes are stated here.
 */
export function GET() {
  const posts = getAllPosts();
  const link = (label: string, path: string, text: string) => `- [${label}](${absoluteUrl(path)}): ${text}`;

  const body = `# ${SITE_NAME}

> AI automation, lead generation and web design for trades and service businesses across the UK.

${COMPANY.name} ("${SITE_NAME}") is a company registered in England and Wales.

## Services

${link("All services", "/services", "Lead generation, Facebook ads, AI WhatsApp and website assistants, websites and AI automation for trades and local businesses across the UK.")}
${SERVICE_HUBS.map((h) => link(h.name, `/services/${h.id}`, h.description)).join("\n")}

## Pages

${link("Web design", "/web-design", "Integrate Web Design: websites and mobile apps.")}
${link("Online stores", "/ecommerce", "For online stores: a custom built Next.js store with Shopify behind it, SEO every month, and 30 story creatives a month for Instagram and Facebook.")}
${link("Review plates", "/review-plates", "NFC review plates for UK businesses. Customers tap with their phone and land on your Google reviews.")}
${link("Testimonials", "/testimonials", "Client stories from the teams whose systems and sites Integrate designed, built and maintains.")}
${link("Blog", "/blog", "Practical notes on getting found, turning enquiries into booked work, and automating the admin.")}
${link("Contact", "/contact", "Enquiry form, email and WhatsApp.")}
${link("Book a call", "/book", "Leave your details to set up a 30-minute strategy call.")}

## Web design by business type

${NICHES.map((n) => link(`Web design for ${n.name.toLowerCase()}`, `/web-design/${n.slug}`, n.positioning)).join("\n")}

## Blog posts

${posts.length ? posts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)).join("\n") : "- New posts are published regularly."}

## Contact

- Email: ${COMPANY.email}
- Phone: ${COMPANY.phoneDisplay}
- Area: the whole of the UK
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
