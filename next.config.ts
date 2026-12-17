import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pages rendered per request (e.g. /black-friday, which checks the offer
  // deadline on every request) would otherwise stream their <title>, meta
  // description and Open Graph tags into the <body> for everyone except a
  // short list of known crawlers. Matching every user agent keeps them in the
  // <head>, where link previews, SEO tools and Lighthouse look for them.
  htmlLimitedBots: /.*/,
  // Verification builds set NEXT_DISTDIR to a throwaway dir so a prod build
  // never overwrites the running `next dev` server's shared `.next` chunks.
  distDir: process.env.NEXT_DISTDIR || ".next",
  images: {
    // The /web-design/demo/* showcase sites use curated Unsplash photography
    // until real client imagery exists.
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // The four launch-era sample posts were removed when the blog moved to MDX;
  // send anyone (or any search engine) still holding those URLs to the blog.
  async redirects() {
    return [
      "hidden-cost-of-manual-operations",
      "highest-roi-automation",
      "ai-agents-vs-simple-automation",
      "bespoke-vs-off-the-shelf",
    ]
      .map((slug) => ({ source: `/blog/${slug}`, destination: "/blog", permanent: true }))
      .concat([
        // Old-site URLs Google still requests (Search Console 404 and
        // "crawled, not indexed" reports, Nov 2026).
        { source: "/about", destination: "/", permanent: true },
        { source: "/insights", destination: "/blog", permanent: true },
        { source: "/insights/:path*", destination: "/blog", permanent: true },
        // The old integration library (and its /resources section) no longer exists; Search
        // Console still reports the page as not found (Dec 2026).
        { source: "/resources", destination: "/services", permanent: true },
        { source: "/resources/:path*", destination: "/services", permanent: true },
        // Prices are no longer published; the old pricing page goes to the portal.
        { source: "/web-design/pricing", destination: "/web-design", permanent: true },
        // "Websites for <trade>" posts merged into the /web-design/<trade> pages
        // (3 Dec 2026), so each search has one strong page instead of two
        // competing ones.
        { source: "/blog/websites-for-electricians-that-win-more-enquiries", destination: "/web-design/electricians", permanent: true },
        { source: "/blog/websites-for-roofers-that-win-more-enquiries", destination: "/web-design/roofers", permanent: true },
        { source: "/blog/websites-for-roofers-in-bolton-that-win-more-local-work", destination: "/web-design/roofers", permanent: true },
        { source: "/blog/websites-for-joiners-in-preston-that-win-more-work", destination: "/web-design/joiners", permanent: true },
        { source: "/blog/websites-for-bathroom-fitters-in-rochdale", destination: "/web-design/bathroom-fitters", permanent: true },
        { source: "/blog/websites-for-builders-in-blackpool-that-win-local-work", destination: "/web-design/builders", permanent: true },
        { source: "/blog/websites-for-painters-and-decorators-that-win-more-work", destination: "/web-design/painters-decorators", permanent: true },
        // Merged into the two guides that support the trades offer (7 Dec 2026), so kitchen and
        // bathroom fitters each have one strong lead generation page instead of two thin ones.
        { source: "/blog/kitchen-fitting-leads-in-accrington", destination: "/blog/lead-generation-for-kitchen-fitters", permanent: true },
        { source: "/blog/automation-for-bathroom-fitters-that-chases-quotes-for-you", destination: "/blog/lead-generation-for-bathroom-fitters", permanent: true },
        // Town posts merged into the trade guide they competed with in Search Console (17 Dec 2026):
        // the useful local detail moved across as a section on the guide, so each trade has one page.
        { source: "/blog/loft-conversion-leads-in-burnley-a-practical-guide", destination: "/blog/how-to-get-more-loft-conversion-leads", permanent: true },
        { source: "/blog/marketing-for-loft-conversion-specialists-in-chorley", destination: "/blog/how-to-get-more-loft-conversion-leads", permanent: true },
        { source: "/blog/marketing-for-window-and-door-installers-in-morecambe", destination: "/blog/lead-generation-for-window-and-door-installers-that-works", permanent: true },
        { source: "/blog/marketing-for-fencing-contractors-in-st-helens", destination: "/blog/how-to-get-more-fencing-leads-that-actually-turn-into-jobs", permanent: true },
      ]);
  },
};

export default nextConfig;
