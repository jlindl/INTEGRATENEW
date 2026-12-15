"use client";

/**
 * TradesLeadForm: the /trades landing page's own lead form, for people
 * arriving from the Meta ads (also used by /ecommerce with ECOMMERCE_FORM).
 *
 * One question at a time, and every "Next" saves to GoHighLevel, so a lead who
 * stops halfway is still there:
 *
 *   1 Name       kept until the next step (GHL needs an email or phone to make a contact)
 *   2 Email      makes the contact (/api/book-call), tagged "<form> started"
 *   3 Business   companyName on the contact (/api/trades-answers)
 *   4 Mobile     phone, plus the offer tag that starts the GHL thank-you SMS +
 *                email workflow, plus the Lead to Meta
 *   5 Website    optional, can be skipped
 *   6 to 10      the five tap questions, each saved as a custom field as it's tapped
 *
 * Then good fits (isGoodFit) see the GHL booking calendar and everyone else is
 * told we'll call them, and we still do. Saves after the email step run in
 * order in the background, so the next question shows straight away; only the
 * email and mobile steps wait for GHL, because those are the ones that matter.
 *
 * Inputs are 16px so iOS doesn't zoom on focus. Any UTM tags from the ad link
 * go in a note so you can see which ad a lead came from.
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
  /** Put on the contact at the email step, so half-finished forms are easy to find in GHL. */
  startedTag: string;
  industry: string;
  primaryFocus: string;
  /** The Vercel custom event name, so HQ charts each form's drop-off on its own. */
  formEvent: string;
  /** The GA form name. */
  formName: string;
  heading: string;
  subheading: string;
  businessLabel: string;
  /** Shown above the calendar to good fits. */
  bookingBlurb: string;
};

export const TRADES_FORM: LeadFormConfig = {
  funnel: "trades",
  source: "Meta ads: trades landing page",
  offerTag: "Quote engine",
  startedTag: "Trades form started",
  industry: "Kitchens and bathrooms",
  primaryFocus: "Lead generation",
  formEvent: "Trades form",
  formName: "trades_lead",
  heading: "Get more jobs booked in",
  subheading: "For kitchen and bathroom fitters. A few quick questions.",
  businessLabel: "What's your business called?",
  bookingBlurb: "About 30 minutes on Google Meet to see how we'd get you booked quotes.",
};

export const ECOMMERCE_FORM: LeadFormConfig = {
  funnel: "ecommerce",
  source: "Meta ads: ecommerce landing page",
  offerTag: "Ecommerce",
  startedTag: "Ecommerce form started",
  industry: "Ecommerce",
  primaryFocus: "Ecommerce website, SEO and content",
  formEvent: "Ecommerce form",
  formName: "ecommerce_lead",
  heading: "Get a store that sells",
  subheading: "For online stores. A few quick questions.",
  businessLabel: "What's your store called?",
  bookingBlurb: "About 30 minutes on Google Meet to look at your store and what we'd build.",
};
/*
 * The offer tag marks which offer the lead is on: Jakzwite HQ values the deal by it, and a GHL
 * workflow starts on it (texts, then puts a deal in Sales Pipeline, New Lead): "Trades lead:
 * instant thank-you SMS + email" on Quote engine, "Ecommerce lead: instant thank you" on Ecommerce.
 * It goes on at the mobile step, when there's a number to text. /api/trades-answers sets the tag
 * from the funnel itself, so keep offerTag here in step with OFFER_TAG there.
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

type ContactKey = "name" | "email" | "business" | "phone" | "website";
type Contact = Record<ContactKey, string>;

type TextStep = {
  kind: "text";
  key: ContactKey;
  label: string;
  hint?: string;
  optional?: boolean;
  input: { type: string; inputMode?: "text" | "tel" | "email" | "url"; autoComplete: string; name: string; placeholder?: string };
  valid: (v: string) => boolean;
  error: string;
};
type ChoiceStep = { kind: "choice"; key: string; label: string; options: readonly string[] };
type Step = TextStep | ChoiceStep;

/** Loose on format, strict on "is there actually a number here". */
const isPhone = (v: string) => (v.match(/\d/g) || []).length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

function contactSteps(config: LeadFormConfig): TextStep[] {
  return [
    {
      kind: "text",
      key: "name",
      label: "First up, what's your name?",
      input: { type: "text", autoComplete: "name", name: "name" },
      valid: (v) => !!v.trim(),
      error: "Please enter your name.",
    },
    {
      kind: "text",
      key: "email",
      label: "What's your email?",
      input: { type: "email", inputMode: "email", autoComplete: "email", name: "email" },
      valid: isEmail,
      error: "Please enter your email.",
    },
    {
      kind: "text",
      key: "business",
      label: config.businessLabel,
      input: { type: "text", autoComplete: "organization", name: "organization" },
      valid: (v) => !!v.trim(),
      error: "Please enter your business name.",
    },
    {
      kind: "text",
      key: "phone",
      label: "Best mobile number to reach you on?",
      hint: `We'll call you from ${CALL_FROM}.`,
      input: { type: "tel", inputMode: "tel", autoComplete: "tel", name: "tel" },
      valid: isPhone,
      error: "Please enter a number we can call you on.",
    },
    {
      kind: "text",
      key: "website",
      label: "Got a website?",
      hint: "Skip this if you haven't.",
      optional: true,
      input: { type: "url", inputMode: "url", autoComplete: "url", name: "url", placeholder: "yourbusiness.co.uk" },
      valid: () => true,
      error: "",
    },
  ];
}

/* Step headings take focus only so screen readers announce the new step. The
   global :focus-visible ring is unlayered CSS and beats Tailwind's
   outline-none, so the ring is switched off inline. */
const NO_OUTLINE = { outline: "none" } as const;

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-ink-3/70 transition-colors duration-200 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";
const primaryBtn =
  "group inline-flex min-h-[3.25rem] w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-medium text-paper transition-colors duration-300 hover:bg-accent-deep disabled:cursor-not-allowed disabled:opacity-70";

function FieldError({ children }: { children: ReactNode }) {
  return <p className="mt-1.5 text-[0.8rem] text-[#8a3b23]">{children}</p>;
}

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

/**
 * Each stage of the form as a Vercel custom event, so Jakzwite HQ can show where people drop out.
 * The number keeps the stages in order on the HQ chart.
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
  const STEPS: Step[] = [...contactSteps(config), ...QUESTIONS.map((q): ChoiceStep => ({ kind: "choice", key: q.key, label: q.label, options: q.options }))];

  const [contact, setContact] = useState<Contact>({ name: "", email: "", business: "", phone: "", website: "" });
  const [answers, setAnswers] = useState<Answers>({});
  const [index, setIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);

  const answersToken = useRef<string | null>(null);
  /** Background saves run one after another, so a changed answer can't be overwritten by an older one. */
  const queue = useRef<Promise<unknown>>(Promise.resolve());
  /** Each value as last sent to GHL, so going back and pressing Next again doesn't resend it. */
  const sent = useRef<Partial<Record<string, string>>>({});
  const qualified = useRef(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const utm = useRef<string[]>([]);
  const started = useRef(false);
  const moved = useRef(false);

  // Keep the ad's UTM tags so the lead note says which ad it came from.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utm.current = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)}`);
    if (params.get("fbclid")) utm.current.push("from a Facebook or Instagram click");
  }, []);

  // On each new question (not on page load), focus it and keep the card in view on phones.
  useEffect(() => {
    if (!moved.current) return;
    const step = STEPS[index];
    if (done || step?.kind === "choice") headingRef.current?.focus({ preventScroll: true });
    else inputRef.current?.focus({ preventScroll: true });
    const top = cardRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) cardRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, done]);

  const begin = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form: config.formName });
    formStep(config.formEvent, "1 Started");
  };

  const go = (to: number) => {
    moved.current = true;
    setShowError(false);
    setError(null);
    setIndex(to);
  };

  const nameParts = () => {
    const [firstName, ...rest] = contact.name.trim().replace(/\s+/g, " ").split(" ");
    return { firstName, lastName: rest.join(" ") || undefined };
  };

  /** Send a partial update to the contact. Waits for GHL only when asked to. */
  function patch(body: Record<string, unknown>, wait = false): Promise<void> {
    const run = async () => {
      if (!answersToken.current) return;
      const res = await fetch("/api/trades-answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answersToken: answersToken.current, funnel: config.funnel, ...body }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
    };
    const p = queue.current.then(run, run);
    queue.current = p.catch((err) => console.warn(`[${config.formName}]`, err instanceof Error ? err.message : err));
    return wait ? p : Promise.resolve();
  }

  /** The email step: makes the contact in GHL and gets the token the later steps write with. */
  async function createContact() {
    const { firstName, lastName } = nameParts();
    const res = await fetch("/api/book-call", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: contact.name.trim().replace(/\s+/g, " "),
        firstName,
        lastName,
        email: contact.email.trim(),
        industry: config.industry,
        primaryFocus: config.primaryFocus,
        tags: ["book-a-call", config.startedTag],
        message: utm.current.length ? `Ad: ${utm.current.join(", ")}` : undefined,
        source: SOURCE,
        hp_check: honeypotRef.current?.value ?? "",
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
    answersToken.current = typeof json.answersToken === "string" ? json.answersToken : answersToken.current;
  }

  /** The mobile step: phone, offer tag (starts the thank-you SMS + email) and the Lead to Meta. */
  async function qualify() {
    const { firstName, lastName } = nameParts();
    const metaEventId = newMetaEventId();
    const meta = metaServerContext(metaEventId, { leadWithoutCookies: true });
    const phone = contact.phone.trim();
    if (answersToken.current) {
      await patch(
        {
          contact: { phone },
          qualify: true,
          meta,
          identity: { email: contact.email.trim(), firstName, lastName, source: SOURCE, industry: config.industry },
        },
        true,
      );
    } else {
      // No token means the site is sending leads through a GHL webhook rather than the
      // Contacts API: send the whole lead again with the offer tag, as the old form did.
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meta,
          name: contact.name.trim().replace(/\s+/g, " "),
          firstName,
          lastName,
          company: contact.business.trim(),
          phone,
          email: contact.email.trim(),
          industry: config.industry,
          offerTag: config.offerTag,
          primaryFocus: config.primaryFocus,
          message: [`Business: ${contact.business.trim()}`, utm.current.length ? `Ad: ${utm.current.join(", ")}` : ""].filter(Boolean).join("\n"),
          source: SOURCE,
          hp_check: honeypotRef.current?.value ?? "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
    }
    qualified.current = true;
    track("generate_lead", { form: config.formName, source: SOURCE });
    formStep(config.formEvent, "2 Details sent");
    // Browser copy of the Lead the ads optimise for (only if cookies were accepted).
    // The server sends it either way unless cookies were rejected; the shared
    // event id stops Meta counting it twice.
    metaSetUserData({ phone, email: contact.email.trim(), firstName, lastName: lastName ?? "" });
    metaTrack("Lead", { content_name: SOURCE, content_category: config.industry }, metaEventId);
  }

  async function nextText(e?: FormEvent) {
    e?.preventDefault();
    const step = STEPS[index];
    if (step.kind !== "text" || busy) return;
    const value = contact[step.key].trim();
    if (!step.valid(value)) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setError(null);
    const changed = sent.current[step.key] !== value;

    try {
      if (step.key === "email" && (changed || !answersToken.current)) {
        setBusy(true);
        await createContact();
      } else if (step.key === "phone" && (changed || !qualified.current)) {
        setBusy(true);
        await qualify();
      } else if (step.key === "business" && changed) {
        patch({ contact: { company: value } });
      } else if (step.key === "website" && changed && value) {
        patch({ contact: { website: value } });
      }
      sent.current[step.key] = value;
      go(index + 1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  function choose(key: string, option: string) {
    begin();
    const next = { ...answers, [key]: option };
    setAnswers(next);
    const last = index === STEPS.length - 1;
    patch({ answers: next, final: last });
    // A short beat so they see their tap land before the next question.
    window.setTimeout(() => {
      if (last) {
        track("lead_questions", { form: config.formName, answered: Object.keys(next).length });
        formStep(config.formEvent, "3 Questions answered");
        moved.current = true;
        setDone(true);
      } else {
        go(index + 1);
      }
    }, 220);
  }

  const { firstName } = nameParts();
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
    if (!done || !showBooking || bookingCounted.current) return;
    bookingCounted.current = true;
    formStep(config.formEvent, "4 Booking shown");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done, showBooking]);

  const step = STEPS[index];
  const progress = done ? 100 : Math.round((index / STEPS.length) * 100);

  return (
    <div
      ref={cardRef}
      className="scroll-mt-4 rounded-[1.4rem] border border-line bg-card p-4 shadow-[0_40px_90px_-50px_rgba(27,26,22,0.45),0_2px_6px_-2px_rgba(27,26,22,0.06)] sm:p-7"
    >
      {done ? (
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
        <div>
          {/* Honeypot: hidden from people, filled in by bots. */}
          <div aria-hidden="true" className="hidden">
            <label>
              Leave this empty
              <input ref={honeypotRef} type="text" name="hp_check" tabIndex={-1} autoComplete="off" data-1p-ignore data-bwignore data-lpignore="true" data-form-type="other" defaultValue="" />
            </label>
          </div>

          {index === 0 ? (
            <>
              <h3 className="font-display-tuned text-[1.3rem] font-medium leading-tight text-ink sm:text-[1.45rem]">{config.heading}</h3>
              <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-3">{config.subheading}</p>
            </>
          ) : null}

          <div className={index === 0 ? "mt-5" : ""}>
            <div className="flex items-center justify-between text-[0.78rem] text-ink-3">
              {index > 0 ? (
                <button type="button" onClick={() => go(index - 1)} disabled={busy} className="inline-flex items-center gap-1 rounded-full py-1 pr-2 hover:text-ink disabled:opacity-50">
                  <span aria-hidden="true">←</span> Back
                </button>
              ) : (
                <span />
              )}
              <span>
                {index + 1} of {STEPS.length}
              </span>
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-line" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label="Form progress">
              <div className="h-full rounded-full bg-ink transition-[width] duration-300" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {step.kind === "text" ? (
            <form key={step.key} onSubmit={nextText} noValidate className="mt-5">
              <label htmlFor={`tl-${step.key}`} className="font-display-tuned block text-[1.2rem] font-medium leading-snug text-ink sm:text-[1.3rem]">
                {step.label}
              </label>
              {step.hint ? <p className="mt-1 text-[0.88rem] text-ink-3">{step.hint}</p> : null}
              <input
                ref={inputRef}
                id={`tl-${step.key}`}
                name={step.input.name}
                type={step.input.type}
                inputMode={step.input.inputMode}
                autoComplete={step.input.autoComplete}
                placeholder={step.input.placeholder}
                enterKeyHint="next"
                className={`${field} mt-3`}
                value={contact[step.key]}
                onChange={(e) => {
                  begin();
                  const v = e.target.value;
                  setContact((c) => ({ ...c, [step.key]: v }));
                }}
              />
              {showError && !step.valid(contact[step.key]) ? <FieldError>{step.error}</FieldError> : null}

              {error ? (
                <p className="mt-3 rounded-xl border border-[#d9b4a6] bg-[#f6e9e2] px-4 py-3 text-sm text-[#8a3b23]" role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" disabled={busy} className={`${primaryBtn} mt-4`}>
                {busy ? "Saving…" : step.optional && !contact[step.key].trim() ? "Skip" : "Next"}
                {!busy && (
                  <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
                )}
              </button>

              {index === 0 ? (
                <p className="mt-3 flex flex-wrap items-center gap-x-1.5 text-[0.78rem] leading-relaxed text-ink-3">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="9" rx="2" />
                    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
                  </svg>
                  No obligation. Never shared.{" "}
                  <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">Privacy Policy</a>
                </p>
              ) : null}
            </form>
          ) : (
            <fieldset key={step.key} className="mt-5">
              <legend className="contents">
                <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned text-[1.2rem] font-medium leading-snug text-ink sm:text-[1.3rem]">
                  {step.label}
                </h3>
              </legend>
              <div className="mt-4 grid gap-2">
                {step.options.map((o) => {
                  const on = answers[step.key] === o;
                  return (
                    <button
                      key={o}
                      type="button"
                      aria-pressed={on}
                      onClick={() => choose(step.key, o)}
                      className={`flex min-h-[3rem] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-base transition-colors duration-200 ${on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink"}`}
                    >
                      {o}
                      {on ? <Check className="h-4 w-4" /> : null}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          )}
        </div>
      )}
    </div>
  );
}
