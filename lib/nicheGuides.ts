/**
 * Long-form, search-facing copy for the /web-design/<niche> pages: the part a
 * buyer reads before they decide, and the part Google needs to rank the page
 * for "web design for <trade>" and its variants.
 *
 * Rules for this file (the same ones the SEO engine follows):
 * - No invented facts: no stats, results, client names or review counts.
 *   Trade schemes (Gas Safe, NICEIC and so on) are named because they exist,
 *   always framed as "if you're a member".
 * - No ranking or results promises.
 * - British English, no em or en dashes.
 * - Links are written [text](/path) and rendered by <NicheGuide>. Internal
 *   paths only.
 */

export type GuideSection = { title: string; paras: string[] };

export type NicheGuide = {
  /** H2 for the guide block. */
  heading: string;
  intro: string[];
  sections: GuideSection[];
  /** Extra FAQs, added after the shared ones (and into the FAQPage schema). */
  faqs?: { q: string; a: string }[];
};

/* Shared closing section for trade pages on the £299 offer. */
const tradeBuilderVsAgency = (one: string): GuideSection => ({
  title: `A website builder, or a ${one} web designer?`,
  paras: [
    `Wix, Squarespace and the like are fine for getting something online. The catch is that you build it yourself, the templates are made for every kind of business at once, and the SEO is left to you. Most tradespeople have neither the time nor the interest, so the site goes up once and never changes.`,
    `With Integrate you get a site designed around how a ${one}'s customers choose who to hire, built fast, set up for Google, hosted, and kept up to date. The current offer is £299 a month for the website, SEO and 30 story creatives for your socials. [See how it works](/web-design) or [book a call](/contact).`,
  ],
});

const afterTheEnquiry: GuideSection = {
  title: "What happens after someone gets in touch",
  paras: [
    "A website only gets you the enquiry. Whoever replies first usually wins the job, because the customer is almost always messaging other firms at the same time.",
    "That's why every Integrate site sends enquiries straight to your phone, and why we also build an [AI WhatsApp assistant](/services/ai-whatsapp-assistant) that replies in seconds, asks your qualifying questions and books the visit while you're on a job. If you want more enquiries on top of the website, that's [lead generation](/services/lead-generation).",
  ],
};

const servicePagesSection = (whose: string, services: string): GuideSection => ({
  title: "One page per service, not one page for everything",
  paras: [
    `People search for the job, not the trade. Someone types the specific work they need, often with their town on the end. If your site has one "services" page with a list of bullet points, Google has nothing specific to show them.`,
    `So ${whose} site gets a proper page for each main service: ${services}. Each one explains the work, shows photos of jobs like it and has its own way to enquire. More pages that genuinely answer a search means more chances to be found.`,
  ],
});

const areasSection: GuideSection = {
  title: "The areas you cover, done properly",
  paras: [
    "Listing twenty towns in the footer doesn't help anyone. A short page for each of your main areas, written about that area, does. Copying one page and swapping the town name does the opposite: Google treats near identical pages as thin and tends to ignore them.",
    "Your Google Business Profile matters as much as the site for local searches. We link the two, and keep your business name, address and phone number the same everywhere so Google is sure they're the same business.",
  ],
};

export const NICHE_GUIDES: Record<string, NicheGuide> = {
  /* ------------------------------------------------------------------ */
  plumbers: {
    heading: "Web design for plumbers: what actually brings in work",
    intro: [
      "Most plumbing websites are built to look nice. The ones that bring in work are built around two very different customers: the person with water coming through the ceiling who needs someone today, and the person planning a new boiler or bathroom who is comparing three quotes. A good plumber website serves both without making either of them dig.",
      "Integrate builds websites for plumbers and gas engineers across the UK. Here's what goes into one, and why.",
    ],
    sections: [
      {
        title: "Built for the phone, because that's where the search happens",
        paras: [
          "Nearly every emergency plumbing search happens on a phone, often with one hand while the other is holding a towel. So the call button is big, always on screen and one tap away, with WhatsApp next to it for people who would rather message.",
          "The page has to load quickly on a weak signal, and the enquiry form stays short: name, number, postcode and what's wrong. Anything longer and people give up and call the next plumber on the list.",
        ],
      },
      {
        title: "Show you're qualified before they ask",
        paras: [
          "Gas work in the UK has to be done by a Gas Safe registered engineer, and more customers now check. If you're registered, your Gas Safe number goes where people can see it, with a note on how to check it. The same goes for WaterSafe or any other scheme you actually belong to, your insurance and any guarantee you give.",
          "Then real proof: your Google reviews, and photos of your own jobs instead of stock images of someone else's bathroom. A customer deciding between three plumbers picks the one who looks most like a real, local, trustworthy business.",
        ],
      },
      servicePagesSection(
        "a plumber's",
        "emergency plumbing, boiler installation, boiler servicing and repairs, bathroom installation, and landlord gas safety certificates if you do them",
      ),
      areasSection,
      {
        title: "Set up so Google can read it",
        paras: [
          "Behind the design, every page gets a clear title and description, a sensible heading structure, structured data that tells Google what the business is and where it works, a sitemap, and compressed images so it stays fast.",
          "Nobody can honestly promise you a ranking, and anyone who does is guessing. What a well built site does is give Google every reason to show it, and give every visitor a clear reason to call.",
        ],
      },
      afterTheEnquiry,
      tradeBuilderVsAgency("plumber"),
    ],
    faqs: [
      {
        q: "Do you build websites for gas engineers and heating engineers too?",
        a: "Yes. A lot of plumbers are also heating engineers, and the site can lead with whichever side of the business you want more of. There's more on that on our heating engineer web design page.",
      },
      {
        q: "Can my Gas Safe number go on the website?",
        a: "Yes, and it should if you're registered. We put it where customers look, alongside any other schemes you belong to, your insurance and your guarantees.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  electricians: {
    heading: "Web design for electricians: what the site needs to do",
    intro: [
      "An electrician's website has to work for someone whose power has just gone off and for a landlord who needs an EICR before a new tenant moves in. Those are different people with different questions, and a good site answers both quickly.",
      "Integrate builds websites for electricians and electrical contractors across the UK. This is what goes into one.",
    ],
    sections: [
      {
        title: "Fast to call, easy to trust",
        paras: [
          "The call button stays on screen on every page, because most urgent electrical searches happen on a phone. WhatsApp and a short form sit next to it for the jobs that can wait.",
          "Trust comes next. If you're registered with NICEIC, NAPIT or another competent person scheme, that goes near the top, because it tells customers you can self certify notifiable work under Part P. Add your insurance, your guarantee and your real Google reviews, and you've answered most of what someone is wondering before they call.",
        ],
      },
      servicePagesSection(
        "an electrician's",
        "fault finding and emergency callouts, rewires, consumer unit upgrades, EICRs for landlords and homeowners, EV charger installation and commercial work if you do it",
      ),
      {
        title: "Domestic and commercial kept apart",
        paras: [
          "A homeowner with a tripped breaker and a facilities manager looking for a contractor want different things. If you do both, the site gives each one its own route, its own proof and its own way to get in touch, so neither has to read about the other.",
        ],
      },
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("electrician"),
    ],
    faqs: [
      {
        q: "Should my NICEIC or NAPIT logo go on my website?",
        a: "If you're a member, yes. It's one of the quickest ways to show a customer you're qualified. Only show schemes you actually belong to, and check each scheme's rules on using its logo.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  roofers: {
    heading: "Web design for roofers: winning trust before the quote",
    intro: [
      "Roofing has a reputation problem that isn't your fault. Customers can't see the job, the bills are big, and everyone knows someone who got stung. So a roofer's website has one job before anything else: make you look like the safe pair of hands.",
      "Integrate builds websites for roofers and roofing contractors across the UK. Here's how.",
    ],
    sections: [
      {
        title: "Proof first",
        paras: [
          "Real photos of your work, ideally before and after, and photos of the problem you found on the roof. Your insurance, your guarantees and any membership you hold, such as the NFRC or TrustMark, if you're part of one. Your Google reviews, shown on the site.",
          "A proper business address and landline, if you have them, help too. Customers are wary of a mobile number and nothing else.",
        ],
      },
      {
        title: "Urgent repairs and planned roofs, kept apart",
        paras: [
          "A homeowner with water coming through the ceiling after a storm wants someone this week. A homeowner pricing up a new roof is comparing quotes over a month. Each gets their own route from the first screen: the leak form asks for a photo and a postcode, the quote form asks about the roof.",
        ],
      },
      servicePagesSection(
        "a roofer's",
        "roof repairs, full roof replacements, flat roofs (EPDM, GRP or felt, whichever you fit), chimney work, and fascias, soffits and guttering",
      ),
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("roofer"),
    ],
    faqs: [
      {
        q: "Can customers send photos of their roof through the website?",
        a: "Yes. The repair form can take photos, so you can see the problem and often price or prioritise the job before you go out.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  joiners: {
    heading: "Web design for joiners: let the work sell the work",
    intro: [
      "A joiner's best marketing is the finished job. The problem is that most joinery websites hide it behind a short list of services and a handful of small photos. A good joinery site is a portfolio first, organised so customers find work like theirs straight away.",
      "Integrate builds websites for joiners and carpenters across the UK. You can see a live one on our homepage: FV Joinery. Here's the thinking behind them.",
    ],
    sections: [
      {
        title: "A portfolio, sorted by job",
        paras: [
          "Staircases, fitted wardrobes, doors, kitchens, timber frames: each gets its own gallery and its own page. Someone after a new staircase sees staircases, reads how you make and fit them, and asks for a quote. Each of those pages can also be found on Google for that job.",
          "Real photos matter more here than in almost any trade. Good, well lit pictures of your own work beat anything stock, every time.",
        ],
      },
      {
        title: "Enquiries that save you a site visit",
        paras: [
          "The enquiry form asks what the job is, rough sizes, timescale and a photo of the space. That lets you qualify the job, and often price it roughly, before you load the van.",
        ],
      },
      {
        title: "Homeowners and trade customers",
        paras: [
          "If you also subcontract to builders or kitchen companies, that gets its own page too. Trade customers want to know you're reliable, insured and can work to their drawings and timescales, which is a different pitch from the one a homeowner needs.",
        ],
      },
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("joiner"),
    ],
  },

  /* ------------------------------------------------------------------ */
  "bathroom-fitters": {
    heading: "Web design for bathroom fitters: sell the finished room",
    intro: [
      "Nobody buys a bathroom on impulse. People browse for weeks, save photos and compare firms, often as a couple. A bathroom fitter's website has to look as good as the rooms you fit, and make the process feel organised and safe.",
      "Integrate builds websites for bathroom fitters and bathroom companies across the UK. Here's what goes into one.",
    ],
    sections: [
      {
        title: "Finished rooms, front and centre",
        paras: [
          "Your gallery is the sales pitch: full bathrooms, wet rooms and ensuites, photographed well and grouped so people can find the style they're after. Before and after shots work especially well for refits.",
        ],
      },
      {
        title: "The process, laid out step by step",
        paras: [
          "The biggest worry with a new bathroom is the disruption: how long they'll be without one, who turns up when, and what happens if something goes wrong. Laying out your process (design visit, written quote, strip out, first fix, tiling, handover) answers that before it's asked.",
          "If you handle the plumbing, tiling and electrics with one team, say so clearly. Customers would rather deal with one firm than three.",
        ],
      },
      servicePagesSection(
        "a bathroom fitter's",
        "full bathroom refits, wet rooms, ensuites, accessible bathrooms if you fit them, and tiling",
      ),
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("bathroom fitter"),
    ],
  },

  /* ------------------------------------------------------------------ */
  "heating-engineers": {
    heading: "Web design for heating engineers and gas engineers",
    intro: [
      "Heating work comes in two shapes: the cold house with a broken boiler, and the planned boiler replacement. One is urgent and one is worth a lot more. A heating engineer's website has to catch both without burying either.",
      "Integrate builds websites for heating engineers, gas engineers and boiler installers across the UK.",
    ],
    sections: [
      {
        title: "Breakdowns and installs, two separate routes",
        paras: [
          "The breakdown route is fast: a call button and a short form for the fault and postcode. The install route asks about the home and the current boiler, so you get what you need to quote. Each lands in your phone with the right details.",
        ],
      },
      {
        title: "Your accreditations, where people look",
        paras: [
          "Gas Safe registration first, if you're registered, with a note on how customers can check it. Then any manufacturer accreditations you hold, which often come with longer warranties customers care about. If you install heat pumps, MCS certification matters, because customers need an MCS certified installer to claim the Boiler Upgrade Scheme grant.",
        ],
      },
      servicePagesSection(
        "a heating engineer's",
        "boiler installation, boiler repairs, boiler servicing, landlord gas safety certificates, power flushing, and heat pumps if you fit them",
      ),
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("heating engineer"),
    ],
  },

  /* ------------------------------------------------------------------ */
  builders: {
    heading: "Web design for builders: built for a long decision",
    intro: [
      "Nobody hires a builder for an extension after one visit to their website. They come back several times over weeks or months, show it to their partner, and compare it with two or three other firms. A builder's website has to build trust slowly and make the first step feel low risk.",
      "Integrate builds websites for builders and building contractors across the UK.",
    ],
    sections: [
      {
        title: "Projects shown from start to finish",
        paras: [
          "Finished photos are good. Projects shown in stages are better: the plans, the groundwork, the build going up and the finished space. People hiring a builder want to know how the months in between will go, and seeing it done well is the best reassurance there is.",
        ],
      },
      {
        title: "A first step that doesn't feel like a commitment",
        paras: [
          "The main call to action is a conversation about the project, not 'get a quote'. The form asks what stage they're at (ideas, drawings, planning applied for, planning approved), which tells you how ready each lead is and what to say first.",
          "Memberships such as the FMB or TrustMark, insurance and guarantees go where people can see them, if you have them.",
        ],
      },
      servicePagesSection(
        "a builder's",
        "extensions, loft conversions, renovations, garage conversions and new builds, depending on what you take on",
      ),
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("builder"),
    ],
  },

  /* ------------------------------------------------------------------ */
  "painters-decorators": {
    heading: "Web design for painters and decorators",
    intro: [
      "Every decorator says they're tidy, reliable and careful. A good website shows it: close up photos of the finish, a clear explanation of how you prep and protect the house, and a quote form that gets the size of the job up front.",
      "Integrate builds websites for painters and decorators across the UK.",
    ],
    sections: [
      {
        title: "The finish, up close",
        paras: [
          "Wide shots of a painted room all look the same. Close ups of cutting in, woodwork and finish are what separate a careful decorator from the cheapest quote, so that's what the gallery shows.",
          "If you're part of a scheme such as Dulux Select Decorators, or offer a guarantee, that sits near the top.",
        ],
      },
      {
        title: "A quote form that sizes the job",
        paras: [
          "How many rooms, ceilings or not, woodwork or not, inside or out, and when they'd like it done. You can give a ballpark before you visit, and filter out the jobs you don't want.",
        ],
      },
      servicePagesSection(
        "a decorator's",
        "interior painting, exterior painting, wallpaper hanging, spraying if you offer it, and commercial work",
      ),
      areasSection,
      afterTheEnquiry,
      tradeBuilderVsAgency("decorator"),
    ],
  },

  /* ------------------------------------------------------------------ */
  ecommerce: {
    heading: "Shopify web design for UK ecommerce brands",
    intro: [
      "Most Shopify stores run on a theme. Themes are a good way to start, but they're built for every shop at once: they get slow as apps pile up, they all look alike, and collection pages rarely do much for search.",
      "Integrate builds custom stores with a Next.js front end and Shopify behind it. You keep Shopify for products, stock, checkout and orders, and get a storefront built around your brand and your buyers. Cloud Kicks, a streetwear and footwear store, is one we built and run.",
    ],
    sections: [
      {
        title: "A custom front end, with Shopify doing the selling",
        paras: [
          "This setup is often called headless Shopify. The storefront your customers see is a fast, custom built site. Shopify still handles the parts it's best at: the product catalogue, stock, payments, checkout and order management.",
          "Your team keeps working in the Shopify admin they already know. Nothing changes about how you add products or fulfil orders.",
        ],
      },
      {
        title: "Built for search from the first page",
        paras: [
          "Collection pages are where most ecommerce search traffic lands, so each one gets a proper title, description, intro copy and structure built around how buyers actually search. Product pages get structured data so Google can show price and availability.",
          "Then SEO every month: Search Console checked and fixed, pages tuned and new content added, with a report on the 1st showing your visitors, searches and clicks.",
        ],
      },
      {
        title: "Moving from WooCommerce, Wix or Squarespace",
        paras: [
          "If you're not on Shopify yet, we move your products over. Every old product and category URL is redirected to its new home, so you keep the search visibility you've already built and customers with old links still land in the right place.",
        ],
      },
      {
        title: "Content that keeps going out",
        paras: [
          "On top of the store, you get 30 story creatives a month for Instagram and Facebook, made from your products and offers, sent to you to approve, then scheduled through the month.",
        ],
      },
      {
        title: "Is it right for your store?",
        paras: [
          "It suits UK stores that are already selling online and have outgrown a template, and would rather one team handled the site, the SEO and the content. If you're just starting out, a standard Shopify theme is usually the better first step.",
          "Pricing is a monthly fee, and we go through it on a call once we've seen your store. [Tell us about your store](/ecommerce#get-started).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is headless Shopify?",
        a: "It means the storefront your customers see is a custom built site, while Shopify still runs products, stock, checkout and orders behind it. You get full control over design and speed without giving up Shopify's checkout or admin.",
      },
      {
        q: "Will I lose my Google rankings if I move platform?",
        a: "Not if it's done properly. Every old URL is redirected to its new page so search engines and customers follow it across. Nobody can guarantee rankings, but a clean migration protects what you've built.",
      },
    ],
  },
};

export function getGuide(slug: string): NicheGuide | undefined {
  return NICHE_GUIDES[slug];
}
