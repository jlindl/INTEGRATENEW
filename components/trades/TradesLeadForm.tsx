"use client";

/**
 * TradesLeadForm: the /trades landing page's own lead form, for people
 * arriving from the Meta ads.
 *
 * Step 1 is the contact details: business name, name, mobile, email and
 * website (optional). Sending it saves the lead in GoHighLevel straight away
 * (/api/book-call), so nobody is lost to the questions that follow. Step 2 asks
 * five tap questions (what they do, job value, turnover, team, where jobs come
 * from) that go onto the same GHL contact (/api/trades-answers) so Jakzwite HQ
 * can score the lead against the ideal client. All five are needed. Step 3
 * shows the GHL booking calendar to good fits only (isGoodFit); everyone else
 * is told we'll call them, and we still do.
 *
 * Fields carry autocomplete hints so phones and browsers can fill them in.
 * Inputs are 16px so iOS doesn't zoom on focus. The "Quote engine" tag marks
 * the offer, and any UTM tags from the ad link go in the note so you can see
 * which ad a lead came from.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { track as vercelTrack } from "@vercel/analytics";
import { track } from "@/lib/gtag";
import { metaServerContext, metaSetUserData, metaTrack, newMetaEventId } from "@/lib/metaPixel";
import { isGoodFitFor, questionsFor, type Answers, type Funnel } from "@/lib/leadQuestions";

/**
 * What changes between the landing pages that use this form: /trades (The 90 Day Quote Engine)
 * and /ecommerce (the ecommerce offer). Everything else is the same form.
 */
export type LeadFormConfig = {
  funnel: Funnel;
  source: string;
  offerTag: string;
  industry: string;
  primaryFocus: string;
  /** The Vercel custom event name, so HQ charts each form's drop-off on its own. */
  formEvent: string;
  /** The GA form name. */
  formName: string;
  heading: string;
  subheading: string;
  questionsHeading: string;
  /** Shown above the calendar to good fits. */
  bookingBlurb: string;
};

export const TRADES_FORM: LeadFormConfig = {
  funnel: "trades",
  source: "Meta ads: trades landing page",
  offerTag: "Quote engine",
  industry: "Kitchens and bathrooms",
  primaryFocus: "Lead generation",
  formEvent: "Trades form",
  formName: "trades_lead",
  heading: "Get more jobs booked in",
  subheading: "For kitchen and bathroom fitters. Your details, then five quick taps.",
  questionsHeading: "So I can come prepared",
  bookingBlurb: "About 30 minutes on Google Meet to see how we'd get you booked quotes.",
};

export const ECOMMERCE_FORM: LeadFormConfig = {
  funnel: "ecommerce",
  source: "Meta ads: ecommerce landing page",
  offerTag: "Ecommerce",
  industry: "Ecommerce",
  primaryFocus: "Ecommerce website, SEO and content",
  formEvent: "Ecommerce form",
  formName: "ecommerce_lead",
  heading: "Get a store that sells",
  subheading: "For online stores. Your details, then five quick taps.",
  questionsHeading: "So I can come prepared",
  bookingBlurb: "About 30 minutes on Google Meet to look at your store and what we'd build.",
};
/*
 * The offer tag marks which offer the lead is on: Jakzwite HQ values the deal by it, and a GHL
 * workflow starts on it (texts, then puts a deal in Sales Pipeline, New Lead): "Trades lead:
 * instant thank-you SMS + email" on Quote engine, "Ecommerce lead: instant thank you" on Ecommerce.
 */
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

/** The number Jack calls trades leads from, so they know to pick up. */
const CALL_FROM = "07710206066";

/**
 * The GHL "Integrate AI meeting" calendar's booking page: the sales call. Set
 * it in GHL to offer the next 3 working days plus a few weekend slots, a few
 * slots a day (the "Ad lead call slots" schedule). NEXT_PUBLIC_TRADES_BOOKING_URL overrides it; set it to
 * "off" for no booking step.
 */
const BOOKING_ENV = process.env.NEXT_PUBLIC_TRADES_BOOKING_URL?.trim();
const BOOKING_URL = BOOKING_ENV === "off" ? "" : BOOKING_ENV || "https://api.leadconnectorhq.com/widget/bookings/integrate-ai-meeting";
type Contact = { business: string; name: string; phone: string; email: string; website: string };
type Status = "idle" | "submitting" | "questions" | "saving" | "success" | "error";

/** Loose on format, strict on "is there actually a number here". */
const isPhone = (v: string) => (v.match(/\d/g) || []).length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/* Step headings take focus only so screen readers announce the new step. The
   global :focus-visible ring is unlayered CSS and beats Tailwind's
   outline-none, so the ring is switched off inline. */
const NO_OUTLINE = { outline: "none" } as const;

const label = "mb-1 block text-[0.82rem] font-medium text-ink-2 sm:mb-1.5";
const field =
  "w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base sm:py-3 text-ink placeholder:text-ink-3/70 transition-colors duration-200 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

function FieldError({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 text-[0.8rem] text-[#8a3b23]">{children}</p>;
}

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

/**
 * Each step of the form as a Vercel custom event, so Jakzwite HQ can show where people drop out.
 * The number keeps the steps in order on the HQ chart.
 */
function formStep(event: string, step: "1 Started" | "2 Details sent" | "3 Questions answered" | "4 Booking shown") {
  try {
    vercelTrack(event, { step });
  } catch {
    // Analytics must never break the form.
  }
}

export function TradesLeadForm({ config = TRADES_FORM }: { config?: LeadFormConfig } = {}) {
  const QUESTIONS = questionsFor(config.funnel);
  const SOURCE = config.source;
  const [contact, setContact] = useState<Contact>({ business: "", name: "", phone: "", email: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [answers, setAnswers] = useState<Answers>({});
  const answersToken = useRef<string | null>(null);

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const utm = useRef<string[]>([]);
  const started = useRef(false);

  // Keep the ad's UTM tags so the lead note says which ad it came from.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utm.current = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)}`);
    if (params.get("fbclid")) utm.current.push("from a Facebook or Instagram click");
  }, []);

  // After a successful send, move focus to the thank-you heading (for screen
  // readers and keyboards) and keep the card in view on phones.
  useEffect(() => {
    if (status !== "success" && status !== "questions") return;
    headingRef.current?.focus({ preventScroll: true });
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [status]);

  const set = (key: keyof Contact, value: string) => {
    if (!started.current) {
      started.current = true;
      track("form_start", { form: config.formName });
      formStep(config.formEvent, "1 Started");
    }
    setContact((c) => ({ ...c, [key]: value }));
  };

  const valid = !!contact.business.trim() && !!contact.name.trim() && isPhone(contact.phone) && isEmail(contact.email);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!valid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setStatus("submitting");
    setError(null);

    const name = contact.name.trim().replace(/\s+/g, " ");
    const [firstName, ...rest] = name.split(" ");
    const website = contact.website.trim();
    const message = [
      `Business: ${contact.business.trim()}`,
      website ? `Website: ${website}` : "",
      utm.current.length ? `Ad: ${utm.current.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const metaEventId = newMetaEventId();

    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meta: metaServerContext(metaEventId, { leadWithoutCookies: true }),
          name,
          firstName,
          lastName: rest.join(" ") || undefined,
          company: contact.business.trim(),
          phone: contact.phone.trim(),
          email: contact.email.trim(),
          website: website || undefined,
          industry: config.industry,
          offerTag: config.offerTag,
          primaryFocus: config.primaryFocus,
          message,
          source: SOURCE,
          company_website: honeypotRef.current?.value ?? "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      track("generate_lead", { form: config.formName, source: SOURCE });
      formStep(config.formEvent, "2 Details sent");
      // Browser copy of the Lead the ads optimise for (only if cookies were accepted).
      // The server sends it either way unless cookies were rejected; the shared
      // event id stops Meta counting it twice.
      metaSetUserData({ phone: contact.phone, email: contact.email.trim(), firstName, lastName: rest.join(" ") });
      metaTrack("Lead", { content_name: SOURCE, content_category: config.industry }, metaEventId);
      answersToken.current = typeof json.answersToken === "string" ? json.answersToken : null;
      setStatus(answersToken.current ? "questions" : "success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  async function saveAnswers() {
    if (status === "saving" || !allAnswered) return;
    const given = Object.keys(answers).length;
    setStatus("saving");
    try {
      if (!answersToken.current) throw new Error("no answers token");
      const res = await fetch("/api/trades-answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answersToken: answersToken.current, answers, funnel: config.funnel }),
      });
      if (!res.ok) throw new Error(`answers not saved (${res.status})`);
    } catch (err) {
      // The lead is already saved and we call everyone, so carry on either way.
      console.warn(`[${config.formName}]`, err instanceof Error ? err.message : err);
    }
    track("lead_questions", { form: config.formName, answered: given });
    formStep(config.formEvent, "3 Questions answered");
    setStatus("success");
  }

  const firstName = contact.name.trim().split(/\s+/)[0];
  const allAnswered = QUESTIONS.every((q) => answers[q.key]);
  // Only good fits see the calendar. Everyone else gets a call, which can requalify them.
  const showBooking = !!BOOKING_URL && isGoodFitFor(config.funnel, answers);
  // Pre-fill the booking form with what they've already typed.
  const bookingSrc = (() => {
    if (!BOOKING_URL) return "";
    const u = new URL(BOOKING_URL);
    const [first, ...last] = contact.name.trim().split(/\s+/);
    if (first) u.searchParams.set("first_name", first);
    if (last.length) u.searchParams.set("last_name", last.join(" "));
    if (contact.phone.trim()) u.searchParams.set("phone", contact.phone.trim());
    if (contact.email.trim()) u.searchParams.set("email", contact.email.trim());
    return u.toString();
  })();

  const bookingCounted = useRef(false);
  useEffect(() => {
    if (status !== "success" || !showBooking || bookingCounted.current) return;
    bookingCounted.current = true;
    formStep(config.formEvent, "4 Booking shown");
  }, [status, showBooking]);

  return (
    <div
      ref={cardRef}
      className="scroll-mt-4 rounded-[1.4rem] border border-line bg-card p-4 shadow-[0_40px_90px_-50px_rgba(27,26,22,0.45),0_2px_6px_-2px_rgba(27,26,22,0.06)] sm:p-7"
    >
      {status === "questions" || status === "saving" ? (
        <div>
          <p className="text-[0.82rem] font-medium text-ink-3">Got your details{firstName ? `, ${firstName}` : ""}. Last bit, five taps.</p>
          <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned mt-1 text-[1.3rem] font-medium leading-tight text-ink sm:text-[1.45rem]">
            {config.questionsHeading}
          </h3>
          <div className="mt-4 grid gap-4">
            {QUESTIONS.map((q) => (
              <fieldset key={q.key}>
                <legend className={label}>{q.label}</legend>
                <div className="flex flex-wrap gap-1.5">
                  {q.options.map((o) => {
                    const on = answers[q.key] === o;
                    return (
                      <button
                        key={o}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setAnswers((a) => ({ ...a, [q.key]: o }))}
                        className={`min-h-[2.6rem] rounded-full border px-3.5 py-2 text-[0.9rem] transition-colors duration-200 ${on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink"}`}
                      >
                        {o}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              onClick={() => saveAnswers()}
              disabled={status === "saving" || !allAnswered}
              className="group mt-1 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-medium text-paper transition-colors duration-300 hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-50"
            >
              {status === "saving" ? "Saving…" : "Done"}
              {status !== "saving" && (
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              )}
            </button>
            {!allAnswered ? (
              <p className="-mt-1 text-center text-[0.85rem] text-ink-3">
                {QUESTIONS.length - QUESTIONS.filter((q) => answers[q.key]).length} to go. Tap an answer for each question.
              </p>
            ) : null}
          </div>
        </div>
      ) : status === "success" ? (
        <div role="status" aria-live="polite">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper">
            <Check className="h-5 w-5" />
          </span>
          <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned mt-5 text-[1.6rem] font-medium leading-tight text-ink">
            {showBooking ? "Pick a time for your call" : `Thanks${firstName ? `, ${firstName}` : ""}. We'll be in touch.`}
          </h3>
          {showBooking ? (
            <>
              <p className="mt-3 leading-relaxed text-ink-2">
                {config.bookingBlurb} Or leave it and we&apos;ll call you from{" "}
                <span className="whitespace-nowrap font-medium text-ink">{CALL_FROM}</span>.
              </p>
              <iframe
                src={bookingSrc}
                title="Book a call with Jack"
                loading="lazy"
                className="mt-4 h-[780px] w-full rounded-xl border border-line bg-white sm:h-[660px]"
              />
            </>
          ) : (
            <p className="mt-3 leading-relaxed text-ink-2">
              We&apos;ll call you on <span className="font-medium text-ink">{contact.phone.trim()}</span> from{" "}
              <span className="whitespace-nowrap font-medium text-ink">{CALL_FROM}</span>, so save it if you like.
            </p>
          )}
          <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-3">Jack and Jakub, Integrate</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          {/* Honeypot: hidden from people, filled in by bots. */}
          <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
            <label>
              Company website
              <input ref={honeypotRef} type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <h3 className="font-display-tuned text-[1.3rem] font-medium leading-tight text-ink sm:text-[1.45rem]">{config.heading}</h3>
          <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-3">{config.subheading}</p>

          <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-3.5">
            <div>
              <label htmlFor="tl-business" className={label}>Business name</label>
              <input id="tl-business" name="organization" className={field} autoComplete="organization" enterKeyHint="next" value={contact.business} onChange={(e) => set("business", e.target.value)} />
              {showErrors && !contact.business.trim() && <FieldError>Please enter your business name.</FieldError>}
            </div>
            <div>
              <label htmlFor="tl-name" className={label}>Your name</label>
              <input id="tl-name" name="name" className={field} autoComplete="name" enterKeyHint="next" value={contact.name} onChange={(e) => set("name", e.target.value)} />
              {showErrors && !contact.name.trim() && <FieldError>Please enter your name.</FieldError>}
            </div>
            <div>
              <label htmlFor="tl-phone" className={label}>Mobile number</label>
              <input id="tl-phone" name="tel" type="tel" inputMode="tel" className={field} autoComplete="tel" enterKeyHint="next" value={contact.phone} onChange={(e) => set("phone", e.target.value)} />
              {showErrors && !isPhone(contact.phone) && <FieldError>Please enter a number we can call you on.</FieldError>}
            </div>
            <div>
              <label htmlFor="tl-email" className={label}>Email</label>
              <input id="tl-email" name="email" type="email" inputMode="email" className={field} autoComplete="email" enterKeyHint="next" value={contact.email} onChange={(e) => set("email", e.target.value)} />
              {showErrors && !isEmail(contact.email) && <FieldError>Please enter your email.</FieldError>}
            </div>
            <div>
              <label htmlFor="tl-website" className={label}>Website <span className="font-normal text-ink-3">(if you have one)</span></label>
              <input id="tl-website" name="url" type="url" inputMode="url" className={field} autoComplete="url" enterKeyHint="send" value={contact.website} onChange={(e) => set("website", e.target.value)} />
            </div>

            {status === "error" && error ? (
              <p className="rounded-xl border border-[#d9b4a6] bg-[#f6e9e2] px-4 py-3 text-sm text-[#8a3b23]" role="alert">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="group mt-1 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-medium text-paper transition-colors duration-300 hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? "Sending…" : "Send my details"}
              {status !== "submitting" && (
                <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              )}
            </button>
            <p className="flex flex-wrap items-center gap-x-1.5 text-[0.78rem] leading-relaxed text-ink-3">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="5" y="11" width="14" height="9" rx="2" />
                <path d="M8 11V8a4 4 0 0 1 8 0v3" />
              </svg>
              No obligation. Never shared.{" "}
              <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a>
            </p>
          </div>
        </form>
      )}
    </div>
  );
}
