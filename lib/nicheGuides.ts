/**
 * Long-form, search-facing copy for the /web-design/<niche> pages: the part a
 * buyer reads before they decide, and the part Google needs to rank the page
 * for "web design for <trade>" and its variants.
 *
 * Every niche has its own guide, its own "what's included" emphasis and its
 * own FAQs. Nothing here is shared between trades on purpose: near identical
 * blocks across fourteen pages made Google treat them as one page, so write
 * each trade's copy from that trade's customers, rules and mistakes.
 *
 * Rules for this file (the same ones the SEO engine follows):
 * - No invented facts: no stats, results, client names or review counts.
 *   Trade and regulatory schemes (Gas Safe, NICEIC, the SRA, the GDC and so
 *   on) are named because they exist, always framed as what a site should
 *   show if they apply, never as legal advice.
 * - No ranking or results promises. The only price is the published £299 a
 *   month offer.
 * - British English, no em or en dashes, no spaced hyphens.
 * - Links are written [text](/path) and rendered by <NicheGuide>. Internal
 *   paths only. FAQ answers are plain text.
 */

export type GuideSection = { title: string; paras: string[] };

export type NicheGuide = {
  /** H2 for the guide block. */
  heading: string;
  intro: string[];
  sections: GuideSection[];
  /**
   * Trade specific lines for the "what's included" list, shown before the
   * core lines (hosting, monthly edits) every £299 site gets.
   */
  included?: string[];
  /**
   * FAQs, rendered on the page and in the FAQPage schema. On the £299 offer
   * these are the page's whole FAQ list; on "on-call" niches (ecommerce) they
   * follow the shared ecommerce questions.
   */
  faqs?: { q: string; a: string }[];
};

export const NICHE_GUIDES: Record<string, NicheGuide> = {
  /* ------------------------------------------------------------------ */
  plumbers: {
    heading: "Web design for plumbers: what a plumber website needs to win work",
    intro: [
      "Most plumbing websites are built to look nice. The ones that bring in work are built around two very different customers: the person with water coming through the ceiling who needs someone today, and the person planning a new boiler or bathroom who is comparing three quotes. A good plumber website serves both without making either of them dig.",
      "Integrate builds websites for plumbers, gas engineers and plumbing and heating firms across the UK. This guide covers what people search for when they need a plumber, what your site has to show before they ring, the mistakes that cost plumbers calls, and how we put a plumber website together.",
    ],
    sections: [
      {
        title: "What people search for when they need a plumber",
        paras: [
          "Plumbing searches split cleanly. Urgent ones are short and local: emergency plumber, burst pipe, blocked toilet, no hot water, boiler not working, usually with a town name or \"near me\" on the end. Planned ones are longer and more careful: boiler replacement, new bathroom, moving a radiator, a landlord gas safety certificate, a power flush. The urgent customer calls the first plumber who looks open and local. The planned customer reads, compares and comes back.",
          "Landlords, letting agents and property managers are a third group worth having a page for. They need the same jobs done across lots of addresses, they care about paperwork and response times, and one good relationship can fill a lot of diary.",
        ],
      },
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
          "Gas work in the UK has to be done by a Gas Safe registered engineer, and more customers now check. If you're registered, your Gas Safe number goes where people can see it, with a line telling them they can check it on the Gas Safe Register. The same goes for WaterSafe, your G3 unvented hot water qualification if you hold it, your public liability insurance and any guarantee you give on your work.",
          "Then real proof: your Google reviews, and photos of your own jobs instead of stock images of someone else's bathroom. A customer deciding between three plumbers picks the one who looks most like a real, local, trustworthy business.",
        ],
      },
      {
        title: "Emergency callouts: say what happens and what it costs",
        paras: [
          "The two questions behind every emergency call are how soon can you get here and what will it cost me. A plumber website that answers both, honestly, wins calls from people who would otherwise ring round. Say which hours you actually cover, which areas you'll come out to at short notice, and whether there's a call-out charge or a minimum labour charge.",
          "Only say 24 hours if someone really answers at three in the morning. A customer who rings an \"open 24/7\" number and gets voicemail doesn't just go elsewhere, they leave a review about it.",
        ],
      },
      {
        title: "A page for each plumbing job",
        paras: [
          "Someone searching for a boiler installation doesn't want to land on a page that's mostly about blocked drains. So a plumber's site gets a proper page for each main service: emergency plumbing, leak detection and repairs, boiler installation, boiler servicing and repairs, bathroom installation, landlord gas safety certificates if you do them, and drainage if you take it on.",
          "Each page explains the job in plain words, says what's included, shows photos of jobs like it and has its own way to enquire. The boiler page asks about the current boiler and the house, so you can quote properly. The repair page asks what's wrong and where.",
        ],
      },
      {
        title: "Common mistakes on plumber websites",
        paras: [
          "The phone number only in the footer, or written as an image so a phone can't tap it. A homepage slider that takes five seconds to load on 4G. Stock photos of chrome taps that every other plumber in the country also uses. One \"services\" page that lists twenty jobs in bullet points and explains none of them.",
          "And the quiet ones: no Gas Safe number, no mention of the towns you cover, a contact form with ten required fields, and a reviews section that stopped updating two years ago. Each one gives a customer a reason to press back and try the next result.",
        ],
      },
      {
        title: "Set up so Google can read it",
        paras: [
          "Behind the design, every page gets a clear title and description, a sensible heading structure, structured data that tells Google you're a plumber and where you work, a sitemap, and compressed images so it stays fast. Your Google Business Profile is set up in the plumbing category, linked to the site, with the same business name, address and number used everywhere.",
          "Nobody can honestly promise you a ranking, and anyone who does is guessing. What a well built plumber website does is give Google every reason to show it, and give every visitor a clear reason to call.",
        ],
      },
      {
        title: "After the enquiry comes in",
        paras: [
          "For plumbers the first reply often decides the job, because someone with a leak is messaging three firms at once. Every Integrate site sends enquiries straight to your phone, and we also build an [AI WhatsApp assistant](/services/ai-whatsapp-assistant) that replies in seconds, asks for the postcode and a photo, and books the visit while you're under a sink. If you want more enquiries on top of the website, that's [lead generation](/services/lead-generation) and [Facebook ads for plumbers](/blog/facebook-ads-for-plumbers-that-bring-in-better-enquiries).",
        ],
      },
      {
        title: "A website builder, or a plumber web designer?",
        paras: [
          "Wix, Squarespace and the like are fine for getting something online. The catch is that you build it yourself, the templates are made for every kind of business at once, and the SEO is left to you. Most plumbers have neither the time nor the interest, so the site goes up once and never changes.",
          "With Integrate you get a plumber website designed around how people choose a plumber, built fast, set up for Google, hosted, and kept up to date. The current offer is £299 a month for the website, SEO and 30 story creatives for your socials. You can [see the live plumber demo](/web-design/demo/plumbers) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "A click to call button and WhatsApp on every page, sized for a thumb",
      "Separate routes for emergency callouts and planned work like boilers and bathrooms",
      "Your Gas Safe number, WaterSafe membership, insurance and guarantees shown where customers look",
      "A page for each plumbing service and each main town you cover",
      "Google Business Profile linked and your details kept consistent",
    ],
    faqs: [
      {
        q: "How much does a website for plumbers cost?",
        a: "Integrate's current offer is £299 a month. That covers your plumber website, hosting, SEO every month and 30 story creatives for your socials, plus small edits done for you. Bigger builds with booking systems, customer portals or integrations are quoted per project.",
      },
      {
        q: "What should a plumber website include?",
        a: "A call button that's always on screen, a short enquiry form, your Gas Safe number if you do gas work, real photos and reviews, a page for each main service such as emergency repairs, boiler installation and bathrooms, the towns you cover, and honest information on your hours and call-out charges.",
      },
      {
        q: "Should my plumbing website say I'm a 24 hour plumber?",
        a: "Only if you really answer the phone at any hour. If you cover evenings and weekends but not overnight, say exactly that. Being clear about your hours builds more trust than a 24/7 badge that leads to voicemail.",
      },
      {
        q: "Can my Gas Safe number go on the website?",
        a: "Yes, and it should if you're registered. We put it where customers look, with a note that they can check it on the Gas Safe Register, alongside any other schemes you belong to, your insurance and your guarantees.",
      },
      {
        q: "Do you build websites for gas engineers and heating engineers too?",
        a: "Yes. A lot of plumbers are also heating engineers, and the site can lead with whichever side of the business you want more of. If boilers and heating are most of your work, our heating engineer web design page goes into that in more detail.",
      },
      {
        q: "Will my plumber website show up on Google?",
        a: "Every site is built mobile first and fast, with proper page titles, a page per service and area, structured data and a sitemap so Google can read and index it. Nobody can honestly guarantee a ranking, but it gives you the right foundations, and SEO carries on every month.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  electricians: {
    heading: "Web design for electricians: what the site needs to do",
    intro: [
      "An electrician's website has to work for someone whose power has just gone off and for a landlord who needs an EICR before a new tenant moves in. Those are different people with different questions, and a good site answers both quickly.",
      "Integrate builds websites for electricians and electrical contractors across the UK. This is what goes into one, what customers look for before they call, and the mistakes worth avoiding.",
    ],
    sections: [
      {
        title: "Fast to call, easy to trust",
        paras: [
          "The call button stays on screen on every page, because most urgent electrical searches happen on a phone. WhatsApp and a short form sit next to it for the jobs that can wait.",
          "Trust comes next. If you're registered with NICEIC, NAPIT or another competent person scheme, that goes near the top, because it tells customers in England and Wales you can self certify notifiable work under Part P. Add your insurance, your guarantee and your real Google reviews, and you've answered most of what someone is wondering before they call.",
        ],
      },
      {
        title: "Landlords and EICRs deserve their own page",
        paras: [
          "Private landlords in England have to have the electrical installation in their rented homes inspected and tested at least every five years, and give a copy of the report to their tenants. That makes EICRs steady, repeat work, and landlords and letting agents search for it directly.",
          "A dedicated EICR page explains what the inspection involves, roughly how long it takes for a typical house or flat, what happens if remedial work is needed, and how to book for several properties at once. It speaks to an agent with a portfolio as well as a landlord with one flat.",
        ],
      },
      {
        title: "EV chargers, solar and batteries",
        paras: [
          "Newer work brings in customers who research hard before they call. An EV charger page should cover the charger brands you fit, what a home survey checks, and your OZEV authorised installer status if you hold it. If you fit solar panels or batteries and hold MCS certification, say so clearly, because it's what customers and their energy supplier will look for.",
        ],
      },
      {
        title: "Domestic and commercial kept apart",
        paras: [
          "A homeowner with a tripped breaker and a facilities manager looking for a contractor want different things. If you do both, the site gives each one its own route, its own proof and its own way to get in touch, so neither has to read about the other.",
          "Commercial pages talk about testing and inspection, emergency lighting and fire alarm work if you do it, out of hours working, and how you handle paperwork and certificates for a building with several units.",
        ],
      },
      {
        title: "Common mistakes on electrician websites",
        paras: [
          "Scheme logos for schemes the electrician isn't in, or has let lapse, which customers can and do check. Lightning bolt clip art instead of photos of real consumer units and tidy installs. A single page that lumps fault finding, rewires and EV chargers together, so none of them can be found on Google. No mention of the areas covered. And no way to send a photo of the fuse board, which would save a lot of wasted visits.",
        ],
      },
      {
        title: "Getting an electrician website from Integrate",
        paras: [
          "You get a site designed around how people choose an electrician, with a page per service, your schemes and reviews in the right places, enquiries straight to your phone, and SEO every month. It's £299 a month for the website, SEO and 30 story creatives for your socials. You can [try the live electrician demo](/web-design/demo/electricians), read [how an AI chatbot for electricians handles enquiries](/blog/ai-chatbot-for-electricians), or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Click to call and WhatsApp on every page for urgent faults",
      "Your NICEIC, NAPIT or other scheme membership shown where it counts",
      "Separate pages for EICRs, rewires, consumer units and EV chargers",
      "Domestic and commercial customers each given their own route",
      "An enquiry form that can take a photo of the fuse board",
    ],
    faqs: [
      {
        q: "How much does a website for electricians cost?",
        a: "Integrate's current offer is £299 a month for your electrician website, hosting, SEO every month and 30 story creatives for your socials, with small changes done for you. Larger builds, for example with online booking for EICRs across many properties, are quoted per project.",
      },
      {
        q: "Should my NICEIC or NAPIT logo go on my website?",
        a: "If you're a member, yes. It's one of the quickest ways to show a customer you're qualified. Only show schemes you actually belong to, keep them current, and check each scheme's rules on how its logo can be used.",
      },
      {
        q: "Should I have a separate page for EICRs?",
        a: "Yes, if landlord work is something you want more of. Landlords and letting agents search for EICRs specifically, and a page that explains the inspection, the report and how to book several properties gives them exactly what they're looking for.",
      },
      {
        q: "Can the site handle commercial enquiries as well as domestic?",
        a: "Yes. Domestic and commercial customers get their own routes, their own proof and their own enquiry forms, so a facilities manager and a homeowner each find what's relevant to them without wading through the other's.",
      },
      {
        q: "Do you build websites for electricians outside the North West?",
        a: "Yes. Integrate is based in Wigan and builds websites for electricians across the UK. Everything is done by phone, video call and email, so where you're based makes no difference.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  roofers: {
    heading: "Web design for roofers: winning trust before the quote",
    intro: [
      "Roofing has a reputation problem that isn't your fault. Customers can't see the job, the bills are big, and everyone knows someone who got stung. So a roofer's website has one job before anything else: make you look like the safe pair of hands.",
      "Integrate builds websites for roofers and roofing contractors across the UK. Here's what roofing customers look for, what the site has to prove, and where most roofing websites go wrong.",
    ],
    sections: [
      {
        title: "How people look for a roofer",
        paras: [
          "Roofing searches come in waves. After a storm it's slipped tiles, leaking roof, storm damage repair and emergency roofer, all with a town on the end. The rest of the year it's flat roof replacement, new roof cost, chimney repairs, fascias and guttering. Many customers have also had a cold call or a knock on the door from someone offering to fix their roof, and they're looking you up to check you're not that.",
        ],
      },
      {
        title: "Proof first",
        paras: [
          "Real photos of your work, ideally before and after, and photos of the problem you found on the roof. Drone or ladder shots of a finished roof, close ups of lead work, ridge tiles and flashing: the parts the customer can't see from the ground are the ones that prove the quality.",
          "Your insurance, your guarantees and any membership you hold, such as the NFRC, TrustMark or CompetentRoofer, if you're part of one. If a guarantee is insurance backed, say so and say what it covers. A proper business address and landline help too, because customers are wary of a mobile number and nothing else.",
        ],
      },
      {
        title: "Urgent repairs and planned roofs, kept apart",
        paras: [
          "A homeowner with water coming through the ceiling after a storm wants someone this week. A homeowner pricing up a new roof is comparing quotes over a month. Each gets their own route from the first screen: the leak form asks for a photo and a postcode, the quote form asks about the roof type, the size of the house and when they'd like the work done.",
        ],
      },
      {
        title: "Roofing pages people actually search for",
        paras: [
          "Pitched roof repairs, full re-roofs, flat roofs (EPDM, GRP or felt, whichever you fit), chimney repairs and repointing, lead work, and fascias, soffits and guttering each get a page. Every page explains how you do that job, what the customer can expect on the day, and shows photos of that kind of work, so the page answers the search instead of just mentioning it.",
        ],
      },
      {
        title: "Explain what's happening up there",
        paras: [
          "Customers can't climb up and look, so they rely on what you tell them. A roofer's site that explains the common problems in plain words, such as cracked or slipped tiles, failed flashing, perished felt, blocked valleys and leaking flat roof joints, shows you know the job and helps people describe theirs when they get in touch.",
          "If you send photo reports after an inspection, show an example on the site. A short report with photos of what you found and what you recommend is one of the most convincing things a roofer can show a cautious homeowner.",
        ],
      },
      {
        title: "Common mistakes on roofing websites",
        paras: [
          "Stock photos of a roof in another country. Big discount banners that look exactly like the doorstep sellers customers are trying to avoid. No guarantee information, or a guarantee with no detail on what it covers or how long it lasts. And no way to send a photo of the problem, which means a site visit for every small repair that might have been priced from a picture.",
        ],
      },
      {
        title: "Getting a roofing website from Integrate",
        paras: [
          "We build the site around trust and proof, set up your Google Business Profile alongside it, and keep SEO going every month. It's £299 a month for the website, SEO and 30 story creatives for your socials. Enquiries come straight to your phone, and an [AI receptionist for roofers](/blog/an-ai-receptionist-for-roofers-that-never-misses-an-enquiry) can answer them while you're up a ladder. [Book a call](/contact) to talk it through.",
        ],
      },
    ],
    included: [
      "Before and after galleries of your own roofs, sorted by job type",
      "Separate forms for urgent leaks and planned roof replacements",
      "Photo uploads so customers can show you the problem first",
      "Your guarantees, insurance and memberships explained, not just logos",
      "Storm and leak pages ready for the busy weeks",
    ],
    faqs: [
      {
        q: "How much does a roofing website cost?",
        a: "Integrate's current offer is £299 a month for your roofing website, hosting, SEO every month and 30 story creatives for your socials. Small edits such as new photos and updated guarantees are done for you. Bigger builds are quoted per project.",
      },
      {
        q: "Can customers send photos of their roof through the website?",
        a: "Yes. The repair form can take photos, so you can see the problem and often price or prioritise the job before you go out.",
      },
      {
        q: "What should I show on my roofing website to build trust?",
        a: "Real before and after photos of your roofs, your Google reviews, your insurance, the details of any guarantee you give, any memberships such as the NFRC or TrustMark that you hold, and a proper address and phone number. Customers wary of cowboy roofers look for exactly these.",
      },
      {
        q: "Should flat roofs have their own page?",
        a: "Yes, if you do them. People search for flat roof replacement and the material by name, such as EPDM or GRP, so a page that explains what you fit and why gives Google and the customer something specific to find.",
      },
      {
        q: "Should I show roofing prices on my website?",
        a: "Fixed prices rarely work for roofing, because access, scaffolding and what you find once you're up there change the job. Explaining what affects the price, offering a free inspection or quote, and asking for photos up front works better than a figure that might not hold.",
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
          "Real photos matter more here than in almost any trade. Good, well lit pictures of your own work beat anything stock, every time. Close ups of joints, finishes and the timber you use tell a customer more about your standards than any paragraph.",
        ],
      },
      {
        title: "Bespoke or fitted: say which",
        paras: [
          "Some joiners make everything in their own workshop, some fit doors and kitchens supplied by others, and many do both. Customers searching for bespoke joinery want to see the workshop, the timber and the drawings. Customers searching for a door fitter want a price range and a date. Being clear about which you are saves both of you a wasted visit.",
          "If you fit fire doors and hold third party certification such as FIRAS or the BM TRADA Q-Mark scheme, give it its own page. Landlords, schools and commercial buildings need certificated fire door work and look for it directly.",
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
      {
        title: "Period homes and sash windows",
        paras: [
          "If you repair or replace timber sash windows, period doors or original features, that work deserves its own page. Owners of older homes search for it specifically and care about how the work is done: draught proofing, matching mouldings, the timber used and whether parts can be kept rather than replaced.",
          "Listed buildings and conservation areas often need consent before windows or doors are changed, so a line saying you're used to working within those rules, if you are, reassures the right customers and saves the wrong ones a call.",
        ],
      },
      {
        title: "Common mistakes on joinery websites",
        paras: [
          "A gallery of forty unlabelled photos with no way to filter them. Pictures taken on a phone in a dark hallway. A services list that says \"all aspects of joinery\" and nothing else. No mention of where you work, so a customer twenty miles away doesn't know if you'd travel. Each of these makes good work look ordinary.",
        ],
      },
      {
        title: "Getting a joinery website from Integrate",
        paras: [
          "We design the site around your portfolio, write a page for each kind of work you want more of, and keep it updated as new jobs are finished. It's £299 a month for the website, SEO and 30 story creatives for your socials, which suits joinery well because finished work makes good content. Read [how a WhatsApp assistant for joiners handles enquiries](/blog/ai-whatsapp-assistant-for-joiners) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Galleries sorted by job: staircases, doors, wardrobes, kitchens and more",
      "A page for each kind of joinery you want more of",
      "Enquiry forms that ask for sizes, timescale and a photo of the space",
      "A separate page for trade and subcontract work if you do it",
      "New finished jobs added to the portfolio as part of your monthly edits",
    ],
    faqs: [
      {
        q: "How much does a website for joiners cost?",
        a: "Integrate's current offer is £299 a month for your joinery website, hosting, SEO every month and 30 story creatives for your socials. Adding new jobs to your portfolio counts towards the small monthly edits we do for you.",
      },
      {
        q: "How many photos should a joinery website have?",
        a: "Enough to show each kind of work you do, sorted so people can find it. A handful of strong, well lit photos per job type beats a long unsorted gallery. Close ups of joints and finishes help as much as wide shots.",
      },
      {
        q: "Should I show prices on my joinery website?",
        a: "For fitting work with a fairly standard price, such as hanging internal doors, a starting price or range helps people decide to get in touch. For bespoke pieces, explaining what affects the price and inviting a photo and rough sizes works better than a figure.",
      },
      {
        q: "Can I see a joinery website you've built?",
        a: "Yes. FV Joinery is live and shown on our homepage, and you can look through it to see how the portfolio, service pages and enquiry form work together.",
      },
      {
        q: "Should fire door installation have its own page?",
        a: "Yes, if certificated fire door work is something you offer. Managing agents, landlords of flats and commercial buildings need installers who can show certification and provide paperwork for each door, so a dedicated page with your scheme details and an example of what you hand over is exactly what they look for.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "bathroom-fitters": {
    heading: "Web design for bathroom fitters: sell the finished room",
    intro: [
      "Nobody buys a bathroom on impulse. It's usually a couple deciding together, with a folder of saved photos and two or three quotes on the table. A bathroom fitter's website wins that comparison by showing finished rooms that match what they've been saving, and a process that sounds calm and well run.",
      "Integrate builds websites for bathroom fitters and bathroom companies across the UK. Here's what bathroom customers want to see, what goes into the site, and the mistakes that make good fitters look average.",
    ],
    sections: [
      {
        title: "Finished rooms, front and centre",
        paras: [
          "Your gallery is the sales pitch: full bathrooms, wet rooms and ensuites, photographed well and grouped so people can find the style they're after. Before and after shots work especially well for refits, because the customer is usually standing in their own before.",
        ],
      },
      {
        title: "The process, laid out step by step",
        paras: [
          "The biggest worry with a new bathroom is the disruption: how long they'll be without one, who turns up when, and what happens if something goes wrong. Laying out your process (design visit, written quote, strip out, first fix, tiling, handover) answers that before it's asked.",
          "If you handle the plumbing, tiling and electrics with one team, say so clearly. Customers would rather deal with one firm than three. Electrical work in a bathroom is covered by Part P in England and Wales, so if your electrician is registered with a competent person scheme, show it.",
        ],
      },
      {
        title: "Supply and fit, or fit only",
        paras: [
          "A lot of bathroom enquiries start with a question the site should answer up front: do you supply the suite, or do I buy it and you fit it? Say which you offer, which brands or suppliers you work with if you supply, and whether you offer a design service with drawings or 3D plans. It filters out the wrong enquiries and gives the right ones confidence.",
        ],
      },
      {
        title: "Wet rooms and accessible bathrooms",
        paras: [
          "Wet rooms deserve a page of their own that explains the tanking and waterproofing you use, because that's what decides whether a wet room lasts. Accessible bathrooms do too: walk in showers, level access, grab rails and comfort height toilets. Some customers pay for adaptations through a Disabled Facilities Grant from their council, and a page that mentions you can work alongside that process speaks directly to them and their families.",
        ],
      },
      {
        title: "Aftercare and guarantees",
        paras: [
          "A bathroom is used every day, and customers worry about what happens six months later if a seal fails or a tile cracks. Say what your workmanship guarantee covers and for how long, how product warranties from the manufacturer work, and how someone reports a problem after handover.",
          "Reviews that come in a few months after the job are worth asking for and showing, because they speak to how the bathroom has held up, not just how tidy the team was on the last day.",
        ],
      },
      {
        title: "Common mistakes on bathroom fitter websites",
        paras: [
          "Using the manufacturer's brochure photos instead of rooms you've fitted, so every bathroom company in town shows the same suite. No idea of what a refit involves or how long the room will be out of use. Galleries without labels, so nobody knows which photos are wet rooms and which are ensuites. And no reviews from people who've lived with the bathroom for a while, which matter more than a thank you on handover day.",
        ],
      },
      {
        title: "Getting a bathroom fitter website from Integrate",
        paras: [
          "We build the site to sell the finished room, organise your gallery by style and room type, and set up pages for refits, wet rooms, ensuites and accessible bathrooms. It's £299 a month for the website, SEO and 30 story creatives, and new rooms can go on every month. For more enquiries on top of the website, read our guide to [lead generation for bathroom fitters](/blog/lead-generation-for-bathroom-fitters), or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Galleries of your finished bathrooms, wet rooms and ensuites, grouped by style",
      "Your process laid out step by step, from design visit to handover",
      "Clear answers on supply and fit, fit only and design services",
      "Dedicated pages for wet rooms and accessible bathrooms if you fit them",
      "Quote forms that ask about room size, timescale and budget",
    ],
    faqs: [
      {
        q: "How much does a website for bathroom fitters cost?",
        a: "Integrate's current offer is £299 a month for your bathroom fitting website, hosting, SEO every month and 30 story creatives for your socials. New rooms can be added to your gallery as part of the small edits we do each month.",
      },
      {
        q: "Should I show prices for bathroom installations?",
        a: "A guide price or a starting figure for a standard refit helps people decide whether to enquire, as long as you explain what changes it: room size, moving the layout, tiling and the suite chosen. Customers trust a fitter who explains pricing more than one who hides it.",
      },
      {
        q: "Do I need my own photos, or can I use the supplier's?",
        a: "Your own, wherever you can. Supplier photos appear on every other bathroom site, so they don't tell a customer anything about your work. Even a few well taken photos of rooms you've fitted do more than a full brochure.",
      },
      {
        q: "Can the website show my bathroom design service?",
        a: "Yes. If you offer design visits, drawings or 3D plans, they get their own section showing how it works and what the customer gets, because it's often what separates you from a fit only installer.",
      },
      {
        q: "Should a bathroom website show how long a refit takes?",
        a: "Yes, as a typical range for the kind of bathrooms you fit, with a note on what makes a job longer, such as moving the layout, wet room tanking or replastering. Knowing how long they'll be without a bathroom is one of the first things customers want to plan around.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "heating-engineers": {
    heading: "Web design for heating engineers and gas engineers",
    intro: [
      "A heating engineer gets two very different calls: a family with no heating or hot water who want someone today, and a homeowner planning a new boiler or heat pump who is comparing quotes. The second is worth far more, but the first is often how a customer finds you. The website has to serve both without one drowning out the other.",
      "Integrate builds websites for heating engineers, gas engineers and boiler installers across the UK. Here's what heating customers search for, what they check before they call, and how the site should be built.",
    ],
    sections: [
      {
        title: "Breakdowns and installs, two separate routes",
        paras: [
          "The breakdown route is fast: a call button and a short form for the boiler make, the fault or error code, and the postcode. The install route asks about the home, the number of bathrooms and the current boiler, so you get what you need to quote. Each lands in your phone with the right details.",
          "Breakdown searches spike in the first cold weeks of autumn, so the breakdown page needs to be ready before then, with your availability stated honestly.",
        ],
      },
      {
        title: "Your accreditations, where people look",
        paras: [
          "Gas Safe registration first, if you're registered, with a note that customers can check you on the Gas Safe Register. Then any manufacturer accreditations you hold, which often come with longer warranties customers care about. If you work on oil boilers and are OFTEC registered, say so on the oil page.",
          "If you install heat pumps, MCS certification matters, because homeowners in England and Wales need an MCS certified installer to claim the Boiler Upgrade Scheme grant. A heat pump page that explains that clearly will be read closely.",
        ],
      },
      {
        title: "What a boiler installation page should answer",
        paras: [
          "Which boiler brands you fit and why. Whether it's a straight swap or a conversion, for example from a system or regular boiler to a combi. What the warranty is and what the customer has to do to keep it, usually an annual service. That you'll register the installation so they receive their Building Regulations compliance certificate. And, if you offer finance, the wording your finance provider supplies, because finance promotions are regulated.",
        ],
      },
      {
        title: "Servicing, landlords and repeat work",
        paras: [
          "Annual servicing and landlord gas safety records are the steady part of a heating business. Landlords need a gas safety check on their appliances every twelve months, so a landlord page with a simple way to book several properties, and an offer of a reminder before the next one is due, brings in work that repeats every year.",
        ],
      },
      {
        title: "Controls, upgrades and efficiency",
        paras: [
          "Many boiler customers are also asking how to cut their bills. In England, the Boiler Plus rules mean a new combi boiler has to be fitted with an additional energy saving measure, such as smart controls with automation and optimisation, weather compensation, load compensation or flue gas heat recovery. A page explaining the controls you recommend, and why, turns a compliance step into a reason to choose you.",
          "The same page can cover thermostatic radiator valves, system cleaning and magnetic filters, and how each helps a new boiler last and run efficiently.",
        ],
      },
      {
        title: "Common mistakes on heating engineer websites",
        paras: [
          "Burying the Gas Safe number on the contact page, or leaving it off. Listing every boiler brand ever made instead of the ones you fit and recommend. Stock photos of a smiling engineer holding a spanner. No answer to the question every install customer has, which is roughly what a new boiler costs and what affects the price. And a breakdown form that asks for the same details as an install form.",
        ],
      },
      {
        title: "Getting a heating engineer website from Integrate",
        paras: [
          "We build the two routes, put your registrations where people look, and write pages for installs, repairs, servicing, landlords and heat pumps if you fit them. It's £299 a month for the website, SEO and 30 story creatives. There's more on the marketing side in [Facebook ads for heating engineers](/blog/facebook-ads-for-heating-engineers-that-bring-in-real-enquiries), or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Separate breakdown and boiler installation routes, each with its own form",
      "Your Gas Safe number, OFTEC or MCS registrations and manufacturer accreditations shown clearly",
      "Pages for installs, repairs, servicing and landlord gas safety records",
      "A heat pump page that explains MCS and the Boiler Upgrade Scheme if you fit them",
      "Forms that capture boiler make, fault codes and postcode before you call back",
    ],
    faqs: [
      {
        q: "How much does a website for heating engineers cost?",
        a: "Integrate's current offer is £299 a month for your heating engineer website, hosting, SEO every month and 30 story creatives for your socials, with small changes done for you. Bigger builds, such as online booking for servicing, are quoted per project.",
      },
      {
        q: "Should I show boiler prices on my website?",
        a: "A guide price or starting figure for a typical boiler swap helps, as long as you explain what changes it: boiler type, moving the boiler, flue position and controls. Many heating engineers also offer a quick online quote form that asks those questions up front.",
      },
      {
        q: "Do I need a separate page for heat pumps?",
        a: "If you install them, yes. Heat pump customers research for a long time and want to know about MCS certification, the Boiler Upgrade Scheme, running costs and whether their home is suitable. A dedicated page answers that properly.",
      },
      {
        q: "Can the website help with landlord gas safety work?",
        a: "Yes. A landlord page explains the annual gas safety check, lets landlords and agents book several properties at once, and can collect what you need to send reminders before the next one is due.",
      },
      {
        q: "Should my website say which boiler brands I install?",
        a: "Yes. Customers often arrive having already looked at brands, and listing the ones you fit, with any manufacturer accreditation and the extended warranty that comes with it, shows you know them well. It's more useful than a long list of every brand on the market.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  builders: {
    heading: "Web design for builders: built for a long decision",
    intro: [
      "Nobody hires a builder for an extension after one visit to their website. They come back several times over weeks or months, show it to their partner, and compare it with two or three other firms. A builder's website has to build trust slowly and make the first step feel low risk.",
      "Integrate builds websites for builders and building contractors across the UK. Here's what people planning building work need to see, and how the site is put together.",
    ],
    sections: [
      {
        title: "Projects shown from start to finish",
        paras: [
          "Finished photos are good. Projects shown in stages are better: the plans, the groundwork, the build going up and the finished space. The weeks between signing and finishing are what customers worry about, and seeing that stage handled well on someone else's job is the best reassurance there is.",
          "Each project gets a short write up: what the customer wanted, what the site was like, how long it took and anything unexpected you dealt with. It reads like a case study a homeowner can picture themselves in.",
        ],
      },
      {
        title: "A first step that doesn't feel like a commitment",
        paras: [
          "The main call to action is a conversation about the project, not 'get a quote'. The form asks what stage they're at (ideas, drawings, planning applied for, planning approved), which tells you how ready each lead is and what to say first.",
          "Memberships such as the FMB or TrustMark, insurance and guarantees go where people can see them, if you have them.",
        ],
      },
      {
        title: "Answer the paperwork questions",
        paras: [
          "Homeowners worry about the parts they don't understand: planning permission or permitted development, Building Regulations approval and building control inspections, party wall notices, structural engineers and architects. A builder's site that explains who handles each of these, and what you can arrange for them, takes away a lot of that worry.",
          "Explain how you price and how payments work too: a written quote, a contract, stage payments tied to progress rather than a big deposit up front. That's what careful customers are checking for.",
        ],
      },
      {
        title: "Pages for the projects you want",
        paras: [
          "Extensions, loft conversions, garage conversions, renovations and new builds are different searches by different people. Each gets its own page with its own photos, the questions that kind of customer asks, and a sense of the timescale. If you'd rather not take on small jobs, the site can say so politely.",
        ],
      },
      {
        title: "How you run a site",
        paras: [
          "Homeowners living through a build want to know what daily life will look like. A short section on how you run a job answers that: who the site manager is and how they keep in touch, working hours, how you deal with deliveries, skips and parking, how you keep neighbours informed, and how you leave the site at the end of each day.",
          "Builders who explain this calmly and specifically come across as organised, which is exactly what someone handing over their home for months is trying to judge.",
        ],
      },
      {
        title: "Common mistakes on builder websites",
        paras: [
          "Showing only finished photos with no sense of how the job ran. A long list of every kind of building work under the sun, which makes a firm look like a jack of all trades. No address, no named people, and no way to tell how long the business has been going. And a contact form that asks for a budget before the customer has any idea what things cost.",
        ],
      },
      {
        title: "Getting a builder's website from Integrate",
        paras: [
          "We build the site for a long decision: project stories, clear answers on the paperwork, and a gentle first step. It's £299 a month for the website, SEO and 30 story creatives, and progress photos from live jobs make good stories. Read about [an AI chatbot for builders that turns visits into booked jobs](/blog/ai-chatbot-for-builders-that-turns-visits-into-booked-jobs), or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Project case studies shown in stages, from plans to finished space",
      "Pages for extensions, loft conversions, renovations and the work you want more of",
      "Plain answers on planning, building control, party walls and stage payments",
      "An enquiry form that asks what stage the project is at",
      "Memberships, insurance and guarantees shown where people look",
    ],
    faqs: [
      {
        q: "How much does a website for builders cost?",
        a: "Integrate's current offer is £299 a month for your building company website, hosting, SEO every month and 30 story creatives for your socials. Adding new projects and progress photos counts towards the small monthly edits we do for you.",
      },
      {
        q: "Should my building website explain planning permission?",
        a: "It should explain what you handle and what the customer needs to arrange. You don't need to give legal advice, but saying who deals with planning, building control and party wall notices on a typical job answers one of the biggest worries people have.",
      },
      {
        q: "How should a builder show past projects?",
        a: "As short case studies with photos at each stage, not just the finished room. A few lines on the brief, the timescale and anything you solved along the way show a customer how their own project would go.",
      },
      {
        q: "Can the site put off enquiries for jobs I don't want?",
        a: "Yes. The enquiry form can ask about the type and size of project and the stage it's at, and the site can say clearly what you do and don't take on, so you spend less time pricing jobs that were never a fit.",
      },
      {
        q: "Should a builder's website say what areas they cover?",
        a: "Yes. Building firms usually work within a set distance of their base, and saying where you'll take on projects saves both sides time. A page for each main town you work in, with a project from that area, helps local searches too.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "painters-decorators": {
    heading: "Web design for painters and decorators",
    intro: [
      "Customers choosing a decorator are mostly trying to answer one question: will this person do a careful job in my home? Claims don't answer it. Photos of the finish, a plain account of your preparation and dust sheets, and a quote process that feels organised do.",
      "Integrate builds websites for painters and decorators across the UK. Here's what decorating customers look for, and how the site is built to win the quote.",
    ],
    sections: [
      {
        title: "The finish, up close",
        paras: [
          "Wide shots of a painted room all look the same. Close ups of cutting in, woodwork and finish are what separate a careful decorator from the cheapest quote, so that's what the gallery shows.",
          "If you're part of a scheme such as Dulux Select Decorators or the Painting and Decorating Association, or offer your own guarantee, that sits near the top.",
        ],
      },
      {
        title: "Prep and protection, explained",
        paras: [
          "What worries people about decorators is mess and damage: paint on the carpet, furniture moved and scratched, a house that smells of paint for a week. A short section on how you protect floors and furniture, how you prep walls and woodwork, what paints you use and how you leave the room at the end of each day answers that worry directly.",
        ],
      },
      {
        title: "Pricing a decorating job before the visit",
        paras: [
          "Most decorating enquiries arrive with no detail at all, and a lot of them turn out to be jobs you'd never have driven out for. The site's quote form does the sorting: number and type of rooms, whether ceilings and woodwork are included, interior or exterior, the state of the walls, and the dates the customer has in mind. A couple of photos of the rooms help even more.",
          "With that in front of you, you can send a ballpark the same day and only visit for jobs that are worth it. It also tells the customer you're organised before you've met them.",
        ],
      },
      {
        title: "Spraying, cabinets and exteriors",
        paras: [
          "Some of the most searched decorating work is specialist: kitchen cabinet respraying, uPVC window and door spraying, and exterior masonry painting. If you do it, each gets its own page with before and after photos, because a customer weighing up a respray against a new kitchen needs to see the result. Exterior work is seasonal, so that page is ready before spring.",
          "Commercial customers want to know you can work out of hours and have the cards and insurance their site requires, so a commercial page covers that.",
        ],
      },
      {
        title: "The decorating year and booking ahead",
        paras: [
          "Decorating work follows the seasons. Exterior painting is booked for spring and summer, interiors fill the winter, and many customers want rooms finished before a family event or the holidays. A site that tells people how far ahead you're booking, and invites them to get a quote in early for exterior work, fills the diary more evenly.",
          "Being open about lead times also helps with the customers who want it done next week. They can see straight away whether you're likely to fit them in.",
        ],
      },
      {
        title: "Common mistakes on decorator websites",
        paras: [
          "A gallery of wide shots of magnolia rooms that could be anyone's. No mention of prep, which is where most of the work and most of the difference is. No way to describe the job before a visit, so you drive out to price a single door. And outdated photos of work from years ago, when recent jobs would show customers you're busy and current.",
        ],
      },
      {
        title: "Getting a decorator website from Integrate",
        paras: [
          "We build the site around your finish, your prep and a quote form that does the sizing for you. It's £299 a month for the website, SEO and 30 story creatives. To answer enquiries while you've got a brush in your hand, see [an AI WhatsApp assistant for painters and decorators](/blog/ai-whatsapp-assistant-for-painters-and-decorators), or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Close up galleries that show the finish, not just the room",
      "A section on how you prep, protect furniture and leave the house each day",
      "A quote form that asks rooms, ceilings, woodwork and inside or out",
      "Pages for spraying, cabinet respraying and exterior work if you do them",
      "Scheme membership and guarantees shown near the top",
    ],
    faqs: [
      {
        q: "How much does a website for painters and decorators cost?",
        a: "Integrate's current offer is £299 a month for your decorating website, hosting, SEO every month and 30 story creatives for your socials. Adding new before and after photos is part of the small edits done for you each month.",
      },
      {
        q: "What photos work best on a decorator's website?",
        a: "Close ups of the finish: clean cutting in, smooth woodwork, crisp lines. Before and after pairs work well too, especially for cabinet respraying and exteriors. Wide shots of a freshly painted room all look much the same.",
      },
      {
        q: "Should cabinet spraying have its own page?",
        a: "Yes, if you offer it. People search for kitchen cabinet spraying specifically, often while comparing it with the cost of a new kitchen, and a page with before and after photos and a clear explanation of the process answers that search directly.",
      },
      {
        q: "Can the quote form help me price jobs without a visit?",
        a: "Often, yes. By asking about the number of rooms, ceilings, woodwork, inside or outside work and timing, the form gives you enough to send a ballpark and decide which jobs are worth a visit.",
      },
      {
        q: "Should my decorating website show how far ahead I'm booked?",
        a: "It helps. A simple note on your current lead time, updated each month, tells customers whether you can fit them in and encourages people planning exterior work to book early. It also cuts down on enquiries for jobs you couldn't take on in time.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  accountants: {
    heading: "Web design for accountants: a site that wins the right clients",
    intro: [
      "Most people choose an accountant at a moment of mild panic: a tax return due, a first VAT registration, a business that has grown past the spreadsheet, or a letter from HMRC. They want to know three things quickly. Can you help someone like me, are you properly qualified, and what will it cost.",
      "Integrate builds websites for accountants, bookkeepers and tax advisers across the UK. This guide covers what clients search for, what an accountancy website has to show, and the mistakes that make good practices look interchangeable.",
    ],
    sections: [
      {
        title: "What clients search for when they need an accountant",
        paras: [
          "Searches are specific and often seasonal. Self assessment help in the run up to the 31 January deadline. Accountant for sole traders, contractors, landlords, limited companies or a particular trade. VAT returns, payroll, bookkeeping, R&D tax credits. Making Tax Digital, now that it has started for Income Tax: from April 2026 it applies to sole traders and landlords with qualifying income over £50,000, with lower thresholds following in later years.",
          "Each of those is a page waiting to be written. A practice that has a clear page for landlords, one for contractors and one for limited companies gives Google something specific to show and gives each visitor proof that you understand their situation.",
        ],
      },
      {
        title: "Qualifications and memberships, shown properly",
        paras: [
          "Clients can't judge the quality of accountancy work, so they judge the signals. If you're a member of the ICAEW, ACCA, ICAS, CIMA, AAT or the Chartered Institute of Taxation, say which and show it, and only use the word chartered if your membership allows it. Name the qualified people in the practice, with photos, so the client knows who they'd be dealing with.",
          "If you're a Xero, QuickBooks or Sage partner or certified adviser, that helps too. Many small businesses choose their software first and their accountant second.",
        ],
      },
      {
        title: "Fixed fees and how pricing works",
        paras: [
          "The most common reason people leave an accountant's site is not knowing what it will cost. If you work on fixed monthly fees, publish them or at least publish a starting point for each package: a sole trader self assessment, a limited company with payroll, a landlord with a few properties. If every client is priced individually, explain what the price depends on and offer a quick online quote.",
        ],
      },
      {
        title: "Switching accountant should look easy",
        paras: [
          "A lot of new clients already have an accountant and are unhappy with them. A short page explaining how switching works, that you handle the professional clearance letter and the handover of records, and what the client needs to do (usually very little), removes the main reason people stay put.",
        ],
      },
      {
        title: "Common mistakes on accountancy websites",
        paras: [
          "A homepage that says \"we offer a wide range of accounting services\" and nothing specific. Stock photos of calculators and handshakes. No names, no faces and no prices. A newsletter page last updated three tax years ago, which tells visitors the site isn't looked after. And no clear route for the person who just wants their tax return done this month.",
        ],
      },
      {
        title: "Getting an accountancy website from Integrate",
        paras: [
          "We build the site around the clients you want more of, with a page for each service and client type, your memberships and fees presented clearly, and SEO every month to keep it current. It's £299 a month for the website, SEO and 30 story creatives for your socials, which suits seasonal reminders like tax return deadlines. You can [try the live accountancy demo](/web-design/demo/accountants) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Pages for each client type: sole traders, landlords, contractors and limited companies",
      "Your ICAEW, ACCA, AAT or other memberships and your software partner status shown clearly",
      "Fixed fee packages or a quick quote form, so pricing isn't a mystery",
      "A switching page that explains how moving from another accountant works",
      "Named team profiles with photos and qualifications",
    ],
    faqs: [
      {
        q: "How much does a website for accountants cost?",
        a: "Integrate's current offer is £299 a month for your accountancy website, hosting, SEO every month and 30 story creatives for your socials, with small updates done for you. Builds with client portals, document uploads or software integrations are quoted per project.",
      },
      {
        q: "Should an accountant publish fees on their website?",
        a: "Usually, yes, if you work on fixed fees. Publishing packages or starting prices answers the question most visitors have and brings in enquiries from people who already know roughly what you charge. If you price everything individually, explain what affects the fee and offer a quick quote form.",
      },
      {
        q: "What should an accountant's website say about qualifications?",
        a: "Which professional bodies you and your team belong to, such as the ICAEW, ACCA, ICAS, CIMA, AAT or CIOT, and who in the practice is qualified. Only describe the firm as chartered if your membership allows it.",
      },
      {
        q: "Can the website have pages for different types of client?",
        a: "Yes, and it should. Separate pages for sole traders, landlords, contractors, limited companies and any sector you specialise in let each visitor see that you understand their situation, and give Google a specific page to show for each search.",
      },
      {
        q: "Can you write content about tax deadlines and changes?",
        a: "Yes. SEO every month includes new content and updates, which suits accountancy well: self assessment deadlines, Making Tax Digital and changes to allowances are exactly what potential clients search for.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "law-firms": {
    heading: "Web design for law firms and solicitors",
    intro: [
      "People rarely look for a solicitor when things are going well. They're buying a house, dealing with a death in the family, facing a dispute at work or a motoring charge. They want to know quickly that you handle exactly their kind of matter, roughly what it will cost, and who they would be speaking to.",
      "Integrate builds websites for law firms and solicitors across the UK. This guide covers what clients search for, what a law firm website has to show, including the regulatory information many firms must publish, and how the site connects to the systems you already use.",
    ],
    sections: [
      {
        title: "What clients search for",
        paras: [
          "Legal searches are matter first: conveyancing solicitor, probate solicitor, employment solicitor for unfair dismissal, divorce solicitor, wills, lasting power of attorney, a motoring offence. Often with a town name, often on a phone, and often in a hurry. A firm with one page per practice area, written for the person with that problem, gives Google a clear answer and gives the visitor confidence they've found a specialist.",
        ],
      },
      {
        title: "Price and service information",
        paras: [
          "Firms regulated by the Solicitors Regulation Authority in England and Wales have to publish price and service information for certain services under the SRA Transparency Rules. Those include residential conveyancing, uncontested probate, employment tribunal claims for unfair or wrongful dismissal, debt recovery, immigration (other than asylum), summary motoring offences and licensing applications for business premises.",
          "The site needs room for that information, laid out so it's easy to read and easy for you to keep up to date: the total cost or the basis of charging, what's included, likely disbursements, the key stages and typical timescales, and who will do the work. We build the pages; the content and its accuracy stay with the firm and your compliance officer.",
        ],
      },
      {
        title: "The SRA badge, complaints and who regulates you",
        paras: [
          "SRA regulated firms with a website have to display the SRA's digital badge, and publish their complaints procedure, including how clients can complain to the Legal Ombudsman. Licensed conveyancers regulated by the CLC, and firms in Scotland under the Law Society of Scotland, have their own rules. The site is built so these sit in the footer and on the relevant pages where your regulator expects them.",
        ],
      },
      {
        title: "People, not just practice areas",
        paras: [
          "Clients hire a person as much as a firm. Profile pages for each solicitor, with their practice area, experience in plain words and a photo, do more to convert a nervous visitor than any amount of copy about the firm's values. Link each profile to the matters that person handles.",
        ],
      },
      {
        title: "Law firm website integrations",
        paras: [
          "Many firms want the site to connect to the tools they already run: an online enquiry form that feeds your case management system, a booking link for initial consultations, client ID checks, secure document uploads or online payment for fixed fee work. The core site comes with an enquiry form sent straight to the right person; integrations like these are scoped and quoted per project once we know which systems you use.",
        ],
      },
      {
        title: "Common mistakes on law firm websites",
        paras: [
          "Long pages of legal language that read like a textbook. A single \"services\" page listing twenty areas of law. Price information buried three clicks deep or out of date. No photos of the people. And contact forms that don't ask what the matter is about, so every enquiry needs a call just to route it.",
        ],
      },
      {
        title: "Getting a law firm website from Integrate",
        paras: [
          "We build a calm, clear site with a page for each practice area, room for your price and service information, solicitor profiles and an enquiry form that routes properly, with SEO every month. It's £299 a month for the website, SEO and 30 story creatives; integrations are quoted on top. You can [try the live law firm demo](/web-design/demo/law-firms) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "A page for each practice area, written for the client with that problem",
      "Clear, easy to update pages for SRA price and service information",
      "The SRA digital badge, complaints procedure and regulatory details in place",
      "Solicitor profiles with photos, specialisms and a direct way to get in touch",
      "Enquiry forms that ask about the matter and route it to the right person",
    ],
    faqs: [
      {
        q: "How much does a website for a law firm cost?",
        a: "Integrate's current offer is £299 a month for your law firm website, hosting, SEO every month and 30 story creatives for your socials. Integrations with case management, ID checks, document upload or payments are scoped and quoted per project.",
      },
      {
        q: "Do law firm websites have to show prices?",
        a: "Firms regulated by the SRA must publish price and service information for certain services, such as residential conveyancing, uncontested probate and employment tribunal claims, under the SRA Transparency Rules. We build the pages to hold it clearly; the firm remains responsible for the content and for keeping it accurate.",
      },
      {
        q: "Can the website connect to our case management system?",
        a: "Often, yes. Enquiry forms can be sent into the systems many firms already use, and consultation booking, ID checks and payments can be added. Each integration depends on your software, so we look at what you use and quote it separately.",
      },
      {
        q: "Where does the SRA badge go on a law firm website?",
        a: "The SRA asks regulated firms to display its digital badge on their website, and most firms place it in the footer so it appears on every page. We set it up using the code the SRA provides for your firm.",
      },
      {
        q: "Should each solicitor have their own page?",
        a: "Yes. Clients choose a person as well as a firm, and a profile with a photo, the areas that solicitor handles and their experience in plain words builds trust. It also gives Google another relevant page for searches about that kind of matter.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  "dental-practices": {
    heading: "Web design for dental practices: calm, clear and easy to book",
    intro: [
      "Choosing a dentist is part practical and part emotional. Practical, because people want to know if you're taking new patients, whether you see NHS or private patients, and where you are. Emotional, because a lot of people are anxious about the dentist and will put off booking if anything feels uncertain.",
      "Integrate builds websites for dental practices across the UK. This guide covers what patients search for, what the GDC and advertising rules expect a dental website to show, and how the site makes booking easy.",
    ],
    sections: [
      {
        title: "What patients search for",
        paras: [
          "The most common searches are simple: dentist near me, NHS dentist accepting new patients, emergency dentist, private dentist and a town name. Then treatment searches: teeth whitening, clear aligners, dental implants, composite bonding, veneers, hygienist appointments. Each treatment gets its own page that explains what happens, how many appointments it takes, what it costs or what affects the cost, and who at the practice carries it out.",
        ],
      },
      {
        title: "What the GDC expects a dental website to show",
        paras: [
          "Every dentist, hygienist, therapist and dental nurse working in the UK has to be registered with the General Dental Council. The GDC's guidance on ethical advertising expects a practice website to give the practice's name and address and contact details, the name, professional qualifications and GDC registration number of each dental professional featured, information on how to make a complaint, and the date the site was last updated.",
          "The word specialist is protected: only use it for someone on one of the GDC's specialist lists. In England, practices are also registered with the Care Quality Commission, and patients increasingly look for that too. We build the team pages and footer so all of this is in place and easy to keep current.",
        ],
      },
      {
        title: "Treatment pages that stay within the advertising rules",
        paras: [
          "Advertising rules don't allow prescription only medicines to be promoted to the public, which catches out practices that offer facial aesthetics such as anti wrinkle injections. Those pages need to talk about a consultation rather than name the medicine as a product. Before and after photos should be genuine and typical, and finance offers need the wording your finance provider supplies. We write and lay out the pages with that in mind; your practice signs off the clinical content.",
        ],
      },
      {
        title: "Online booking and NHS availability",
        paras: [
          "Many patients, and nervous ones especially, would rather book online than ring. If you use an online booking system, the site links to it from every page. If you don't, a short appointment request form asks what the patient needs and when they're free, so reception can call back with a slot.",
          "Be clear about NHS availability. If you're not taking new NHS patients, say so plainly and explain your private or membership options. Patients would rather know up front than find out on the phone.",
        ],
      },
      {
        title: "Common mistakes on dental websites",
        paras: [
          "Stock photos of perfect teeth that make anxious patients feel worse. Treatment prices hidden in a PDF. Missing GDC numbers, or a team page that hasn't been updated since three people left. The word specialist used loosely. And no information for nervous patients, who are often the ones most ready to commit once they feel understood.",
        ],
      },
      {
        title: "Getting a dental practice website from Integrate",
        paras: [
          "We build a calm, uncluttered site with treatment pages, a team section that meets the GDC's expectations, clear prices and easy booking, with SEO every month. It's £299 a month for the website, SEO and 30 story creatives for your socials. Linking to your existing booking or practice management system is quoted per project. You can [try the live dental practice demo](/web-design/demo/dental-practices) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Team pages with each clinician's qualifications and GDC number",
      "A page for each treatment, with prices or what affects the price",
      "Online booking links or an appointment request form on every page",
      "Clear NHS and private information, including whether you're taking new patients",
      "A section for nervous patients and your complaints information in the footer",
    ],
    faqs: [
      {
        q: "How much does a website for a dental practice cost?",
        a: "Integrate's current offer is £299 a month for your dental practice website, hosting, SEO every month and 30 story creatives for your socials. Connecting online booking to your practice management software, or other integrations, is quoted per project.",
      },
      {
        q: "Does a dental website need to show GDC numbers?",
        a: "The GDC's guidance on ethical advertising expects practice websites to show the name, qualifications and GDC registration number of the dental professionals featured, along with the practice address, contact details and complaints information. We build the team pages and footer to hold all of it.",
      },
      {
        q: "Can patients book appointments online through the website?",
        a: "Yes. Practices with an online diary get a book now button on every page that opens it directly. Practices without one get a short request form, and reception receives the patient's needs and preferred times by email so they can call back with a slot.",
      },
      {
        q: "Should a dental website show treatment prices?",
        a: "It helps. Nervous patients and private patients both want to know roughly what to expect. A fee list or a from price for each treatment, with a note on what changes it, answers that before they have to ask.",
      },
      {
        q: "Can we advertise facial aesthetics on our dental website?",
        a: "You can describe that you offer consultations for facial aesthetics, but advertising rules don't allow prescription only medicines such as anti wrinkle injections to be promoted to the public. We write those pages carefully, and your practice approves the final wording.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  recruiters: {
    heading: "Web design for recruitment agencies: two audiences, one site",
    intro: [
      "A recruitment website has two customers who want opposite things. Employers want proof you can find good people quickly in their sector. Candidates want relevant jobs, an easy way to apply and a sense that someone will actually reply. Most agency sites serve one and frustrate the other.",
      "Integrate builds websites for recruitment agencies and recruiters across the UK. This guide covers what each audience is looking for, what a recruitment site needs to show, and the technical pieces that matter, such as job listings that Google can read.",
    ],
    sections: [
      {
        title: "What employers look for",
        paras: [
          "Employers searching for a recruiter search by sector and role: IT recruitment agency, construction recruitment, accountancy recruiters, temporary warehouse staff, with a location attached. They want to see that you specialise, how you work (contingent, retained, temp or contract), your terms in outline, and the kinds of roles you've filled. A page per sector, written for the hiring manager in that sector, does that far better than a generic \"we recruit across all industries\".",
        ],
      },
      {
        title: "What candidates look for",
        paras: [
          "Candidates want a job search that works on a phone, filters that make sense, and an application that doesn't make them create an account and retype their CV. Short applications with a CV upload, clear salary information where you can give it, and an honest note on what happens after they apply all make a difference to the quality and number of applications.",
          "Agencies can't charge candidates a fee for finding them work, except in a few specific sectors such as entertainment and modelling, so a line saying the service is free for candidates is worth including.",
        ],
      },
      {
        title: "Jobs that show up in Google",
        paras: [
          "Google shows job listings directly in search results when they're marked up with JobPosting structured data. Each vacancy needs its own page with the title, location, salary where given, employment type and a closing date, and filled roles need to come down promptly. If your vacancies live in an applicant tracking system, the site can pull them in from a feed; that integration is scoped and quoted per project.",
        ],
      },
      {
        title: "Trust and compliance signals",
        paras: [
          "If you're a member of the REC or APSCo, show it, because employers recognise both and they come with codes of practice. If you supply workers into agriculture, horticulture, shellfish gathering or food processing and packaging, your Gangmasters and Labour Abuse Authority licence belongs on the site. And because you handle a lot of personal data, a clear privacy notice for candidates, explaining how CVs are stored and used, is essential.",
        ],
      },
      {
        title: "Common mistakes on recruitment websites",
        paras: [
          "Job boards that still list roles filled months ago. Applications that force candidates to register before they can apply. No salary information anywhere. Sector pages that are the same paragraph with the industry name swapped. Stock photos of handshakes. And no named consultants, when both employers and candidates want to know who they'd be dealing with.",
        ],
      },
      {
        title: "Getting a recruitment website from Integrate",
        paras: [
          "We build separate routes for employers and candidates, a page for each sector you recruit in, vacancy pages set up for Google, and consultant profiles, with SEO every month. It's £299 a month for the website, SEO and 30 story creatives; job feeds from your ATS are quoted per project. You can [try the live recruitment demo](/web-design/demo/recruiters) or [book a call](/contact).",
        ],
      },
    ],
    included: [
      "Separate routes for employers and candidates from the first screen",
      "A page for each sector and role type you recruit for",
      "Vacancy pages with JobPosting structured data so Google can list them",
      "Short applications with CV upload and a clear candidate privacy notice",
      "Consultant profiles and your REC or APSCo membership shown clearly",
    ],
    faqs: [
      {
        q: "How much does a website for a recruitment agency cost?",
        a: "Integrate's current offer is £299 a month for your recruitment website, hosting, SEO every month and 30 story creatives for your socials. A live job feed from your applicant tracking system, or other integrations, is scoped and quoted per project.",
      },
      {
        q: "Can our jobs appear in Google's job search results?",
        a: "Yes, if each vacancy has its own page marked up with JobPosting structured data, including the title, location, employment type and closing date, and filled roles are taken down. We build vacancy pages that way. Google decides what it shows, so it can't be guaranteed.",
      },
      {
        q: "Can the website pull jobs from our ATS?",
        a: "Usually, yes. Many applicant tracking systems provide a job feed or an API that the site can read, so vacancies appear and disappear without double entry. It depends on your system, so we look at it and quote the integration separately.",
      },
      {
        q: "Should a recruitment website have separate sections for employers and candidates?",
        a: "Yes. The two audiences want different things, and mixing them means both have to read past content that isn't for them. Giving each its own route from the homepage makes the site clearer for everyone.",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  kitchens: {
    heading: "Web design for takeaways and delivery kitchens: take the order direct",
    intro: [
      "Ordering food is one of the quickest decisions people make online. They're hungry, on their phone, and choosing between your menu and the next one on a delivery app. A takeaway website has to show the food well, make the menu easy to read and get them to a placed order in as few taps as possible.",
      "Integrate builds websites for takeaways, delivery kitchens and food businesses across the UK. You can see one we built, A La Parrilla, through the live site link on this page. Here's what goes into a food ordering website and why.",
    ],
    sections: [
      {
        title: "What hungry customers search for",
        paras: [
          "Food searches are almost all local and immediate: pizza near me, Indian takeaway, burgers delivered, open now, often late in the evening. Google decides what to show largely from your Google Business Profile, so your hours, menu link, ordering link and photos there have to be accurate. The website backs that up with a real, readable menu, opening hours, delivery areas and a clear way to order.",
        ],
      },
      {
        title: "A menu that's text, not a photo of a leaflet",
        paras: [
          "A lot of takeaway sites upload a scan of the paper menu. Google can't read it properly, it's hard to zoom on a phone, and it goes out of date the moment a price changes. A menu built as a proper web page, with sections, dish descriptions and prices, loads quickly, can be updated in minutes and can be found when someone searches for a specific dish.",
        ],
      },
      {
        title: "Ordering direct instead of through an app",
        paras: [
          "Delivery apps bring customers, but they take a commission on every order. Many kitchens use the apps for discovery and push repeat customers to order direct, through their own site, where more of each order stays with the business. The site makes ordering direct the obvious action, linking to whichever online ordering system you use, or to the one we help you choose.",
          "Show the delivery area, the minimum order, any delivery charge and collection times clearly. Those are the questions that decide whether a customer orders from you or goes back to the app.",
        ],
      },
      {
        title: "Food hygiene rating and allergen information",
        paras: [
          "Your food hygiene rating is one of the first things a cautious customer looks for. In England, Wales and Northern Ireland it comes from the Food Standards Agency scheme, and in Scotland from the Food Hygiene Information Scheme. Display at the premises is required in Wales and Northern Ireland, and showing a good rating on your website helps everywhere.",
          "When food is sold online, allergen information for the 14 major allergens has to be available to the customer before they buy and when the food is delivered. The site gives every dish a place for allergen notes and links to your full allergen information, so customers can check before they order. If your business has 250 or more employees in England, calorie information has to appear on online menus too.",
        ],
      },
      {
        title: "Common mistakes on takeaway websites",
        paras: [
          "A PDF or photo menu that's out of date. Opening hours on the site that don't match Google. Dark, blurry food photos, or stock photos of dishes you don't serve. An order button that leads to a different brand's page with no way back. No allergen information. And a site that takes so long to load on a phone that the customer opens a delivery app instead.",
        ],
      },
      {
        title: "Getting a takeaway website from Integrate",
        paras: [
          "We build a food first site with a proper menu, direct ordering front and centre, your hygiene rating and allergen information in place, and SEO every month so the site and your Google profile stay in step. It's £299 a month for the website, SEO and 30 story creatives, and food is made for stories. [Book a call](/contact) to talk about your kitchen.",
        ],
      },
    ],
    included: [
      "A food first design built around real photos of your dishes",
      "A text menu with sections, prices and allergen notes that you can update quickly",
      "Order direct buttons on every page, linked to your online ordering system",
      "Delivery areas, minimum order, opening hours and your food hygiene rating shown clearly",
      "Google Business Profile kept in step with the site's hours and menu",
    ],
    faqs: [
      {
        q: "How much does a website for a takeaway cost?",
        a: "Integrate's current offer is £299 a month for your takeaway website, hosting, SEO every month and 30 story creatives for your socials, with menu and price changes done for you. Custom ordering systems or integrations are quoted per project.",
      },
      {
        q: "Can customers order food directly through my website?",
        a: "Yes. The site links every order button to the online ordering system you use, or one we help you choose, so customers can order direct instead of through a delivery app and more of each order stays with your kitchen.",
      },
      {
        q: "Should my food hygiene rating be on my website?",
        a: "If it's a good rating, yes. Customers check it, and showing it saves them looking it up. Display at the premises is a legal requirement in Wales and Northern Ireland; online, it's a trust signal wherever you are.",
      },
      {
        q: "Does a takeaway website need allergen information?",
        a: "When food is sold online, allergen information has to be available before the customer buys and when it's delivered. The site gives each dish space for allergen notes and links to your full allergen information.",
      },
      {
        q: "Do you build websites for kitchen fitters and kitchen showrooms?",
        a: "Yes. This page is about food businesses, but Integrate also builds websites for kitchen fitters and kitchen companies on the same £299 a month offer, built around galleries of finished kitchens, design visits and quote forms. Get in touch through the contact page to talk about yours.",
      },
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
