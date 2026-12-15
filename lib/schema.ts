/**
 * Shared structured data. The Organization node uses the same @id as the blog
 * JSON-LD (`${SITE_URL}/#organization`), so Google merges them into one entity.
 * Only facts the business has published (company details, contact routes,
 * social profiles) are asserted: no ratings, prices or addresses are invented.
 */
import { COMPANY } from "@/lib/legalData";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export const ORG_ID = `${SITE_URL}/#organization`;

export function organizationGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORG_ID,
        name: SITE_NAME,
        legalName: COMPANY.name,
        url: SITE_URL,
        logo: absoluteUrl("/icon.png"),
        image: absoluteUrl("/opengraph-image"),
        description:
          "AI automation, lead generation and web design for trades and service businesses across the UK.",
        email: COMPANY.email,
        telephone: "+447765977085",
        /* Office on Standishgate in Wigan (the registered office in
           lib/legalData). Local web design pages cover the areas near it;
           everything else is UK-wide. */
        address: {
          "@type": "PostalAddress",
          streetAddress: "98 Standishgate",
          addressLocality: "Wigan",
          addressRegion: "Greater Manchester",
          postalCode: "WN1 1XA",
          addressCountry: "GB",
        },
        areaServed: [
          { "@type": "City", name: "Wigan" },
          { "@type": "City", name: "Chorley" },
          { "@type": "City", name: "Manchester" },
          { "@type": "City", name: "Liverpool" },
          { "@type": "AdministrativeArea", name: "Greater Manchester" },
          { "@type": "AdministrativeArea", name: "Lancashire" },
          { "@type": "AdministrativeArea", name: "Merseyside" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        knowsAbout: [
          "AI automation",
          "AI chatbots",
          "WhatsApp automation",
          "Lead generation",
          "Facebook and Instagram ads",
          "Web design",
          "CRM systems",
        ],
        sameAs: [
          "https://www.instagram.com/integrate_tech",
          "https://www.linkedin.com/company/integrate-tech/",
          "https://www.tiktok.com/@integrate.ai",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
    ],
  };
}

/** Service node for a web-design niche page. */
export function webDesignServiceGraph(opts: { slug: string; name: string; description: string }) {
  const url = absoluteUrl(`/web-design/${opts.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: opts.name,
        serviceType: "Web design",
        description: opts.description,
        url,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "United Kingdom" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Web design", item: absoluteUrl("/web-design") },
          { "@type": "ListItem", position: 2, name: opts.name, item: url },
        ],
      },
    ],
  };
}
