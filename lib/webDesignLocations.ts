/**
 * Location pages for Integrate Web Design: /web-design/<place>.
 *
 * Integrate's office is at 98 Standishgate, Wigan, so these pages target the
 * places within easy reach of it: the town itself, its neighbours and the two
 * city regions either side. Each page is written for that place, not
 * generated from a template, so no two read the same.
 *
 * Rules for this file (the same ones as lib/nicheGuides.ts):
 * - No invented facts: no stats, results, client names, review counts or
 *   journey times. Local detail is general geography anyone can check.
 * - No ranking or results promises.
 * - British English, no em or en dashes.
 * - Links are written [text](/path) and rendered by <NicheGuide>. Internal
 *   paths only.
 */
import type { NicheGuide } from "@/lib/nicheGuides";

export type LocationKind = "town" | "city" | "county" | "region";

export type WebDesignLocation = {
  slug: string;
  /** Place name as written in copy, e.g. "Greater Manchester". */
  name: string;
  kind: LocationKind;
  /** schema.org type for areaServed. */
  schemaType: "City" | "AdministrativeArea";
  seoTitle: string;
  metaDescription: string;
  h1: string;
  /** Hero line under the H1. */
  lede: string;
  /** Short facts shown under the hero, all true for this place. */
  points: string[];
  /** Places named on the page, shown as the "areas we cover" list. */
  covers: string[];
  guide: NicheGuide;
  faqs: { q: string; a: string }[];
  /** Other location pages to link to, most related first. */
  related: string[];
  /** Portfolio pieces (niche slugs from lib/webDesignData) shown on the page. */
  showcase: string[];
};

/** What the monthly plan includes, shown as a table on every location page. */
const INCLUDED: [string, string][] = [
  ["Design", "Built around how your customers choose who to hire, using your own photos and words"],
  ["Mobile and speed", "Built mobile-first and quick to load, so nobody gives up waiting"],
  ["SEO", "Page titles, headings, structure and a sitemap set up at launch, then SEO work every month with a report"],
  ["Social content", "30 story creatives a month for Instagram and Facebook, approved by you"],
  ["Hosting and security", "Fast hosting, SSL, backups and updates included"],
  ["Changes", "Up to 30 minutes of edits a month: prices, photos, hours, text"],
  ["Enquiries", "Calls, forms and messages that go straight to your phone"],
];

/**
 * The page body as markdown, rendered by the same <PostBody> as blog posts, so
 * location pages read exactly like a blog post: H2 sections (listed in "On this
 * page"), a table, lists and a "Frequently asked questions" block that also
 * feeds the FAQPage schema.
 */
export function locationBody(loc: WebDesignLocation): string {
  const out: string[] = [];
  out.push(...loc.guide.intro);
  loc.guide.sections.forEach((s, i) => {
    const last = i === loc.guide.sections.length - 1;
    if (last) {
      out.push(`## Areas we cover in and around ${loc.name}`);
      out.push(`We work with businesses right across ${loc.name}, including:`);
      out.push(loc.covers.map((c) => `- ${c}`).join("\n"));
      out.push("Not on the list? If you are nearby, we can almost certainly help. [Get in touch](/contact) and ask.");
    }
    out.push(`## ${s.title}`);
    out.push(...s.paras);
    if (last) {
      out.push(["| What | Included |", "| --- | --- |", ...INCLUDED.map(([a, b]) => `| ${a} | ${b} |`)].join("\n"));
    }
  });
  out.push("## Frequently asked questions");
  for (const f of loc.faqs) out.push(`### ${f.q}`, f.a);
  return out.join("\n\n");
}

const OFFER =
  "The current offer is £299 a month for the website, SEO and 30 story creatives for your socials, with hosting, security and up to 30 minutes of changes a month included. Bigger builds with booking systems, portals or apps are quoted per project.";

/** Shared FAQs, phrased for the place. */
function sharedFaqs(place: string): { q: string; a: string }[] {
  return [
    {
      q: `How much does web design in ${place} cost with Integrate?`,
      a: OFFER,
    },
    {
      q: "Can you guarantee my website will rank on Google?",
      a: "No, and nobody honestly can. What we do is build the site fast, mobile-first and properly structured, set up every page so Google can read it, and keep working on SEO every month with a report so you can see what is changing.",
    },
    {
      q: "Do I own my website?",
      a: "Your domain, your content and your photos are yours. We look after the build, hosting and updates while you are on the monthly plan, and we talk you through the options on the call if you ever want to move it.",
    },
  ];
}

export const LOCATIONS: WebDesignLocation[] = [
  /* ---- Wigan: home ---------------------------------------------- */
  {
    slug: "wigan",
    name: "Wigan",
    kind: "town",
    schemaType: "City",
    seoTitle: "Web Design Wigan | Integrate Web Design",
    metaDescription:
      "Web design in Wigan from a studio on Standishgate. Fast, mobile-first websites for Wigan trades and local businesses, with SEO included. Book a call.",
    h1: "Web design in Wigan",
    lede: "Integrate Web Design builds websites for Wigan businesses, from our office on Standishgate in the town centre.",
    points: ["Office at 98 Standishgate, WN1 1XA", "Meet in person or on a call", "Website, SEO and socials in one plan"],
    covers: ["Wigan town centre", "Standish", "Orrell", "Pemberton", "Hindley", "Ince", "Ashton-in-Makerfield", "Leigh", "Atherton", "Tyldesley", "Golborne", "Shevington", "Aspull"],
    guide: {
      heading: "A Wigan web designer you can actually go and see",
      intro: [
        "Integrate is a Wigan business. Our office is at 98 Standishgate in the town centre, and the two of us who run it, Jack Lindley and Jakub Wawrzyniak, are from Wigan. If you would rather sit down and talk your website through face to face, you can. If a call suits you better, that works too.",
        "We build websites for trades and local businesses that need the phone to ring: plumbers, electricians, builders, salons, cafés, shops and anyone else whose customers search on their phone before they pick who to call.",
      ],
      sections: [
        {
          title: "How people in Wigan find a local business",
          paras: [
            "Most local searches happen on a phone, and most of them include the town or end in \"near me\". Someone in Standish looking for a boiler engineer, or someone in Leigh looking for a hairdresser, will look at the map results, then at two or three websites, and call whoever looks most trustworthy and easiest to contact.",
            "So a Wigan business website has three jobs. It has to load quickly on a phone. It has to make clear, within seconds, what you do and which parts of the borough you cover. And it has to make calling, messaging or booking the easiest thing on the page. Everything we design starts from those three.",
          ],
        },
        {
          title: "Covering the whole borough, not just the town",
          paras: [
            "The borough of Wigan is a collection of towns as much as one place. A firm based in Hindley might work across Ashton, Golborne and Leigh, while a shop in the town centre mostly serves people within walking distance. Your website should say plainly where you work, using the names your customers actually use.",
            "We set out your service areas clearly on the site and in the page structure Google reads, so a search for your service in Leigh or Standish can find the right page. We don't pad the site with near-identical town pages, because Google treats those as low value.",
          ],
        },
        {
          title: "Your website and your Google Business Profile work together",
          paras: [
            "For local searches, your Google Business Profile and your website feed each other. The profile gets you onto the map; the website is where people go to check you out before they ring. Your name, address and phone number should match exactly on both.",
            "When we build your site we make sure those details are consistent, link the two together and set up the information Google uses to connect them. If you don't have a profile yet, we can talk you through setting one up.",
          ],
        },
        {
          title: "What a website from Integrate includes",
          paras: [
            `${OFFER}`,
            "Enquiries from the site go straight to your phone. Before you decide, have a look through [our portfolio](/web-design#work): the sites we design for [plumbers](/web-design/plumbers), [electricians](/web-design/electricians), [builders](/web-design/builders), [restaurants](/web-design/kitchens) and more, most with a live demo you can click through.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Where is Integrate based in Wigan?",
        a: "Our office is at 98 Standishgate, Wigan WN1 1XA, in the town centre. You are welcome to meet us there, or we can do everything by phone and video call if that is easier.",
      },
      {
        q: "Do you only build websites for trades?",
        a: "No. Trades are a big part of what we do, but we build websites for all sorts of Wigan businesses, from salons and cafés to shops and professional services. The approach is the same: make it fast, clear and easy to get in touch.",
      },
      ...sharedFaqs("Wigan"),
    ],
    related: ["chorley", "greater-manchester", "lancashire", "manchester", "liverpool"],
    showcase: ["plumbers", "electricians", "builders", "kitchens", "bathroom-fitters", "accountants"],
  },

  /* ---- Chorley --------------------------------------------------- */
  {
    slug: "chorley",
    name: "Chorley",
    kind: "town",
    schemaType: "City",
    seoTitle: "Web Design Chorley | Integrate Web Design",
    metaDescription:
      "Web design in Chorley for trades and local businesses. Fast, mobile-first websites with SEO included, from a studio just down the road in Wigan.",
    h1: "Web design in Chorley",
    lede: "Integrate Web Design builds websites for Chorley trades and local businesses, from our studio a short drive away in Wigan.",
    points: ["Just down the road in Wigan", "Meet in person or on a call", "Website, SEO and socials in one plan"],
    covers: ["Chorley town centre", "Buckshaw Village", "Euxton", "Adlington", "Coppull", "Clayton-le-Woods", "Whittle-le-Woods", "Eccleston", "Croston", "Brinscall", "Leyland"],
    guide: {
      heading: "Web design for Chorley businesses",
      intro: [
        "Integrate started out in Chorley before we moved into our office on Standishgate in Wigan, so Chorley is familiar ground. We are close enough to come and meet you, and everything else can be done by phone, video call and email.",
        "We build websites for Chorley trades and local businesses that want more people to get in touch: builders, joiners, roofers, landscapers, salons, cafés, shops and service businesses of every kind.",
      ],
      sections: [
        {
          title: "A market town with a growing edge",
          paras: [
            "Chorley mixes an old market town centre with large newer developments like Buckshaw Village, plus a ring of villages from Eccleston and Croston to Brinscall and Adlington. That matters for your website, because the people you sell to are spread across very different places.",
            "A family who has just moved into a new build in Buckshaw is searching for everything at once: a landscaper, a carpet fitter, a window cleaner, a nursery. Someone in an older terrace in town is more likely to be after repairs and renovation. A good website speaks to the customers you actually want and names the places you cover.",
          ],
        },
        {
          title: "What Chorley customers look for before they call",
          paras: [
            "Whatever you sell, people check the same few things on their phone before they get in touch: what you do, whether you cover their area, whether you look established and trustworthy, and how quickly they can reach you.",
            "We design every page around those questions. Real photos of your work, your reviews, the areas you cover and a clear way to call or message all sit where a busy person will see them. The site loads quickly on a phone, because a slow site loses people before they have read a word.",
          ],
        },
        {
          title: "Chorley and the wider area",
          paras: [
            "Plenty of Chorley businesses also work across Leyland, Preston and the edge of Bolton and Wigan. We set your service areas out honestly on one strong site instead of a pile of copied town pages, which is what Google rewards.",
            "If you work right across the county, our [Lancashire web design](/web-design/lancashire) page explains how we handle wider service areas.",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "Browse [our portfolio](/web-design#work) to see the kind of sites we build for each trade, or [book a call](/contact) and tell us about your business.",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Can you meet us in Chorley?",
        a: "Yes. We are based in Wigan, a short drive away, so we can meet you in Chorley or you can come to our office on Standishgate. Most of the work can also be done by phone and video call.",
      },
      {
        q: "Do you build websites for businesses on Buckshaw Village and the new estates?",
        a: "Yes. If your customers are on the newer developments, we make sure the site names those areas and speaks to what people moving into a new home are looking for.",
      },
      ...sharedFaqs("Chorley"),
    ],
    related: ["wigan", "lancashire", "greater-manchester", "manchester", "merseyside"],
    showcase: ["builders", "joiners", "roofers", "bathroom-fitters", "painters-decorators", "kitchens"],
  },

  /* ---- Lancashire ------------------------------------------------ */
  {
    slug: "lancashire",
    name: "Lancashire",
    kind: "county",
    schemaType: "AdministrativeArea",
    seoTitle: "Web Design Lancashire | Integrate Web Design",
    metaDescription:
      "Web design across Lancashire for trades and local businesses, from Preston and Chorley to Blackburn, Burnley and the coast. Fast websites with SEO included.",
    h1: "Web design in Lancashire",
    lede: "Integrate Web Design builds websites for trades and local businesses across Lancashire, from our studio on the county's southern edge in Wigan.",
    points: ["Based in Wigan, near the county line", "Work done in person or remotely", "Website, SEO and socials in one plan"],
    covers: ["Preston", "Chorley", "Leyland", "Blackburn", "Darwen", "Burnley", "Accrington", "Lancaster", "Morecambe", "Blackpool", "Fleetwood", "Ormskirk", "Skelmersdale", "Clitheroe"],
    guide: {
      heading: "Web design for businesses across Lancashire",
      intro: [
        "Lancashire is a big county with very different places in it: Preston and the towns along the M6 and M61, the old mill towns of East Lancashire, the Fylde coast, Lancaster and Morecambe in the north and the rural Ribble Valley in between. A website for a Lancashire business has to work for the part of the county your customers are actually in.",
        "Integrate is based in Wigan, just over the border from Chorley and West Lancashire. We build websites for trades and local businesses across the county, meeting in person where it makes sense and working by phone and video call everywhere else.",
      ],
      sections: [
        {
          title: "If you cover a wide area, say so clearly",
          paras: [
            "A lot of Lancashire businesses work well beyond their own town. A roofer in Leyland might take jobs from Preston to Ormskirk; a kitchen fitter in Blackburn might cover the whole of East Lancashire. Customers want to know straight away whether you will come to them.",
            "We set out your service area plainly: the towns you cover, how you work and how to get in touch. That information sits on your site in a way people can read at a glance and Google can understand.",
          ],
        },
        {
          title: "Area pages that help, not ones that hurt",
          paras: [
            "A common trick is to copy the same page dozens of times and swap the town name. Google calls these doorway pages and tends to ignore or demote them, so they can drag the whole site down.",
            "If you genuinely do a lot of work in a few key towns, a page for each can help, but only when each one says something real: the jobs you do there, photos from local projects, the areas within the town you cover. We will tell you honestly whether you need them at all.",
          ],
        },
        {
          title: "Built for phones and patchy signal",
          paras: [
            "Plenty of your customers will be searching from a phone, and not always on a strong connection. We build every site to load quickly and keep the important things (who you are, where you work, how to call) at the top, so nobody gives up waiting.",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "Based near the southern edge of the county? Our [Chorley](/web-design/chorley) and [Wigan](/web-design/wigan) pages are closer to home. To see what we build for each trade, browse [our portfolio](/web-design#work).",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Do you work with businesses all over Lancashire?",
        a: "Yes. We are based in Wigan and work with businesses across the county. We can meet in person where it makes sense, and the rest is done by phone, video call and email.",
      },
      {
        q: "Should I have a separate page for every town I cover?",
        a: "Usually not. Copied town pages tend to be ignored by Google. A clear list of the areas you cover works better, with a dedicated page only for the few towns where you genuinely do a lot of work and have something specific to say.",
      },
      ...sharedFaqs("Lancashire"),
    ],
    related: ["chorley", "wigan", "greater-manchester", "merseyside", "manchester"],
    showcase: ["roofers", "heating-engineers", "joiners", "builders", "electricians", "plumbers"],
  },

  /* ---- Greater Manchester ---------------------------------------- */
  {
    slug: "greater-manchester",
    name: "Greater Manchester",
    kind: "region",
    schemaType: "AdministrativeArea",
    seoTitle: "Web Design Greater Manchester | Integrate Web Design",
    metaDescription:
      "Web design across Greater Manchester's ten boroughs, from Wigan and Bolton to Stockport and Oldham. Fast, mobile-first websites with SEO included.",
    h1: "Web design in Greater Manchester",
    lede: "Integrate Web Design builds websites for trades and local businesses across Greater Manchester's ten boroughs, from our office in Wigan.",
    points: ["Based in Wigan, one of the ten boroughs", "Meet in person or on a call", "Website, SEO and socials in one plan"],
    covers: ["Wigan", "Bolton", "Bury", "Rochdale", "Oldham", "Tameside", "Stockport", "Trafford", "Salford", "Manchester"],
    guide: {
      heading: "Web design across Greater Manchester",
      intro: [
        "Greater Manchester is ten boroughs: Wigan, Bolton, Bury, Rochdale, Oldham, Tameside, Stockport, Trafford, Salford and Manchester itself. Each has its own towns and its own customers, and most local businesses serve a handful of them rather than the whole lot.",
        "Integrate is based in Wigan, one of those ten boroughs. We build websites for trades and local businesses right across the region, and we can meet you in person or do everything by phone and video call.",
      ],
      sections: [
        {
          title: "Standing out in a crowded region",
          paras: [
            "With millions of people living across the boroughs, almost every trade and service has plenty of competition. Customers compare a few websites in quick succession on their phone, and the one that looks most trustworthy and easiest to contact usually gets the call.",
            "That is what we design for: real photos of your work, your reviews and accreditations where you have them, a plain list of the areas you cover, and a call or message button that is always within reach.",
          ],
        },
        {
          title: "Say which boroughs you cover",
          paras: [
            "\"Greater Manchester\" is too broad for most customers. Someone in Stockport wants to know you come to Stockport. We help you set out the boroughs and towns you actually serve, in the words local people use, on one strong site.",
            "We avoid copying a page for every borough with the name swapped, because Google treats those as thin and they rarely help. Where you really do a lot of work in one place, we can build a proper page for it with real detail.",
          ],
        },
        {
          title: "Manchester city centre is its own market",
          paras: [
            "If your customers are city centre businesses, offices and residents, the city has its own pace and competition. Our [Manchester web design](/web-design/manchester) page covers that. If you are closer to home for us, see [web design in Wigan](/web-design/wigan).",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "Every trade buys differently, so every site is designed differently. See how in [our portfolio](/web-design#work), from [roofers](/web-design/roofers) and [heating engineers](/web-design/heating-engineers) to [accountants](/web-design/accountants).",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Do you cover all ten Greater Manchester boroughs?",
        a: "Yes. We are based in Wigan and work with businesses in every borough, from Bolton and Bury to Stockport, Tameside and Trafford. We can meet in person, and most of the work can be done remotely.",
      },
      {
        q: "Is this different from your Manchester page?",
        a: "Yes. This page is for businesses serving the wider region and its towns. The Manchester page is for businesses in and around the city itself, where the customers and the competition are different.",
      },
      ...sharedFaqs("Greater Manchester"),
    ],
    related: ["manchester", "wigan", "lancashire", "chorley", "merseyside"],
    showcase: ["electricians", "plumbers", "roofers", "heating-engineers", "accountants", "law-firms"],
  },

  /* ---- Manchester ------------------------------------------------ */
  {
    slug: "manchester",
    name: "Manchester",
    kind: "city",
    schemaType: "City",
    seoTitle: "Web Design Manchester | Integrate Web Design",
    metaDescription:
      "Web design in Manchester for small businesses, trades and independents. Fast, mobile-first websites with SEO and social content in one monthly plan.",
    h1: "Web design in Manchester",
    lede: "Integrate Web Design builds websites for Manchester's small businesses, trades and independents, without the big-agency price tag or wait.",
    points: ["Small studio, based in Wigan", "One monthly plan, no big upfront bill", "Website, SEO and socials together"],
    covers: ["City centre", "Northern Quarter", "Ancoats", "Spinningfields", "Deansgate", "Chorlton", "Didsbury", "Withington", "Levenshulme", "Prestwich", "Salford Quays"],
    guide: {
      heading: "Web design for Manchester small businesses",
      intro: [
        "Manchester has no shortage of web design agencies. Many of them are set up for large companies, with large budgets and long timelines to match. If you run a trade, a salon, a café, a shop or a small professional firm, you need something different: a site that looks the part, works properly on a phone and gets people in touch, without a five-figure bill.",
        "That is what Integrate does. We are a small studio based in Wigan, close enough to meet you in Manchester, and we build every site on one straightforward monthly plan.",
      ],
      sections: [
        {
          title: "Independents compete on trust, not budget",
          paras: [
            "From the Northern Quarter to Chorlton and Didsbury, a lot of Manchester's businesses are independents competing with bigger names. You can't outspend them, but you can look more personal and more trustworthy: real photos, real people, your own voice and a clear way to book or get in touch.",
            "We design sites that lean into that. No stock-photo templates, no wall of jargon. Just your business, presented properly.",
          ],
        },
        {
          title: "City searches are competitive, so the basics matter",
          paras: [
            "Searches like \"plumber Manchester\" or \"hairdresser Didsbury\" are crowded. Nobody can promise you the top spot, but plenty of local sites lose out on simple things: slow pages, missing page titles, no clear address or service area, and nothing that tells Google what each page is about.",
            "We get those foundations right on every site, then keep working on SEO every month with a report so you can see what is moving. If you also cover the wider region, our [Greater Manchester](/web-design/greater-manchester) page explains how we handle that.",
          ],
        },
        {
          title: "Booking, ordering and enquiries built in",
          paras: [
            "If customers book appointments, order or request quotes, the site should let them do it in a couple of taps. We connect booking systems, put menus and prices where people look first, and send enquiry forms straight to your phone.",
            "You can see it working on a [restaurant site we built](/web-design/kitchens) that takes orders direct, and on the [dental](/web-design/dental-practices) and [law firm](/web-design/law-firms) builds in our portfolio.",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "See examples in [our portfolio](/web-design#work), or [book a call](/contact).",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Are you a Manchester web design agency?",
        a: "We are a small studio based in Wigan, part of Greater Manchester, and we work with businesses in Manchester and across the region. We can meet you in the city or do everything by phone and video call.",
      },
      {
        q: "Why choose a small studio over a big Manchester agency?",
        a: "You deal directly with the people building your site, the price is one monthly plan instead of a large upfront fee, and the site keeps being looked after after launch. Big agencies suit big projects; we suit small businesses that want a site that works.",
      },
      ...sharedFaqs("Manchester"),
    ],
    related: ["greater-manchester", "wigan", "liverpool", "lancashire", "chorley"],
    showcase: ["kitchens", "ecommerce", "dental-practices", "law-firms", "recruiters", "accountants"],
  },

  /* ---- Liverpool ------------------------------------------------- */
  {
    slug: "liverpool",
    name: "Liverpool",
    kind: "city",
    schemaType: "City",
    seoTitle: "Web Design Liverpool | Integrate Web Design",
    metaDescription:
      "Web design in Liverpool for small businesses, trades and independents. Fast, mobile-first websites with SEO and social content in one monthly plan.",
    h1: "Web design in Liverpool",
    lede: "Integrate Web Design builds websites for Liverpool's trades, independents and small businesses, built to be found and easy to book.",
    points: ["Small studio, based in Wigan", "One monthly plan, no big upfront bill", "Website, SEO and socials together"],
    covers: ["City centre", "Baltic Triangle", "Ropewalks", "Bold Street", "Lark Lane", "Allerton", "Woolton", "Wavertree", "West Derby", "Aigburth", "Crosby"],
    guide: {
      heading: "Web design for Liverpool businesses",
      intro: [
        "Liverpool is a city of independents: the bars and restaurants of the Baltic Triangle and Ropewalks, the shops on Bold Street and Lark Lane, and the trades and service businesses that keep the suburbs running. Most of them don't need a huge agency project. They need a website that looks right, loads fast and gets people through the door or on the phone.",
        "Integrate is a small studio in Wigan, between Liverpool and Manchester. We build websites for Liverpool businesses on one monthly plan and can meet you in the city or work by phone and video call.",
      ],
      sections: [
        {
          title: "Visitors and locals search differently",
          paras: [
            "Liverpool gets a lot of visitors as well as locals, and they search in different ways. A visitor wants opening times, a menu or a booking button and directions, quickly, on a phone. A local looking for a plumber or an electrician wants to know you cover their area and can come soon.",
            "We design around whichever of those your customers are. For hospitality and retail that means bookings, menus and maps up front. For trades it means your services, your areas and a call button that is never more than a thumb away.",
          ],
        },
        {
          title: "Let your personality show",
          paras: [
            "People in Liverpool tend to buy from businesses that feel real. A website built from a generic template undersells you. We use your own photos, your own words and a design that fits the way you actually come across, so the site feels like your business, not anyone's.",
          ],
        },
        {
          title: "The city and beyond",
          paras: [
            "If your work takes you across the Wirral, Sefton, Knowsley and St Helens, our [Merseyside web design](/web-design/merseyside) page explains how we set out wider service areas. If you also work towards Manchester, see [web design in Manchester](/web-design/manchester).",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "See examples in [our portfolio](/web-design#work), or [book a call](/contact).",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Do you work with businesses in Liverpool?",
        a: "Yes. We are based in Wigan, between Liverpool and Manchester, and work with businesses in the city and across Merseyside. We can meet you in Liverpool or work by phone and video call.",
      },
      {
        q: "Can you add bookings, menus or online ordering?",
        a: "Yes. We can connect booking systems, put menus and opening times where people look first, and set up enquiry forms that go straight to your phone. Larger systems are quoted separately.",
      },
      ...sharedFaqs("Liverpool"),
    ],
    related: ["merseyside", "manchester", "wigan", "lancashire", "greater-manchester"],
    showcase: ["kitchens", "ecommerce", "electricians", "plumbers", "dental-practices", "painters-decorators"],
  },

  /* ---- Merseyside ------------------------------------------------ */
  {
    slug: "merseyside",
    name: "Merseyside",
    kind: "region",
    schemaType: "AdministrativeArea",
    seoTitle: "Web Design Merseyside | Integrate Web Design",
    metaDescription:
      "Web design across Merseyside, from Liverpool and the Wirral to Southport, St Helens and Knowsley. Fast, mobile-first websites with SEO included.",
    h1: "Web design in Merseyside",
    lede: "Integrate Web Design builds websites for trades and local businesses across Merseyside's five boroughs, from our studio next door in Wigan.",
    points: ["Based in neighbouring Wigan", "Meet in person or on a call", "Website, SEO and socials in one plan"],
    covers: ["Liverpool", "Wirral", "Birkenhead", "Wallasey", "Sefton", "Southport", "Bootle", "Formby", "Knowsley", "Huyton", "Prescot", "St Helens", "Newton-le-Willows"],
    guide: {
      heading: "Web design across Merseyside",
      intro: [
        "Merseyside is five boroughs: Liverpool, Sefton, Knowsley, St Helens and the Wirral across the river. A business in Southport, one in Birkenhead and one in St Helens serve very different customers, and a good website reflects where you actually work.",
        "Integrate is based in Wigan, which borders St Helens. We build websites for trades and local businesses across Merseyside and can meet in person or do everything by phone and video call.",
      ],
      sections: [
        {
          title: "Both sides of the Mersey",
          paras: [
            "Plenty of firms work on one side of the river and not the other, or cover both but get asked every time. Your website should answer that before anyone has to ring: a clear list of the areas you cover, in the names locals use, near the top of the page.",
            "We set out your service areas properly on one strong site, rather than copying a near-identical page for each town. Google tends to ignore copied pages, so they rarely help.",
          ],
        },
        {
          title: "From the coast to the M62",
          paras: [
            "Sefton runs up the coast from Bootle and Crosby to Formby and Southport; Knowsley and St Helens sit along the M62 and M6; the Wirral has its own mix of towns and villages. Each brings different jobs and different customers.",
            "We build your site around the work you want more of in the places you want it, with real photos of local jobs where you have them and a quick way to call or message.",
          ],
        },
        {
          title: "Fast, clear and easy to contact",
          paras: [
            "Most people will find you on a phone, compare two or three sites and call the one that looks most trustworthy. We keep your site quick to load, put your reviews and accreditations where people look, and make getting in touch the easiest thing on every page.",
          ],
        },
        {
          title: "What you get",
          paras: [
            `${OFFER}`,
            "Mostly in the city itself? See [web design in Liverpool](/web-design/liverpool). Otherwise, browse the sites we build for each trade in [our portfolio](/web-design#work).",
          ],
        },
      ],
    },
    faqs: [
      {
        q: "Do you cover the Wirral and Southport as well as Liverpool?",
        a: "Yes. We work with businesses in all five Merseyside boroughs: Liverpool, Sefton (including Southport), Knowsley, St Helens and the Wirral. Most of the work is done by phone and video call, and we can meet in person.",
      },
      {
        q: "How should I show which parts of Merseyside I cover?",
        a: "A clear list of the towns and areas you work in, near the top of your site, usually works better than lots of separate town pages. We set that up as part of the build.",
      },
      ...sharedFaqs("Merseyside"),
    ],
    related: ["liverpool", "wigan", "lancashire", "manchester", "greater-manchester"],
    showcase: ["plumbers", "roofers", "builders", "heating-engineers", "kitchens", "electricians"],
  },
];

export function getLocation(slug: string): WebDesignLocation | undefined {
  return LOCATIONS.find((l) => l.slug === slug);
}

export function allLocationSlugs(): string[] {
  return LOCATIONS.map((l) => l.slug);
}
