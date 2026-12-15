/**
 * Integrate Web Design — the single source of truth for the portfolio hub.
 *
 * Everything the hub and the niche detail template render is driven from the
 * `NICHES` array below. Adding a new niche in Phase 2 is a *content* task:
 * append one typed object here (and, when ready, point `cover` at a real
 * screenshot) — no component code changes required.
 *
 * Until real screenshots exist, each niche ships a `mock`: a small, real
 * homepage rendered procedurally by <NicheMockup>. It's clearly labelled as a
 * representative mockup, but it lets an electrician's site and an accountant's
 * site look meaningfully different — proof of range, not a reskinned template.
 */

/* ---------------------------------------------------------------- */
/*  Taxonomy                                                         */
/* ---------------------------------------------------------------- */

export type CategoryId =
  | "trades"
  | "professional"
  | "health"
  | "hospitality"
  | "retail";

export type Category = { id: CategoryId; label: string };

/** Real niche categories. The hub filter prepends a synthetic "All". */
export const CATEGORIES: Category[] = [
  { id: "trades", label: "Trades" },
  { id: "professional", label: "Professional Services" },
  { id: "health", label: "Health & Wellness" },
  { id: "hospitality", label: "Hospitality" },
  { id: "retail", label: "Ecommerce" },
];

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

/* ---------------------------------------------------------------- */
/*  Mockup model                                                     */
/* ---------------------------------------------------------------- */

/** Which layout archetype the procedural mockup arranges itself into. */
export type Archetype = "spotlight" | "editorial" | "split";

/** Colour story for a single niche's mock homepage. Kept deliberately small
 *  so each niche reads as its own brand, not a hue-swapped template. */
export type MockPalette = {
  /** true when the mock homepage itself is a light design (dark gallery frame
   *  still surrounds it) — drives a couple of contrast choices in the frame. */
  light: boolean;
  bg: string;
  surface: string;
  line: string;
  ink: string;
  sub: string;
  accent: string;
  accentInk: string;
  /** soft radial bloom behind the mock hero */
  glow: string;
};

export type MockContent = {
  brand: string;
  domain: string;
  nav: string[];
  eyebrow: string;
  /** headline split into rendered lines for typographic control */
  headlineLines: string[];
  sub: string;
  cta: string;
  ctaSecondary: string;
  /** three proof points (spotlight/split use these as a strip) */
  proof: { v: string; k: string }[];
  /** three feature cards (editorial archetype uses these) */
  features: { title: string; note: string }[];
};

/* ---------------------------------------------------------------- */
/*  Detail model                                                     */
/* ---------------------------------------------------------------- */

export type DetailSection = { title: string; body: string };

export type Niche = {
  slug: string;
  /** Bare noun, e.g. "Electricians". */
  name: string;
  /** Singular form, e.g. "Electrician" — used in "your electrician business".
   *  Explicit (not auto-derived) so irregular plurals stay correct. */
  singular: string;
  /** Card/hero label, e.g. "For Electricians". */
  forLabel: string;
  category: CategoryId;
  /** One line, the angle taken for this niche. Used on cards + detail. */
  positioning: string;
  /** Flagship niches carry the richest detail write-up. */
  featured: boolean;
  /** Human name for the accent, e.g. "Signal Amber" — a nice detail-page note. */
  accentName: string;

  /** Procedural mock (until a real screenshot is supplied). */
  archetype: Archetype;
  palette: MockPalette;
  mock: MockContent;

  /**
   * Real cover screenshot. Left undefined in Phase 1 → the procedural mock is
   * shown. In Phase 2, set `{ src, width, height, blurDataURL }` and the card
   * + detail hero switch to an optimised next/image automatically.
   */
  cover?: { src: string; width: number; height: number; blurDataURL?: string };

  /**
   * Route of this niche's standalone live demo site (e.g.
   * "/web-design/demo/electricians"). When set, the portfolio card opens the
   * demo in a new tab and the detail page gains a "Visit the live demo" CTA.
   */
  demo?: string;

  /* Detail page copy */
  brief: string;
  audience: string;
  rationale: string;
  sections: DetailSection[];
  /** Illustrative outcome figures — clearly framed as design intent, not
   *  audited client results. */
  metrics: { value: string; label: string }[];

  /* Search overrides. Defaults: "Web design for <name>" title and the
     £299 offer description built in the page route. */
  /** Full <title>, used as-is. */
  seoTitle?: string;
  /** Page H1. Default "Web design for <name>". */
  h1?: string;
  /** Meta description, used as-is. */
  metaDescription?: string;
  /** "monthly-offer" (default) shows the published £299 offer. "on-call"
   *  publishes no price: it's talked through on the call (the ecommerce offer). */
  pricing?: "monthly-offer" | "on-call";
};

/* ---------------------------------------------------------------- */
/*  The niches                                                       */
/* ---------------------------------------------------------------- */

export const NICHES: Niche[] = [
  /* ---- FLAGSHIP: Electricians ---------------------------------- */
  {
    slug: "electricians",
    name: "Electricians",
    singular: "Electrician",
    forLabel: "For Electricians",
    category: "trades",
    positioning:
      "The site an electrician needs for the moment someone's fuse box has just died and they're phoning whoever answers first.",
    featured: true,
    accentName: "Signal Amber",
    demo: "/web-design/demo/electricians",
    cover: { src: "/portfolio/electricians-v2.jpg", width: 1440, height: 900 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#0e1116",
      surface: "#161b23",
      line: "#232a35",
      ink: "#f4f7fb",
      sub: "#93a0b1",
      accent: "#ffb020",
      accentInk: "#12151b",
      glow: "rgba(255,176,32,0.18)",
    },
    mock: {
      brand: "Voltedge",
      domain: "voltedge.co.uk",
      nav: ["Services", "Emergency", "Areas", "Reviews"],
      eyebrow: "NICEIC Approved · 24/7 Emergency",
      headlineLines: ["Power you can count on,", "wired right the first time."],
      sub: "Fully certified electricians across the county. Same-day callouts, upfront pricing, and work that passes inspection every time.",
      cta: "Get a fast quote",
      ctaSecondary: "Call now",
      proof: [
        { v: "18 min", k: "avg. callout" },
        { v: "4.9★", k: "320 reviews" },
        { v: "10yr", k: "workmanship warranty" },
      ],
      features: [
        { title: "Emergency", note: "24/7 fault-finding" },
        { title: "Rewires", note: "Whole-home, certified" },
        { title: "EV charging", note: "OZEV approved installs" },
      ],
    },
    brief:
      "When someone's power cuts out they don't shop around, they call the first electrician who looks legitimate and free. So the whole site is built to answer 'are you real, and can you come now?' quickly, and to make calling the easiest thing on the page.",
    audience:
      "Mostly homeowners and landlords, usually on a phone, usually already a bit stressed. Nobody in that state reads a paragraph. They're scanning for a number, a review score, and something that says you won't take them for a ride.",
    rationale:
      "We went dark and high-contrast with a single hi-vis amber, so it feels like the trade rather than a lifestyle brand. The NICEIC badge, the review score and a call button all stay above the fold, so the reassurance and the way to act on it never leave the screen.",
    sections: [
      {
        title: "The hero is a phone number",
        body: "The main action is a tap-to-call button, thumb-sized and impossible to miss. The quote form sits underneath for jobs that can wait, so it's there without getting in front of the urgent ones.",
      },
      {
        title: "Reassurance in one strip",
        body: "Average callout time, the Google score and the workmanship guarantee run in a single band under the hero. It's the fastest way to answer what someone's already wondering before they'll dial.",
      },
      {
        title: "Separate doors for the big jobs",
        body: "A rewire or an EV charger is worth far more than a tripped breaker, so those get their own tiles instead of being buried in a services list. The work that pays gets its own way in.",
      },
    ],
    metrics: [
      { value: "Tap to call", label: "The main action, always in reach" },
      { value: "Above the fold", label: "Badge, reviews and phone before any scroll" },
      { value: "AA contrast", label: "Legible on a cheap phone in bright sun" },
    ],
  },

  /* ---- FLAGSHIP: Recruiters ------------------------------------ */
  {
    slug: "recruiters",
    name: "Recruiters",
    singular: "Recruiter",
    forLabel: "For Recruiters",
    category: "professional",
    positioning:
      "The anti-spam recruitment site: it reads like a firm you'd actually hand a brief to, not another agency filling your inbox.",
    featured: true,
    accentName: "Ember Coral",
    demo: "/web-design/demo/recruiters",
    cover: { src: "/portfolio/recruiters-v2.jpg", width: 1440, height: 900 },
    archetype: "editorial",
    palette: {
      light: true,
      bg: "#f7f5f1",
      surface: "#ffffff",
      line: "#e7e2d8",
      ink: "#16181d",
      sub: "#5c5f68",
      accent: "#ff5a3c",
      accentInk: "#ffffff",
      glow: "rgba(255,90,60,0.12)",
    },
    mock: {
      brand: "Ascend Talent",
      domain: "ascendtalent.com",
      nav: ["Employers", "Candidates", "Sectors", "About"],
      eyebrow: "Executive & Technology Search",
      headlineLines: ["The shortlist you", "actually wanted,", "in days, not weeks."],
      sub: "Specialist recruiters for scaling technology teams. Pre-vetted candidates, transparent process, and a replacement guarantee on every placement.",
      cta: "Hire better, faster",
      ctaSecondary: "Browse roles",
      proof: [
        { v: "11 days", k: "avg. time to shortlist" },
        { v: "92%", k: "offer acceptance" },
        { v: "1,400+", k: "placements made" },
      ],
      features: [
        { title: "Employers", note: "Retained & contingent search" },
        { title: "Candidates", note: "Roles that actually fit" },
        { title: "Insight", note: "Live salary benchmarking" },
      ],
    },
    brief:
      "Recruiters have an image problem: too many inboxes hit with the same generic CV. The job here was a site that feels like the opposite of that, considered and a little premium, and one that lets employers and candidates each find their own path without one talking over the other.",
    audience:
      "Two groups that don't overlap much. Hiring managers who've been let down by agencies that fire over twenty CVs and hope one sticks. And senior candidates who aren't about to hand their details to just anyone. Both need to feel the firm is picky in a good way.",
    rationale:
      "Light background, big editorial type, one warm coral. It reads as a firm that puts people first and isn't trying too hard. Right at the top there's a clean Employers / Candidates split, so each side gets one click to their own content and neither has to sit through the other's pitch.",
    sections: [
      {
        title: "A door each",
        body: "Employers and candidates get their own entry point, weighted the same. Nobody scrolls past a pitch aimed at someone else to reach the part that's for them.",
      },
      {
        title: "Lead with the numbers",
        body: "Time to shortlist and offer-acceptance rate go near the top. When a company hires a recruiter what they're really buying is speed and a candidate who says yes, so the site opens with exactly that.",
      },
      {
        title: "Real faces, not stock",
        body: "The layout holds room for the actual consultants and named client quotes. The moment real photos exist they become the thing you notice, with no smiling-handshake stock standing in for people.",
      },
    ],
    metrics: [
      { value: "Two paths", label: "Each audience, one click from the top" },
      { value: "No stock", label: "Space held for the real team" },
      { value: "Easy on the eye", label: "Set at a comfortable reading width" },
    ],
  },

  /* ---- FLAGSHIP: Accountants ----------------------------------- */
  {
    slug: "accountants",
    name: "Accountants",
    singular: "Accountant",
    forLabel: "For Accountants",
    category: "professional",
    positioning:
      "Calm and precise, so a founder handing over their books feels like they've finally picked the grown-up option.",
    featured: true,
    accentName: "Ledger Green",
    demo: "/web-design/demo/accountants",
    cover: { src: "/portfolio/accountants-v2.jpg", width: 1440, height: 900 },
    archetype: "split",
    palette: {
      light: true,
      bg: "#f4f2ec",
      surface: "#ffffff",
      line: "#e2ded2",
      ink: "#15201c",
      sub: "#565f59",
      accent: "#1f5c46",
      accentInk: "#ffffff",
      glow: "rgba(31,92,70,0.12)",
    },
    mock: {
      brand: "Meridian & Co",
      domain: "meridian.cpa",
      nav: ["Services", "Industries", "Insights", "Contact"],
      eyebrow: "Chartered Accountants",
      headlineLines: ["Numbers handled.", "So you can build", "what's next."],
      sub: "Proactive accounting and tax for founders and established firms. Fixed fees, real-time dashboards, and an advisor who actually picks up the phone.",
      cta: "Book a consultation",
      ctaSecondary: "See our services",
      proof: [
        { v: "£3.2m", k: "tax saved for clients" },
        { v: "48 hr", k: "response guarantee" },
        { v: "300+", k: "businesses supported" },
      ],
      features: [
        { title: "Tax", note: "Planning, not just filing" },
        { title: "Advisory", note: "Board-ready reporting" },
        { title: "Cloud", note: "Live Xero dashboards" },
      ],
    },
    brief:
      "An accountant is asking you to trust them with the numbers that keep the lights on, so the site has to feel calm and sure of itself. We wanted 'established' without the dated beige, and the cloud-first, advisory side of the firm made obvious rather than left to a services list.",
    audience:
      "Founders and finance leads deciding who gets their books. They're weighing whether the firm is rigorous, whether it'll actually reply, and whether it's a step up from whoever did the accounts last year.",
    rationale:
      "The hero splits in two: a plain, confident line on one side, a live-looking figures panel on the other, so the cloud-first bit is shown rather than claimed. Deep ledger green on warm paper feels trustworthy and adult, and stays well clear of the tired corporate blue every other firm reaches for.",
    sections: [
      {
        title: "The headline sits next to the numbers",
        body: "Straight-talking copy on one side, a tidy figures panel on the other. 'Numbers handled' is a lot easier to believe when there's a dashboard right beside it proving the point.",
      },
      {
        title: "Fixed fees, said early",
        body: "The main reason people bounce off an accountant's site is wondering what it'll cost. So the fixed-fee message gets room near the top rather than hiding behind a 'contact us for pricing'.",
      },
      {
        title: "Pick your sector",
        body: "Founders, trades and professional-services firms each get their own way in, so a visitor lands on proof about businesses like theirs instead of a one-size pitch.",
      },
    ],
    metrics: [
      { value: "Fixed fee", label: "The cost question, answered up top" },
      { value: "Live figures", label: "A real dashboard, not a stock spreadsheet" },
      { value: "Uncluttered", label: "Calm palette, nothing shouting for attention" },
    ],
  },

  /* ---- Plumbers ------------------------------------------------ */
  {
    slug: "plumbers",
    name: "Plumbers",
    singular: "Plumber",
    forLabel: "For Plumbers",
    category: "trades",
    positioning:
      "Same-day reassurance for a homeowner watching water spread across the floor.",
    featured: false,
    accentName: "Mains Teal",
    demo: "/web-design/demo/plumbers",
    cover: { src: "/portfolio/plumbers-v2.jpg", width: 1440, height: 900 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#0c1420",
      surface: "#13202f",
      line: "#1f3346",
      ink: "#eef5fb",
      sub: "#8ba3ba",
      accent: "#23c1a6",
      accentInk: "#08110f",
      glow: "rgba(35,193,166,0.18)",
    },
    mock: {
      brand: "Northline",
      domain: "northlineplumbing.com",
      nav: ["Services", "Emergency", "Boilers", "Contact"],
      eyebrow: "Gas Safe Registered · Same Day",
      headlineLines: ["Leaks stopped.", "Homes protected.", "Same day."],
      sub: "Local plumbing and heating you can actually get hold of. No call-out fee, fixed quotes, and engineers who tidy up after themselves.",
      cta: "Book an engineer",
      ctaSecondary: "Emergency line",
      proof: [
        { v: "No fee", k: "for call-outs" },
        { v: "4.9★", k: "on Google" },
        { v: "Gas Safe", k: "registered" },
      ],
      features: [
        { title: "Emergency", note: "Burst & leak repair" },
        { title: "Boilers", note: "Service & install" },
        { title: "Bathrooms", note: "Full fit-outs" },
      ],
    },
    brief:
      "This one's built for the 'emergency plumber near me' search, made at the worst possible moment. At that point nobody cares how slick the site is. They want to know you'll come today, roughly what it'll cost, and that a real person will pick up.",
    audience:
      "Two kinds of visitor. Someone standing over a spreading leak right now, and someone calmly planning a new bathroom who's judging you on whether you'll turn up on time and clean up after yourself.",
    rationale:
      "Deep navy with a teal accent reads as water and a steady pair of hands. Both jobs, the burst pipe now and the bathroom next month, sit one tap away, so the site works whether someone's panicking or just browsing.",
    sections: [
      {
        title: "A hero for the worst moment",
        body: "A big emergency number and a 'no call-out fee' line handle the two things running through someone's head, can I get hold of anyone and is this about to cost me a fortune, before they've scrolled an inch.",
      },
      {
        title: "Repairs and installs kept apart",
        body: "Emergencies, boilers and bathrooms each get their own space, so the boiler swaps and bathroom fit-outs, the jobs worth real money, don't get lost under a pile of leak repairs.",
      },
    ],
    metrics: [
      { value: "One tap", label: "Emergency line, never off the screen" },
      { value: "No call-out fee", label: "The money worry, gone before the scroll" },
    ],
  },

  /* ---- Law Firms ----------------------------------------------- */
  {
    slug: "law-firms",
    name: "Law Firms",
    singular: "Law Firm",
    forLabel: "For Law Firms",
    category: "professional",
    positioning:
      "Serious enough for a bet-the-company decision, human enough that you'd actually want to phone them.",
    featured: false,
    accentName: "Oxblood",
    demo: "/web-design/demo/law-firms",
    cover: { src: "/portfolio/law-firms-v2.jpg", width: 1440, height: 900 },
    archetype: "editorial",
    palette: {
      light: true,
      bg: "#f6f4ef",
      surface: "#ffffff",
      line: "#e4ddd0",
      ink: "#1a1712",
      sub: "#5a544a",
      accent: "#7c2d2d",
      accentInk: "#ffffff",
      glow: "rgba(124,45,45,0.1)",
    },
    mock: {
      brand: "Halstead Law",
      domain: "halsteadlaw.com",
      nav: ["Expertise", "People", "Insights", "Contact"],
      eyebrow: "Commercial & Private Client",
      headlineLines: ["Decisive counsel", "for high-stakes", "moments."],
      sub: "A modern firm with old-fashioned judgement. Clear advice, senior attention on every matter, and fees agreed before we start.",
      cta: "Request a consultation",
      ctaSecondary: "Our expertise",
      proof: [
        { v: "40 yrs", k: "combined practice" },
        { v: "Tier 1", k: "ranked team" },
        { v: "Fixed", k: "fees agreed upfront" },
      ],
      features: [
        { title: "Corporate", note: "Deals & disputes" },
        { title: "Property", note: "Commercial & residential" },
        { title: "Private", note: "Wills, trusts, estates" },
      ],
    },
    brief:
      "Law firm sites tend to be either stuffy or cold, sometimes both. We wanted one that still feels weighty and serious about results but comes across as a firm you could phone without bracing yourself first.",
    audience:
      "People at a genuine fork in the road: a business deal, a dispute, an estate to sort out. They're quietly sizing the firm up on credibility and discretion, and on whether the lawyers will talk to them like adults.",
    rationale:
      "Serif type on warm paper with a restrained oxblood accent does the 'established and confident' work on its own. Naming the actual people and laying the practice areas out plainly keeps it from sliding into faceless corporate.",
    sections: [
      {
        title: "A measured opening",
        body: "A calm headline and plenty of breathing room set the tone before a line of copy does. The 'request a consultation' button is always there, but it never nags.",
      },
      {
        title: "Straight to the right practice",
        body: "Each practice area is a clear route in, so a property client and a corporate client both reach relevant work fast, without hunting through a drop-down maze.",
      },
    ],
    metrics: [
      { value: "Senior attention", label: "Signalled from the first line" },
      { value: "Fees agreed first", label: "Cost certainty, not a nasty surprise" },
    ],
  },

  /* ---- Dental Practices ---------------------------------------- */
  {
    slug: "dental-practices",
    name: "Dental Practices",
    singular: "Dental Practice",
    forLabel: "For Dental Practices",
    category: "health",
    positioning:
      "For the practice that's genuinely good with nervous patients: a site that lowers the blood pressure and makes booking painless.",
    featured: false,
    accentName: "Clinic Teal",
    demo: "/web-design/demo/dental-practices",
    cover: { src: "/portfolio/dental-practices-v2.jpg", width: 1440, height: 900 },
    archetype: "split",
    palette: {
      light: true,
      bg: "#f4faf9",
      surface: "#ffffff",
      line: "#dceeeb",
      ink: "#13201f",
      sub: "#4f6360",
      accent: "#12b3a6",
      accentInk: "#ffffff",
      glow: "rgba(18,179,166,0.14)",
    },
    mock: {
      brand: "Brightwell",
      domain: "brightwelldental.com",
      nav: ["Treatments", "New Patients", "Prices", "Book"],
      eyebrow: "Private & NHS · Anxious-Patient Friendly",
      headlineLines: ["A calmer kind", "of dental care."],
      sub: "Gentle, modern dentistry in a spa-like setting. Transparent prices, easy online booking, and a team that's genuinely good with nervous patients.",
      cta: "Book online",
      ctaSecondary: "See prices",
      proof: [
        { v: "Same week", k: "new-patient appts" },
        { v: "0% finance", k: "on treatment plans" },
        { v: "1,100+", k: "5-star reviews" },
      ],
      features: [
        { title: "General", note: "Check-ups & hygiene" },
        { title: "Cosmetic", note: "Whitening & aligners" },
        { title: "Implants", note: "Permanent solutions" },
      ],
    },
    brief:
      "Two things keep people out of the dentist's chair: nerves, and the faff of booking. The whole site is built to take the edge off both, calm to look at and only a few clicks from landing to an appointment.",
    audience:
      "Nervous patients who've been putting it off, and busy parents fitting checkups around everything else. They choose on how calm the place feels, whether the prices are upfront, and how little effort booking takes.",
    rationale:
      "Plenty of white space and a soft teal keep it clean and calm, so you trust it without that cold clinical shiver. Online booking and visible prices get pushed to the front, because that's exactly where a nervous patient gives up and closes the tab.",
    sections: [
      {
        title: "Reassurance before treatments",
        body: "A gentle headline and an 'anxious-patient friendly' badge speak to the real reason someone's hesitating, before the site starts listing crowns and implants at them.",
      },
      {
        title: "Booking without the phone call",
        body: "A 'book online' button that's always in reach, and prices you can see without filling in a form. That's the two biggest hesitations dealt with: the awkward call and the fear of a mystery bill.",
      },
    ],
    metrics: [
      { value: "Book online", label: "No awkward phone call required" },
      { value: "Prices shown", label: "Out in the open, not behind a form" },
    ],
  },

  /* ---- Kitchens ------------------------------------------------ */
  {
    slug: "kitchens",
    name: "Kitchens",
    singular: "Kitchen",
    forLabel: "For Kitchens",
    category: "hospitality",
    positioning:
      "Makes the food impossible to resist, then takes the order direct, so the kitchen keeps the margin a delivery app would have skimmed.",
    featured: false,
    accentName: "Ember",
    demo: "https://www.alaparrilla.co.uk/",
    cover: { src: "/portfolio/kitchens.jpg", width: 1440, height: 900 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#17110e",
      surface: "#211812",
      line: "#33261d",
      ink: "#f7ece0",
      sub: "#bfa793",
      accent: "#e0663b",
      accentInk: "#1a0f08",
      glow: "rgba(224,102,59,0.2)",
    },
    mock: {
      brand: "A La Parrilla",
      domain: "alaparrilla.co.uk",
      nav: ["Menu", "Order", "How it works", "Find us"],
      eyebrow: "Colombian Smokehouse · Birmingham",
      headlineLines: ["Real fire.", "Real smoke.", "Colombian soul."],
      sub: "Slow-smoked brisket, crispy pork belly and Colombian empanadas, cooked over real fire. Delivery and collection only. Order direct and skip the extra fees.",
      cta: "Order online",
      ctaSecondary: "See the menu",
      proof: [
        { v: "Order direct", k: "skip the app fees" },
        { v: "4.9★", k: "on Google" },
        { v: "Wed–Sun", k: "from 5pm" },
      ],
      features: [
        { title: "Menu", note: "Smokehouse favourites" },
        { title: "Order", note: "Delivery & collection" },
        { title: "Direct", note: "No middleman fees" },
      ],
    },
    brief:
      "People decide what to eat tonight on their phone, already hungry. For a delivery-and-collection kitchen the site has one job: make the food impossible to scroll past, then take the order directly, so the kitchen keeps the margin a delivery app would have skimmed off the top.",
    audience:
      "Hungry locals ordering for tonight, mostly mid-scroll on the sofa. They decide in under a minute, and given the choice they'd rather order straight from the kitchen than pay a delivery app's mark-up.",
    rationale:
      "A warm, low-lit palette and an ember accent make the food the whole page. Ordering is the single hero action. There's no table to book, just the shortest possible path from a photo of the brisket to a placed order.",
    sections: [
      {
        title: "Appetite-first hero",
        body: "A full-bleed hero built to hold real photography of the food coming off the grill, with 'order online' sitting on top as the one thing you can't miss.",
      },
      {
        title: "Order direct, skip the fees",
        body: "The menu and the order flow stay a thumb's reach away the whole way down, and the site nudges people to order direct rather than through an app, so more of every order stays with the kitchen.",
      },
    ],
    metrics: [
      { value: "Order direct", label: "No third-party commission skimmed" },
      { value: "Photo-first", label: "Built around real food, not clip art" },
    ],
    /* The page is about delivery and collection kitchens. "Web design for
       kitchens" was being shown for kitchen fitter searches it can't answer. */
    seoTitle: "Web design for takeaways and delivery kitchens | Integrate",
    h1: "Web design for takeaways and delivery kitchens",
    metaDescription:
      "Web design for takeaways and delivery kitchens across the UK. Food-first websites that take orders direct, plus SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Roofers ------------------------------------------------- */
  {
    slug: "roofers",
    name: "Roofers",
    singular: "Roofer",
    forLabel: "For Roofers",
    category: "trades",
    positioning:
      "Proof you're a proper firm, for a homeowner who's been warned about cowboy roofers all their life.",
    featured: false,
    accentName: "Slate Blue",
    demo: "/web-design/immersive/roofers",
    cover: { src: "/media/demos/roofers/poster.jpg", width: 1280, height: 800 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#0f1318",
      surface: "#171d25",
      line: "#252d38",
      ink: "#eef2f6",
      sub: "#93a1b2",
      accent: "#6fa8dc",
      accentInk: "#0b1117",
      glow: "rgba(111,168,220,0.18)",
    },
    mock: {
      brand: "Slatewell Roofing",
      domain: "slatewellroofing.co.uk",
      nav: ["Repairs", "New roofs", "Flat roofs", "Our work"],
      eyebrow: "Repairs · Replacements · Flat roofs",
      headlineLines: ["Roofs done properly,", "from eaves to ridge."],
      sub: "Leak repairs, full replacements and flat roofs, with photos of the problem before any work starts.",
      cta: "Get a free quote",
      ctaSecondary: "Report a leak",
      proof: [
        { v: "Photo", k: "survey first" },
        { v: "Insured", k: "and guaranteed" },
        { v: "Real", k: "job photos" },
      ],
      features: [
        { title: "Repairs", note: "Leaks and storm damage" },
        { title: "New roofs", note: "Slate and tile" },
        { title: "Flat roofs", note: "EPDM and GRP" },
      ],
    },
    brief:
      "Roofing is a trade people are nervous about hiring. Nobody can see the job, the bills are big, and everyone has heard a horror story. So the site's whole job is to make you look like the safe choice before the phone rings.",
    audience:
      "Homeowners with a leak after a storm who need someone this week, and homeowners pricing up a full re-roof who will compare three quotes and check every review first.",
    rationale:
      "Calm slate tones and real job photography in place of stock images. The urgent route (report a leak) and the planned route (get a quote for a new roof) are kept apart so neither one gets lost.",
    sections: [
      {
        title: "Two doors from the first screen",
        body: "A leak and a new roof are different conversations, so they get different buttons. The leak route asks for a photo and a postcode. The quote route asks about the roof.",
      },
      {
        title: "Proof before the price",
        body: "Insurance, guarantees, memberships you actually hold and before and after photos sit high on the page, because that's what a nervous homeowner is checking for.",
      },
    ],
    metrics: [
      { value: "Two routes", label: "Urgent leaks and planned roofs kept apart" },
      { value: "Photo first", label: "Real work shown, not stock" },
    ],
    seoTitle: "Web design for roofers | Roofing websites that win work | Integrate",
    metaDescription:
      "Web design for roofers across the UK. Roofing websites built to win repair and re-roof enquiries. Website, SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Joiners ------------------------------------------------- */
  {
    slug: "joiners",
    name: "Joiners",
    singular: "Joiner",
    forLabel: "For Joiners",
    category: "trades",
    positioning:
      "A portfolio that sells the craft, so the right customers ask for the bespoke work and not just the odd job.",
    featured: false,
    accentName: "Oak",
    demo: "/web-design/immersive/joiners",
    cover: { src: "/media/demos/joiners/poster.jpg", width: 1280, height: 800 },
    archetype: "editorial",
    palette: {
      light: false,
      bg: "#15110d",
      surface: "#1f1913",
      line: "#30271d",
      ink: "#f6efe5",
      sub: "#b8a68f",
      accent: "#d39b57",
      accentInk: "#160f08",
      glow: "rgba(211,155,87,0.18)",
    },
    mock: {
      brand: "Harrow & Pike Joinery",
      domain: "harrowandpike.co.uk",
      nav: ["Kitchens", "Staircases", "Fitted furniture", "Projects"],
      eyebrow: "Bespoke joinery · Made to measure",
      headlineLines: ["Made to measure.", "Built to last."],
      sub: "Staircases, fitted furniture, doors and kitchens, made for your house and fitted by the people who made them.",
      cta: "Start a project",
      ctaSecondary: "See our work",
      proof: [
        { v: "Bespoke", k: "made to measure" },
        { v: "Fitted", k: "by the makers" },
        { v: "Projects", k: "photographed" },
      ],
      features: [
        { title: "Staircases", note: "Oak and painted" },
        { title: "Fitted", note: "Wardrobes and alcoves" },
        { title: "Doors", note: "Internal and external" },
      ],
    },
    brief:
      "A joiner's best work sells itself, if people can see it. The site is built as a portfolio first, so a customer looking for a staircase or fitted wardrobes sees finished projects like theirs and asks for a quote on the work that pays.",
    audience:
      "Homeowners planning a specific piece of work (a staircase, built-ins, new doors) and builders or kitchen companies looking for a reliable joiner to subcontract to.",
    rationale:
      "Warm oak tones and big photography, with projects grouped by type so people find their job fast. The enquiry form asks for rough measurements and a photo, which saves a wasted visit.",
    sections: [
      {
        title: "Projects grouped by type",
        body: "Staircases, fitted furniture, doors and kitchens each get their own gallery, so someone after a staircase isn't scrolling past twenty wardrobes to find one.",
      },
      {
        title: "An enquiry that saves a visit",
        body: "The form asks what the job is, rough sizes and a photo of the space. You can price or qualify it before you get in the van.",
      },
    ],
    metrics: [
      { value: "Portfolio first", label: "The work does the selling" },
      { value: "Photo enquiries", label: "Fewer wasted site visits" },
    ],
    seoTitle: "Web design for joiners | Joinery websites that win work | Integrate",
    metaDescription:
      "Web design for joiners and carpenters across the UK. Portfolio-led joinery websites that win bespoke work. Website, SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Bathroom fitters ---------------------------------------- */
  {
    slug: "bathroom-fitters",
    name: "Bathroom fitters",
    singular: "Bathroom fitter",
    forLabel: "For Bathroom Fitters",
    category: "trades",
    positioning:
      "Sells the finished room, then walks the customer through exactly how they get there.",
    featured: false,
    accentName: "Tideline",
    demo: "/web-design/immersive/bathroom-fitters",
    cover: { src: "/media/demos/bathroom-fitters/poster.jpg", width: 1280, height: 800 },
    archetype: "split",
    palette: {
      light: false,
      bg: "#0d1517",
      surface: "#142023",
      line: "#213236",
      ink: "#eef6f6",
      sub: "#8fa9ac",
      accent: "#5cc6c0",
      accentInk: "#07110f",
      glow: "rgba(92,198,192,0.18)",
    },
    mock: {
      brand: "Tideline Bathrooms",
      domain: "tidelinebathrooms.co.uk",
      nav: ["Bathrooms", "Wet rooms", "How it works", "Gallery"],
      eyebrow: "Design · Supply · Fit",
      headlineLines: ["The bathroom you want,", "fitted start to finish."],
      sub: "Full bathroom and wet room fits, with one team handling the plumbing, tiling and electrics from strip out to handover.",
      cta: "Book a design visit",
      ctaSecondary: "See finished rooms",
      proof: [
        { v: "One team", k: "start to finish" },
        { v: "Fixed", k: "written quote" },
        { v: "Gallery", k: "of real rooms" },
      ],
      features: [
        { title: "Bathrooms", note: "Full refits" },
        { title: "Wet rooms", note: "Tanked and tiled" },
        { title: "Ensuites", note: "Small spaces done well" },
      ],
    },
    brief:
      "A new bathroom is a big, planned purchase. People browse for weeks, save photos and compare firms. The site has to look as good as the rooms you fit and make the process feel simple and safe.",
    audience:
      "Homeowners planning a refit, often a couple deciding together, comparing three or four fitters on the quality of the finished work and how organised the firm seems.",
    rationale:
      "Clean, watery tones with the finished rooms front and centre. A clear step by step process answers the 'how long will we be without a bathroom' worry before it's asked.",
    sections: [
      {
        title: "Finished rooms first",
        body: "A gallery of completed bathrooms, wet rooms and ensuites sits high on the page. People buy the result, so that's what they see first.",
      },
      {
        title: "The process, step by step",
        body: "Design visit, written quote, strip out, first fix, tiling, handover. Laying it out removes the biggest worry, which is the mess and the time without a bathroom.",
      },
    ],
    metrics: [
      { value: "Room first", label: "The finished bathroom does the selling" },
      { value: "Clear steps", label: "From design visit to handover" },
    ],
    seoTitle: "Web design for bathroom fitters | Websites that win work | Integrate",
    metaDescription:
      "Web design for bathroom fitters across the UK. Websites built to win bathroom and wet room refits. Website, SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Heating engineers --------------------------------------- */
  {
    slug: "heating-engineers",
    name: "Heating engineers",
    singular: "Heating engineer",
    forLabel: "For Heating Engineers",
    category: "trades",
    positioning:
      "Gets the winter breakdown call today and the new boiler quote next week, from the same site.",
    featured: false,
    accentName: "Ember",
    demo: "/web-design/immersive/heating-engineers",
    cover: { src: "/media/demos/heating-engineers/poster.jpg", width: 1280, height: 800 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#140f0d",
      surface: "#1e1613",
      line: "#30231d",
      ink: "#f8eee8",
      sub: "#bba497",
      accent: "#f07a3c",
      accentInk: "#170b05",
      glow: "rgba(240,122,60,0.18)",
    },
    mock: {
      brand: "Emberline Heating",
      domain: "emberlineheating.co.uk",
      nav: ["Breakdowns", "New boilers", "Servicing", "Landlords"],
      eyebrow: "Gas Safe registered · Boilers and heating",
      headlineLines: ["Heating fixed.", "Boilers fitted.", "Homes warm."],
      sub: "Boiler repairs, servicing and new installs, with a straight answer on whether to repair or replace.",
      cta: "Get a boiler quote",
      ctaSecondary: "Report a breakdown",
      proof: [
        { v: "Gas Safe", k: "registered" },
        { v: "Fixed", k: "price installs" },
        { v: "Landlord", k: "certificates" },
      ],
      features: [
        { title: "Breakdowns", note: "Repairs and faults" },
        { title: "New boilers", note: "Supply and fit" },
        { title: "Servicing", note: "Annual and landlord" },
      ],
    },
    brief:
      "Heating work comes in two shapes: the cold house with a broken boiler, and the planned replacement worth thousands. The site has to catch the urgent call without burying the install enquiries that keep the business profitable.",
    audience:
      "Homeowners with no heating or hot water who want someone fast, homeowners weighing up a new boiler, and landlords who need gas safety certificates done on time.",
    rationale:
      "Warm ember tones, a breakdown route that's always one tap away, and a separate boiler quote route that asks the questions you need to price an install.",
    sections: [
      {
        title: "Breakdowns and installs kept apart",
        body: "The urgent route asks for the fault and a postcode. The install route asks about the home and the current boiler. Each lands with the details you need.",
      },
      {
        title: "A page for landlords",
        body: "Gas safety certificates and servicing for landlords get their own page, because it's repeat work that comes back every year.",
      },
    ],
    metrics: [
      { value: "Two routes", label: "Breakdowns and boiler installs" },
      { value: "Repeat work", label: "Servicing and landlord certificates" },
    ],
    seoTitle: "Web design for heating engineers and gas engineers | Integrate",
    metaDescription:
      "Web design for heating and gas engineers across the UK. Websites that win boiler installs and breakdown calls, with SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Builders ------------------------------------------------ */
  {
    slug: "builders",
    name: "Builders",
    singular: "Builder",
    forLabel: "For Builders",
    category: "trades",
    positioning:
      "Wins the extension and renovation jobs by showing how a project actually runs, not just how it ends.",
    featured: false,
    accentName: "Blueprint",
    demo: "/web-design/immersive/builders",
    cover: { src: "/media/demos/builders/poster.jpg", width: 1280, height: 800 },
    archetype: "editorial",
    palette: {
      light: false,
      bg: "#0e1218",
      surface: "#161c25",
      line: "#242c38",
      ink: "#eef1f6",
      sub: "#929eb0",
      accent: "#e8b04b",
      accentInk: "#151007",
      glow: "rgba(232,176,75,0.18)",
    },
    mock: {
      brand: "Fenwick & Rowe",
      domain: "fenwickandrowe.co.uk",
      nav: ["Extensions", "Renovations", "Lofts", "Projects"],
      eyebrow: "Extensions · Renovations · New builds",
      headlineLines: ["Drawn properly.", "Built properly."],
      sub: "Extensions, renovations and loft conversions, run by one team from the first drawing to the final snag.",
      cta: "Talk about your project",
      ctaSecondary: "See projects",
      proof: [
        { v: "One team", k: "drawings to handover" },
        { v: "Written", k: "fixed quotes" },
        { v: "Projects", k: "documented" },
      ],
      features: [
        { title: "Extensions", note: "Single and double storey" },
        { title: "Renovations", note: "Whole house" },
        { title: "Lofts", note: "Conversions" },
      ],
    },
    brief:
      "Nobody books a builder from a homepage in one visit. They come back several times over weeks, so the site has to build trust slowly: real projects, a clear process and a first step that feels low risk.",
    audience:
      "Homeowners planning an extension, loft or renovation, usually at the start of a long decision, often with an architect's drawings or planning in progress.",
    rationale:
      "A blueprint palette and project case studies that show the build in stages. The first step is a conversation about the project, not a hard sell.",
    sections: [
      {
        title: "Projects shown in stages",
        body: "Each case study shows the plan, the build and the finished space, because people hiring a builder want to know how the months in between will go.",
      },
      {
        title: "A low risk first step",
        body: "The main action is a chat about the project. The form asks what stage they're at (ideas, drawings, planning approved) so you know how warm the lead is.",
      },
    ],
    metrics: [
      { value: "In stages", label: "Projects shown from plan to handover" },
      { value: "Lead stage", label: "Know how ready each enquiry is" },
    ],
    seoTitle: "Web design for builders | Building websites that win work | Integrate",
    metaDescription:
      "Web design for builders across the UK. Websites that win extension, renovation and loft enquiries. Website, SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Painters and decorators --------------------------------- */
  {
    slug: "painters-decorators",
    name: "Painters and decorators",
    singular: "Painter and decorator",
    forLabel: "For Painters & Decorators",
    category: "trades",
    positioning:
      "Shows the finish up close, so customers pick you on quality and not just on the cheapest quote.",
    featured: false,
    accentName: "Heritage Green",
    demo: "/web-design/immersive/painters-decorators",
    cover: { src: "/media/demos/painters-decorators/poster.jpg", width: 1280, height: 800 },
    archetype: "split",
    palette: {
      light: false,
      bg: "#101410",
      surface: "#181e18",
      line: "#263026",
      ink: "#f1f5ef",
      sub: "#9aa898",
      accent: "#8fc27a",
      accentInk: "#0c1209",
      glow: "rgba(143,194,122,0.18)",
    },
    mock: {
      brand: "Hue & Cry Decorators",
      domain: "hueandcry.co.uk",
      nav: ["Interiors", "Exteriors", "Commercial", "Our work"],
      eyebrow: "Interior · Exterior · Commercial",
      headlineLines: ["Clean lines.", "Proper prep.", "A finish that lasts."],
      sub: "Interior and exterior painting and decorating, with the prep done properly and the house left tidy every day.",
      cta: "Get a quote",
      ctaSecondary: "See finished rooms",
      proof: [
        { v: "Prep", k: "done properly" },
        { v: "Tidy", k: "every day" },
        { v: "Fixed", k: "written quote" },
      ],
      features: [
        { title: "Interiors", note: "Walls, ceilings, woodwork" },
        { title: "Exteriors", note: "Render and masonry" },
        { title: "Wallpaper", note: "Hanging and stripping" },
      ],
    },
    brief:
      "Every decorator says they're tidy and reliable. The site proves it with close up photos of the finish, a clear note on how you prep and protect the house, and a quote form that gets the room count up front.",
    audience:
      "Homeowners redecorating a room or the whole house, landlords turning a property around between tenants, and small businesses that need work done out of hours.",
    rationale:
      "A calm, heritage palette and lots of space for photography. Interior, exterior and commercial work each get their own route.",
    sections: [
      {
        title: "Close ups, not wide shots",
        body: "Cutting in, woodwork and finish shown up close. It's what separates a careful decorator from the cheapest quote.",
      },
      {
        title: "A quote form that sizes the job",
        body: "Rooms, ceilings, woodwork and whether it's inside or out. You can give a ballpark before you visit.",
      },
    ],
    metrics: [
      { value: "Close up", label: "The finish does the selling" },
      { value: "Sized up front", label: "Room count before the visit" },
    ],
    seoTitle: "Web design for painters and decorators | Integrate",
    metaDescription:
      "Web design for painters and decorators across the UK. Websites that show the finish and win better jobs. Website, SEO and 30 story creatives for £299 a month.",
  },

  /* ---- Ecommerce brands ---------------------------------------- */
  {
    slug: "ecommerce",
    name: "Ecommerce brands",
    singular: "Ecommerce brand",
    forLabel: "For Online Stores",
    category: "retail",
    positioning:
      "A custom storefront on Shopify that loads fast, ranks for what buyers search, and keeps fresh content going out every month.",
    featured: false,
    accentName: "Cloud White",
    demo: "https://www.cloudkicks.store/",
    cover: { src: "/portfolio/cloud-kicks.jpg", width: 1440, height: 900 },
    archetype: "spotlight",
    palette: {
      light: false,
      bg: "#0f0f12",
      surface: "#18181d",
      line: "#26262d",
      ink: "#f4f4f6",
      sub: "#9c9ca8",
      accent: "#c7c9ff",
      accentInk: "#0d0d14",
      glow: "rgba(199,201,255,0.16)",
    },
    mock: {
      brand: "Cloud Kicks",
      domain: "cloudkicks.store",
      nav: ["Shop", "New in", "Collections", "Help"],
      eyebrow: "Streetwear and footwear",
      headlineLines: ["Built to sell.", "Fast on every phone."],
      sub: "A custom built store with Shopify behind it for products, stock, checkout and orders.",
      cta: "Shop now",
      ctaSecondary: "New in",
      proof: [
        { v: "Next.js", k: "custom front end" },
        { v: "Shopify", k: "checkout and orders" },
        { v: "Live", k: "real store" },
      ],
      features: [
        { title: "Collections", note: "Built for search" },
        { title: "Products", note: "Managed in Shopify" },
        { title: "Checkout", note: "Shopify checkout" },
      ],
    },
    brief:
      "Cloud Kicks is a live streetwear and footwear store we built: a custom Next.js front end with Shopify running products, stock, checkout and orders. The front end is free to look exactly like the brand, and Shopify keeps the selling side simple to run.",
    audience:
      "UK online stores already selling, on Shopify or another platform, who've outgrown a template theme and want one team handling the site, the SEO and the content.",
    rationale:
      "Products first, fast pages on a phone, and collection pages built around what buyers type into Google. The store team keeps working in the Shopify admin they already know.",
    sections: [
      {
        title: "Custom front end, Shopify behind it",
        body: "The storefront is built for the brand instead of bent out of a theme. Products, stock, prices and orders stay in Shopify, so day to day running doesn't change.",
      },
      {
        title: "Collections built for search",
        body: "Collection and product pages get proper titles, copy and structure for the searches buyers actually make, not just a product grid.",
      },
    ],
    metrics: [
      { value: "Headless", label: "Custom front end, Shopify checkout" },
      { value: "Search led", label: "Collections built around buyer searches" },
    ],
    seoTitle: "Shopify web design for UK ecommerce brands | Integrate",
    h1: "Shopify web design for ecommerce brands",
    metaDescription:
      "Shopify web design for UK ecommerce brands: a custom Next.js store with Shopify behind it, SEO every month and 30 story creatives a month. See a live store.",
    pricing: "on-call",
  },
];

/* ---------------------------------------------------------------- */
/*  Lookups                                                          */
/* ---------------------------------------------------------------- */

export function getNiche(slug: string): Niche | undefined {
  return NICHES.find((n) => n.slug === slug);
}

export function allSlugs(): string[] {
  return NICHES.map((n) => n.slug);
}

/** Prev/next neighbours (wrapping) for the detail pager. */
export function adjacentNiches(slug: string): { prev: Niche; next: Niche } | null {
  const i = NICHES.findIndex((n) => n.slug === slug);
  if (i === -1) return null;
  const prev = NICHES[(i - 1 + NICHES.length) % NICHES.length];
  const next = NICHES[(i + 1) % NICHES.length];
  return { prev, next };
}
