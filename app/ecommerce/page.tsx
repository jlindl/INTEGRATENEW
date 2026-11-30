import type { Metadata } from "next";
import { StickyCta } from "@/components/trades/StickyCta";
import { ECOMMERCE_FORM, TradesLeadForm } from "@/components/trades/TradesLeadForm";
import { LogoMark } from "@/components/ui/LogoMark";
import { Reveal } from "@/components/ui/Reveal";
import { LEGAL_DOCS } from "@/lib/legalData";

/**
 * /ecommerce: the landing page for the Integrate Meta ads aimed at online stores (the ecommerce
 * offer from 30 Nov 2026: a custom Next.js site on Shopify, SEO and 30 stories a month, billed
 * monthly). Built like /trades to convert paid traffic: no nav, the form on the first screen,
 * everything below answering the questions people have before they hand over a number.
 *
 * The form is the /trades form with the ecommerce config: it tags the lead "Ecommerce" in GHL and
 * asks the five ecommerce questions; good fits (lib/leadQuestions.ts isGoodFitEcommerce) see the
 * calendar. No prices, results or testimonials here unless they are real and approved: the offer
 * has no results promise. Lean first version; add a video when there is one. noindex.
 */

export const metadata: Metadata = {
  title: "A custom store, SEO and fresh stories every month | Integrate",
  description: "For online stores: a custom built Next.js store with Shopify behind it, SEO every month, and 30 story creatives a month for Instagram and Facebook.",
  alternates: { canonical: "/ecommerce" },
  robots: { index: false, follow: true },
};

const WHAT = [
  { title: "A custom built store", text: "Designed for your brand and built in Next.js, with Shopify behind it for products, stock, checkout and orders. Selling on another platform? We move your products over." },
  { title: "SEO every month", text: "Search Console checked and fixed, pages tuned to what your buyers search for, and new content each month. A report on the 1st shows your visitors, searches and clicks." },
  { title: "30 stories a month", text: "Story creatives for Instagram and Facebook made from your products and offers, sent to you to approve, then scheduled through the month." },
];

const STEPS = [
  { title: "A quick call", text: "We look at your store, what you sell and where your sales come from now." },
  { title: "Your onboarding form", text: "Your store, products and brand, and the access we need. It saves as you go." },
  { title: "Design, then build", text: "You approve the homepage design first. Then we build the full store and test a real order through checkout." },
  { title: "Live, then every month", text: "Your new store goes live on your domain. Then the SEO, the stories and your report, every month." },
];

const FIT = ["You already sell online, on Shopify or another platform.", "Your store takes £5k a month or more online.", "You'd rather one team handled the site, the SEO and the content."];

const FAQS = [
  { q: "Do I need to be on Shopify already?", a: "No. If you sell on WooCommerce, Wix, Squarespace or something else, we move your products into Shopify, which runs checkout and orders behind your new site." },
  { q: "Can I still manage my products myself?", a: "Yes. Products, stock, prices and orders stay in your Shopify admin, so you manage them the way you do now." },
  { q: "Do I approve the stories before they go out?", a: "Yes. Each month's stories come to you to approve first. Nothing is posted until you have." },
  { q: "Do you guarantee sales or rankings?", a: "No. Nobody can honestly promise rankings. You get the build, the SEO work every month and the stories, plus a monthly report so you can see what's changing." },
  { q: "How much is it?", a: "It's a monthly fee. We'll go through it on the call once we've seen your store." },
  { q: "How long does the build take?", a: "It depends on how many products and pages you have. We'll give you a date on the call." },
];

const eyebrow = "font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink-3";
const italic = "italic text-silver [font-variation-settings:'opsz'_90,'SOFT'_40,'WONK'_0]";
const h2 = "font-display-tuned mt-3 text-[clamp(1.9rem,5.5vw,3rem)] font-medium leading-[1.05] text-ink";

const Tick = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`} aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

export default function EcommercePage() {
  return (
    <main id="main" className="relative overflow-x-clip">
      <div className="glow-accent pointer-events-none absolute inset-x-0 top-0 h-[60rem]" aria-hidden="true" />

      {/* First screen: what it is and the form (the form first on phones, so it's above the fold from the ad). */}
      <section aria-labelledby="hero-title" className="relative mx-auto max-w-6xl px-3 pb-12 pt-3 sm:px-8 sm:pt-8 lg:pb-16">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-12">
          <Reveal className="px-2 pt-4 sm:px-0 lg:pt-10">
            <a href="/" className="inline-flex items-center gap-2.5" aria-label="Integrate home page">
              <LogoMark className="h-7 w-7" />
              <span className="font-display-tuned text-lg font-medium text-ink">Integrate</span>
            </a>
            <p className={`${eyebrow} mt-8`}>For online stores</p>
            <h1 id="hero-title" className="font-display-tuned mt-4 text-[clamp(2.3rem,7vw,4rem)] font-medium leading-[1.03] tracking-[-0.01em] text-ink">
              A store built to sell, <span className={italic}>and kept working every month.</span>
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1.06rem] leading-relaxed text-ink-2 sm:text-[1.12rem]">
              We build your store on a custom Next.js front end with Shopify running products, checkout and orders, work on your SEO every month, and make 30 story creatives a month for Instagram and Facebook.
            </p>
            <ul className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-2">
              {["Products, checkout and orders run on Shopify", "You approve every design and story", "A report on the 1st of every month", "Billed monthly"].map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-[0.93rem] leading-snug text-ink-2">
                  <Tick className="mt-px text-ink" />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>
          <div id="get-started" className="order-first scroll-mt-4 lg:order-none lg:sticky lg:top-6">
            <TradesLeadForm config={ECOMMERCE_FORM} />
          </div>
        </div>
      </section>

      {/* What you get */}
      <section aria-labelledby="what" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className={eyebrow}>What you get</p>
          <h2 id="what" className={h2}>
            The store, the SEO <span className={italic}>and the content.</span>
          </h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {WHAT.map((w, i) => (
            <Reveal as="li" key={w.title} delay={0.06 * i} className="rounded-2xl border border-line bg-card p-5 sm:p-6">
              <h3 className="text-[1.08rem] font-medium text-ink">{w.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{w.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* How it works */}
      <section aria-labelledby="how" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal className="max-w-2xl">
          <p className={eyebrow}>How it works</p>
          <h2 id="how" className={h2}>
            From a call to <span className={italic}>your new store.</span>
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={0.06 * i} className="relative rounded-2xl border border-line bg-card p-5 sm:p-6">
              <span className="font-mono text-[0.72rem] tracking-[0.14em] text-ink-3">0{i + 1}</span>
              <h3 className="mt-3 text-[1.08rem] font-medium text-ink sm:mt-6">{s.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Who it's for */}
      <section aria-labelledby="fit" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <Reveal className="mx-auto max-w-2xl rounded-2xl border border-line bg-card p-6 sm:p-8">
          <h2 id="fit" className="font-display-tuned text-[1.45rem] font-medium text-ink">It&apos;s a good fit if…</h2>
          <ul className="mt-5 space-y-4">
            {FIT.map((f) => (
              <li key={f} className="flex gap-3 leading-relaxed text-ink-2">
                <Tick className="mt-1 text-[#2f9e6b]" />
                {f}
              </li>
            ))}
          </ul>
          <a href="#get-started" className="group mt-7 inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-medium text-paper transition-colors duration-300 hover:bg-accent-deep">
            Send my details
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </Reveal>
      </section>

      {/* FAQs */}
      <section aria-labelledby="faqs" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal className="self-start lg:sticky lg:top-8">
            <p className={eyebrow}>Questions</p>
            <h2 id="faqs" className={h2}>
              Before you <span className={italic}>send it.</span>
            </h2>
            <p className="mt-5 max-w-[40ch] leading-relaxed text-ink-2">Anything else, ask me when I get in touch. There&apos;s no obligation.</p>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="divide-y divide-line border-y border-line">
              {FAQS.map((f) => (
                <details key={f.q} className="group py-1">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[1.02rem] font-medium text-ink [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line text-ink-3 transition-transform duration-300 group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-5 pr-10 leading-relaxed text-ink-2">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-6xl px-5 pb-28 pt-8 text-center sm:px-8 lg:pb-12">
        <a href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-2 px-5 text-[0.9rem] font-medium text-ink transition-colors duration-300 hover:border-ink">
          <span aria-hidden="true">←</span> Visit the main Integrate website
        </a>
        <nav aria-label="Legal" className="mt-6 flex flex-wrap justify-center gap-x-5">
          {LEGAL_DOCS.map((doc) => (
            <a key={doc.slug} href={`/legal/${doc.slug}`} className="inline-block py-2.5 text-[0.75rem] text-ink-3 transition-colors duration-300 hover:text-ink sm:py-1">
              {doc.label}
            </a>
          ))}
        </nav>
        <p className="mt-3 font-mono text-[0.7rem] text-ink-3">© 2026 Integrate AI Solutions Limited</p>
      </footer>

      <StickyCta label="Send my details" note="· 4 quick details" />
    </main>
  );
}
