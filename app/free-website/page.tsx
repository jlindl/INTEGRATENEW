import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import type { CSSProperties, ReactNode } from "react";
import { CookieSettingsLink } from "@/components/analytics/CookieBanner";
import { RevealObserver } from "@/components/black-friday/RevealObserver";
import { ApplyForm } from "@/components/free-website-2027/ApplyForm";
import { OfferVideo } from "@/components/free-website-2027/OfferVideo";
import { PointerLight } from "@/components/free-website-2027/PointerLight";
import { RollArrow } from "@/components/free-website-2027/RollArrow";
import { StickyCta } from "@/components/trades/StickyCta";
import { LogoMark } from "@/components/ui/LogoMark";
import {
  AREAS,
  AREAS_TEXT,
  BUILT_BY,
  CLOSES,
  DRAWN_BY,
  FREE_REVISIONS,
  PAGE_PATH,
  MAX_PAGES,
  PLAN_MONTHLY,
  PRESS,
  REPLY_DAYS,
  TERMS_PATH,
  TOTAL_BUILDS,
  applyState,
} from "@/lib/freeWebsite2027";
import { PROOF } from "@/lib/film/content";
import { LEGAL_DOCS } from "@/lib/legalData";
import "../black-friday/black-friday.css";
import "./free-website.css";

/**
 * /free-website: 27 for 2027, free website builds for 27 businesses in
 * Lancashire, Greater Manchester and Merseyside.
 *
 * Every fact comes from lib/freeWebsite2027.ts. Rendered per request, so once
 * applications close (23:59, 1 February 2027, London) it shows the closed
 * state instead of the form. Styling reuses the /black-friday classes.
 *
 * Copy rules: British English, no em dashes, no exclamation marks, and
 * nothing that isn't true. No testimonials, ratings or results.
 */

export const dynamic = "force-dynamic";

const frauncesItalic = localFont({
  src: "../../assets/fonts/fraunces/fraunces-film-400-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-fraunces-film-italic",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const isProduction = process.env.VERCEL_ENV === "production";

/* Title within the 70 characters the SEO engine allows, description within 140 to 160. */
const TITLE = `27 Free Website Builds for 2027 | Lancashire, Manchester, Merseyside`;
const DESCRIPTION = `We're building ${TOTAL_BUILDS} local businesses a free website in 2027. Open to any business in ${AREAS_TEXT}. Applications close ${CLOSES}.`;
/* The film's thumbnail doubles as the share card (this page sets its own openGraph, so it
   would otherwise go out with no image). */
const SHARE_IMAGE = { url: "/media/free-website/27-for-2027-poster.jpg", width: 2400, height: 1350, alt: "27 for 2027: free website builds from Integrate" };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PAGE_PATH, type: "website", siteName: "Integrate", locale: "en_GB", images: [SHARE_IMAGE] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [SHARE_IMAGE.url] },
  robots: isProduction ? undefined : { index: false, follow: false },
};

/* ------------------------------------------------------------------ Copy */

const STEPS: { n: string; title: string; body: string }[] = [
  { n: "01", title: `Apply by ${CLOSES}.`, body: "Tell us about your business. It takes a couple of minutes." },
  { n: "02", title: `We pick ${TOTAL_BUILDS} at random.`, body: `We draw the winners and get in touch with them by ${DRAWN_BY}.` },
  { n: "03", title: `Built by ${BUILT_BY}.`, body: "We design and build your new website, free." },
];

const GET: { title: string; body: string; tag: string }[] = [
  { title: "A new website", body: `Up to ${MAX_PAGES} pages, designed and built for your business at no cost, with ${FREE_REVISIONS === 1 ? "one free round" : `${FREE_REVISIONS} free rounds`} of changes.`, tag: "Free" },
  { title: "Ready by the end of February", body: `All ${TOTAL_BUILDS} websites are designed and built by then.`, tag: "2027" },
  {
    title: "Optional aftercare",
    body: `Want us to look after it? Hosting, maintenance and unlimited changes each month for £${PLAN_MONTHLY}, with no minimum term.`,
    tag: `£${PLAN_MONTHLY}/mo`,
  },
];

const FAQS = [
  {
    q: "Is it really free?",
    a: `Yes. The design and build cost nothing, and it's free to apply. You pay for your own domain name, and for hosting if you don't take our optional £${PLAN_MONTHLY} a month plan.`,
  },
  {
    q: "What's included?",
    a: `A website of up to ${MAX_PAGES} pages, designed and built for you, with ${FREE_REVISIONS === 1 ? "one free round" : `${FREE_REVISIONS} free rounds`} of changes. Paid extras, such as paid plugins or stock photos, aren't included.`,
  },
  {
    q: "What if I don't want the monthly plan?",
    a: "That's fine. The website's still yours, and we'll send you the files to host wherever you like.",
  },
  { q: "How do you pick the winners?", a: `At random, from every business that finishes the form before applications close. Your answers don't affect your chances.` },
  { q: "Who can apply?", a: `Any business in ${AREAS_TEXT}, whatever its size or trade.` },
  { q: "Do I need a website already?", a: "No. We can build you one from scratch or rebuild the one you have." },
  { q: "When will I hear back?", a: `Applications close ${CLOSES}. We draw the ${TOTAL_BUILDS} winners and contact them by ${DRAWN_BY}. Winners have ${REPLY_DAYS} days to reply before we draw someone else.` },
  { q: "When will my website be ready?", a: `By ${BUILT_BY}. We'll give you a date to send us your logo, photos and wording, and you'll need to meet it to keep your place.` },
];

/* ---------------------------------------------------------------- Styles */

const eyebrow = "font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3";
const h2 = "mt-3 text-balance text-[clamp(2rem,5.6vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.05em] text-ink";
const wrap = "mx-auto max-w-6xl px-5 sm:px-8";

function R({ as: Tag = "div", delay = 0, light = false, className = "", children }: { as?: "div" | "li"; delay?: number; light?: boolean; className?: string; children: ReactNode }) {
  return (
    <Tag data-light={light || undefined} className={`bf-reveal ${light ? "fw-light" : ""} ${className}`} style={delay ? ({ "--bf-d": `${delay}s` } as CSSProperties) : undefined}>
      {children}
    </Tag>
  );
}

function CtaButton({ tone = "dark", id, className = "" }: { tone?: "dark" | "silver"; id?: string; className?: string }) {
  const look =
    tone === "dark"
      ? "bg-carbon text-ivory shadow-[0_1px_0_rgba(255,255,255,0.08)_inset,0_14px_34px_-14px_rgba(10,10,12,0.7)]"
      : "bf-btn--silver";
  return (
    <a
      id={id}
      href="#apply"
      className={`bf-btn group inline-flex min-h-[3.4rem] items-center justify-center gap-2.5 rounded-full px-7 py-4 text-base font-semibold transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${look} ${className}`}
    >
      Apply for a free website
      <RollArrow />
    </a>
  );
}

function Header({ open }: { open: boolean }) {
  return (
    <header className={`${wrap} flex items-center justify-between pt-5 sm:pt-7`}>
      <Link href="/" prefetch={false} className="fw-logo inline-flex min-h-11 items-center gap-2.5">
        <LogoMark className="h-7 w-7" />
        <span className="text-lg font-semibold tracking-[-0.03em] text-ink">Integrate</span>
      </Link>
      {open ? (
        <a
          href="#apply"
          className="fw-apply-now inline-flex min-h-10 items-center rounded-full border border-line-2 bg-card/70 px-4 text-[0.88rem] font-medium text-ink"
        >
          Apply now
        </a>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className={`${wrap} pb-28 pt-8 text-center lg:pb-12`}>
      <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5">
        <a href={TERMS_PATH} className="inline-block py-2.5 text-[0.78rem] text-ink-3 transition-colors duration-300 hover:text-ink sm:py-1">
          Offer terms
        </a>
        {LEGAL_DOCS.map((doc) => (
          <a key={doc.slug} href={`/legal/${doc.slug}`} className="inline-block py-2.5 text-[0.78rem] text-ink-3 transition-colors duration-300 hover:text-ink sm:py-1">
            {doc.label}
          </a>
        ))}
        <CookieSettingsLink className="inline-block py-2.5 text-[0.78rem] text-ink-3 transition-colors duration-300 hover:text-ink sm:py-1" />
      </nav>
      <p className="mt-3 font-mono text-[0.7rem] text-ink-3">© 2026 Integrate AI Solutions Limited · 98 Standishgate, Wigan</p>
    </footer>
  );
}

/* -------------------------------------------------------------- Sections */

function KeyFacts() {
  const rows = [
    { k: "Free builds", v: String(TOTAL_BUILDS) },
    { k: "Applications close", v: CLOSES },
    { k: "Sites built by", v: "End of February" },
  ];
  return (
    <div data-light className="fw-light fw-light--dark fw-tilt relative rounded-[1.75rem] bg-carbon p-6 text-ivory shadow-[0_1px_0_rgba(255,255,255,0.07)_inset,0_24px_50px_-20px_rgba(10,10,12,0.55)] sm:p-8">
      <span className="silver-sheen !absolute inset-x-7 top-0 h-px opacity-60" aria-hidden="true" />
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-halo">27 for 2027</p>
      <p className="fw-27 mt-3 font-mono text-[clamp(5rem,18vw,8.5rem)] font-medium leading-[0.85] tracking-[-0.07em]" aria-hidden="true">
        {TOTAL_BUILDS}
      </p>
      <dl className="mt-6 divide-y divide-graphite border-t border-graphite">
        {rows.map((r) => (
          <div key={r.k} className="flex items-baseline justify-between gap-4 py-3">
            <dt className="text-[0.92rem] text-mist">{r.k}</dt>
            <dd className="font-mono text-[0.98rem]">{r.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-[0.85rem] leading-relaxed text-mist">Open to {AREAS.join(", ").replace(/, (?=[^,]*$)/, " and ")}.</p>
    </div>
  );
}

function Hero() {
  return (
    <section aria-labelledby="hero-title" className={`${wrap} pb-16 pt-8 sm:pt-12 lg:pb-24 lg:pt-14`}>
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
        <div>
          <p className={eyebrow}>27 for 2027</p>
          <h1 id="hero-title" className="mt-4 text-balance text-[clamp(2.4rem,7.6vw,4.6rem)] font-bold leading-[0.95] tracking-[-0.05em] text-ink">
            {TOTAL_BUILDS} local businesses. <span className="bf-em">A new website, free.</span>
          </h1>
          <p className="mt-6 max-w-[48ch] text-[1.08rem] leading-relaxed text-ink-2">
            To start 2027, we&apos;re designing and building {TOTAL_BUILDS} businesses in {AREAS_TEXT} a brand new website, at no cost. Applications close {CLOSES}.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <CtaButton id="hero-cta" />
            <a
              href="#how"
              className="inline-flex min-h-11 items-center justify-center text-[0.98rem] font-medium text-ink sm:justify-start"
            >
              <span className="fw-link">How it works</span>
            </a>
          </div>
          <p className="mt-6 max-w-[58ch] text-[0.84rem] leading-relaxed text-ink-3">
            Up to {MAX_PAGES} pages. Winners are picked at random. You pay for your domain, and for hosting unless you take the optional £{PLAN_MONTHLY} a month plan.{" "}
            <a href={TERMS_PATH} className="underline underline-offset-2 transition-colors hover:text-ink">
              Offer terms
            </a>
          </p>
        </div>
        {/* The video comes before the key facts on a phone, and runs full width below both on desktop. */}
        <div className="lg:order-last lg:col-span-2">
          <OfferVideo
            src="/media/free-website/27-for-2027.mp4"
            poster="/media/free-website/27-for-2027-poster.jpg"
            label="Jack and Jakub explain 27 for 2027"
            length="0:43"
          />
        </div>
        <KeyFacts />
      </div>
    </section>
  );
}

/** Outlets that have run the story. Each card opens the article. */
function Press() {
  return (
    <section id="press" aria-labelledby="press-title" className={`${wrap} pb-8 lg:pb-12`}>
      <h2 id="press-title" className={eyebrow}>
        As seen in
      </h2>
      <ul className="mt-4 grid gap-4 md:grid-cols-2">
        {PRESS.map((p, i) => (
          <R as="li" key={p.url} delay={0.06 * i}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              data-light
              className="fw-light group block h-full rounded-[1.4rem] border border-line bg-card p-6 shadow-lift transition-transform duration-300 hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-7"
            >
              <p className="text-[1.4rem] font-bold tracking-[-0.035em] text-ink">{p.outlet}</p>
              <p className="mt-2 leading-relaxed text-ink-2">{p.headline}</p>
              <p className="mt-4 font-mono text-[0.72rem] text-ink-3 transition-colors group-hover:text-ink">
                Read the story <RollArrow char="↗" up />
                <span className="sr-only">(opens in a new tab)</span>
              </p>
            </a>
          </R>
        ))}
      </ul>
    </section>
  );
}

function WhatYouGet() {
  return (
    <section id="included" aria-labelledby="included-title" className={`${wrap} py-16 lg:py-20`}>
      <R className="max-w-2xl">
        <p className={eyebrow}>What you get</p>
        <h2 id="included-title" className={h2}>
          A proper website, <span className="bf-em">on us.</span>
        </h2>
      </R>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {GET.map((g, i) => (
          <R key={g.title} light delay={0.06 * i} className="flex flex-col rounded-[1.4rem] border border-line bg-card p-6 shadow-lift sm:p-7">
            <span className="self-start rounded-full bg-carbon px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-ivory">{g.tag}</span>
            <h3 className="mt-6 text-[1.4rem] font-bold tracking-[-0.035em] text-ink">{g.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-2">{g.body}</p>
          </R>
        ))}
      </div>
    </section>
  );
}

/** Real client sites: most from the homepage's PROOF list, plus newer builds not on the homepage yet. */
type WorkItem = (typeof PROOF.clients)[number];
const EXTRA_WORK: WorkItem[] = [
  {
    name: "Prestige Cheshire Detailing",
    industry: "Mobile car detailing",
    built: "Web design",
    url: "https://prestigecheshiredetailing.com/",
    host: "prestigecheshiredetailing.com",
    img: "/media/proof/prestige-cheshire-detailing.webp",
  },
  {
    name: "Accident Care",
    industry: "Non-fault accident claims",
    built: "Web design",
    url: "https://accident-care.co.uk/",
    host: "accident-care.co.uk",
    img: "/media/proof/accident-care.webp",
  },
];
const WORK_ORDER = ["Prestige Cheshire Detailing", "Accident Care", "A La Parrilla", "FV Joinery", "Polished Insurance", "Allied Insurance", "CloudKicks", "PoundMart", "FunSmile"];
const WORK = WORK_ORDER.map((n) => [...EXTRA_WORK, ...PROOF.clients].find((c) => c.name === n)).filter((c): c is WorkItem => !!c);

function OurWork() {
  return (
    <section id="work" aria-labelledby="work-title" className={`${wrap} py-16 lg:py-20`}>
      <R className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className={eyebrow}>Our work</p>
          <h2 id="work-title" className={h2}>
            Websites we&apos;ve <span className="bf-em">already built.</span>
          </h2>
          <p className="mt-5 max-w-[50ch] leading-relaxed text-ink-2">Real sites for real businesses. Each one opens the live site.</p>
        </div>
        <Link
          href="/web-design"
          prefetch={false}
          className="inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-ink lg:self-auto"
        >
          <span className="fw-link">See our web design</span>
          <RollArrow />
        </Link>
      </R>
      <ul className="fw-work mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {WORK.map((c, i) => (
          <R as="li" key={c.name} delay={0.05 * (i % 3)} className={WORK.length % 3 === 1 && i === WORK.length - 1 ? "lg:col-start-2" : ""}>
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              data-light
              className="fw-light group block h-full rounded-[1.4rem] border border-line bg-card p-2.5 shadow-lift hover:-translate-y-1 hover:shadow-float motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div data-light className="relative aspect-[16/10] overflow-hidden rounded-[1.05rem] bg-paper-2">
                <Image
                  src={c.img}
                  alt={`The ${c.name} website, built by Integrate`}
                  fill
                  sizes="(min-width: 1024px) 22rem, (min-width: 640px) 45vw, 90vw"
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <span aria-hidden="true" className="fw-visit whitespace-nowrap rounded-full bg-carbon px-4 py-2.5 text-[0.84rem] font-medium text-ivory shadow-lg">
                  Visit site
                </span>
              </div>
              <div className="px-2.5 pb-2 pt-4">
                <p className="text-[1.1rem] font-semibold tracking-[-0.025em] text-ink">{c.name}</p>
                <p className="mt-0.5 text-[0.88rem] text-ink-3">
                  {c.industry} · {c.built}
                </p>
                <p className="mt-2.5 font-mono text-[0.72rem] text-ink-3 transition-colors group-hover:text-ink">
                  {c.host} <RollArrow char="↗" up />
                  <span className="sr-only">(opens in a new tab)</span>
                </p>
              </div>
            </a>
          </R>
        ))}
      </ul>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className={`${wrap} scroll-mt-16 py-16 lg:py-20`}>
      <R className="max-w-2xl">
        <p className={eyebrow}>How it works</p>
        <h2 id="how-title" className={h2}>
          Three steps. <span className="bf-em">No catch.</span>
        </h2>
      </R>
      <ol className="mt-10 grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <R as="li" light key={s.n} delay={0.06 * i} className="rounded-[1.4rem] border border-line bg-card p-6 shadow-lift sm:p-7">
            <span className="font-mono text-[0.72rem] tracking-[0.14em] text-ink-3">{s.n}</span>
            <p className="mt-5 text-[1.2rem] font-semibold leading-snug tracking-[-0.02em] text-ink sm:mt-8">{s.title}</p>
            <p className="mt-1 leading-relaxed text-ink-2">{s.body}</p>
          </R>
        ))}
      </ol>
    </section>
  );
}

function Apply() {
  return (
    <section id="apply" aria-labelledby="apply-title" className={`${wrap} scroll-mt-16 py-16 lg:scroll-mt-4 lg:py-20`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
        <div className="lg:pt-4">
          <p className={eyebrow}>Apply</p>
          <h2 id="apply-title" className={h2}>
            Apply for your <span className="bf-em">free website.</span>
          </h2>
          <p className="mt-5 max-w-[44ch] leading-relaxed text-ink-2">
            Tell us about your business. Applications close {CLOSES} and we draw the {TOTAL_BUILDS} winners at random by {DRAWN_BY}.
          </p>
        </div>
        <ApplyForm />
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section id="about" aria-labelledby="about-title" className="px-3 py-8 sm:px-5">
      <div data-light className="fw-light fw-light--dark fw-light--wide mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-carbon px-5 py-14 text-ivory sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2 lg:items-end lg:gap-12">
          <R>
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-halo">Who we are</p>
            <h2 id="about-title" className="mt-3 text-balance text-[clamp(2rem,5.6vw,3.5rem)] font-bold leading-[0.98] tracking-[-0.05em]">
              Two 21-year-olds <span className="bf-em">from Wigan.</span>
            </h2>
          </R>
          <R delay={0.06}>
            <p className="max-w-[50ch] leading-relaxed text-mist">
              We&apos;re Jack Lindley and Jakub Wawrzyniak. We helped build the webchat bot system at AJ Bell, left in 2025 to run our own businesses, and opened
              Integrate&apos;s office on Standishgate in Wigan in November 2026. 27 for 2027 is our way of giving something back to the area we&apos;re building in.
            </p>
          </R>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className={`${wrap} py-16 lg:py-24`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <R className="self-start lg:sticky lg:top-8">
          <p className={eyebrow}>Questions</p>
          <h2 id="faq-title" className={h2}>
            Before you <span className="bf-em">apply.</span>
          </h2>
          <p className="mt-5 max-w-[40ch] leading-relaxed text-ink-2">
            Anything else, email{" "}
            <a href="mailto:sales@integrate-tech.co.uk" className="fw-link transition-colors hover:text-ink">
              sales@integrate-tech.co.uk
            </a>
            .
          </p>
        </R>
        <R delay={0.08}>
          <div className="fw-faq divide-y divide-line border-y border-line">
            {FAQS.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[1.04rem] font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink-3 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-5 pr-10 leading-relaxed text-ink-2">{f.a}</p>
              </details>
            ))}
          </div>
        </R>
      </div>
    </section>
  );
}

function FinalBand() {
  return (
    <section id="final-cta" aria-labelledby="final-title" className="px-3 pb-8 pt-4 sm:px-5">
      <div data-light className="fw-light fw-light--dark fw-light--wide mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-carbon px-6 py-16 text-center text-ivory sm:py-20">
        <R>
          <h2 id="final-title" className="mx-auto max-w-[16ch] text-balance text-[clamp(2.2rem,6.6vw,4.2rem)] font-bold leading-[0.96] tracking-[-0.05em]">
            {TOTAL_BUILDS} free websites. <span className="bf-em">Closes {CLOSES}.</span>
          </h2>
          <CtaButton tone="silver" className="mt-8" />
        </R>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- Pages */

function OpenPage() {
  return (
    <>
      <Header open />
      <main id="main" className="overflow-x-clip">
        <Hero />
        <Press />
        <WhatYouGet />
        <OurWork />
        <HowItWorks />
        <Apply />
        <WhoWeAre />
        <Faq />
        <FinalBand />
      </main>
      <SiteFooter />
      <RevealObserver />
      <PointerLight />
      <StickyCta
        href="#apply"
        label="Apply for a free website"
        note={`· closes ${CLOSES}`}
        watch={["hero-cta", "apply", "final-cta"]}
        buttonClassName="bg-carbon text-ivory"
        noteClassName="text-ivory/60"
      />
    </>
  );
}

function ClosedPage() {
  return (
    <>
      <Header open={false} />
      <main id="main" className={`${wrap} pb-16 pt-16 sm:pt-24 lg:pb-24`}>
        <div className="mx-auto max-w-2xl rounded-[1.75rem] border border-line bg-card px-6 py-12 text-center shadow-lift sm:px-12 sm:py-16">
          <p className={eyebrow}>27 for 2027</p>
          <h1 className="mt-4 text-balance text-[clamp(2.1rem,6vw,3.4rem)] font-bold leading-[0.98] tracking-[-0.05em] text-ink">
            Applications have <span className="bf-em">closed.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-[42ch] leading-relaxed text-ink-2">
            Thanks to everyone who applied. If you&apos;d still like a new website, get in touch and we&apos;ll talk it through.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex min-h-[3.4rem] items-center justify-center rounded-full bg-carbon px-7 py-4 text-base font-semibold text-ivory transition-transform duration-300 hover:-translate-y-0.5"
          >
            Get in touch
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export default function FreeWebsitePage() {
  const open = applyState(Date.now()) === "open";
  return <div className={frauncesItalic.variable}>{open ? <OpenPage /> : <ClosedPage />}</div>;
}
