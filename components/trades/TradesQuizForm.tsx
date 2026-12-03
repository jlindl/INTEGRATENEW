"use client";

/**
 * TradesQuizForm: the /trades lead form as a one question per screen quiz,
 * built for phones arriving from the Meta ads.
 *
 * Screen 1 is name, mobile and email only, with autocomplete hints so the
 * phone fills them in. Sending it saves the lead in GoHighLevel straight away
 * (/api/book-call) and fires the Meta Lead, so nobody is lost to the questions.
 * Then one screen per question: the business name (typed), then the five tap
 * questions from lib/leadQuestions. A tap ticks the answer and moves on by
 * itself. The answers and business name go onto the same GHL contact at the
 * end (/api/trades-answers). Good fits get the booking calendar, everyone else
 * is told we'll call.
 *
 * onProgress tells the hero which step we're on, so it can dock the video at
 * the top of the screen and keep it playing while the form runs underneath.
 *
 * The /ecommerce page still uses TradesLeadForm.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { track as vercelTrack } from "@vercel/analytics";
import { track } from "@/lib/gtag";
import { metaServerContext, metaSetUserData, metaTrack, newMetaEventId } from "@/lib/metaPixel";
import { isGoodFit, QUESTIONS, type Answers } from "@/lib/leadQuestions";
import { TRADES_FORM } from "@/components/trades/TradesLeadForm";

const CONFIG = TRADES_FORM;
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CALL_FROM = "07710206066";
const BOOKING_ENV = process.env.NEXT_PUBLIC_TRADES_BOOKING_URL?.trim();
const BOOKING_URL = BOOKING_ENV === "off" ? "" : BOOKING_ENV || "https://api.leadconnectorhq.com/widget/bookings/integrate-ai-meeting";

const isPhone = (v: string) => (v.match(/\d/g) || []).length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const NO_OUTLINE = { outline: "none" } as const;

/** Little nods after each tap, so it feels like a chat rather than a form. */
const NODS = ["Nice one.", "Got it.", "Sorted.", "Lovely.", "Spot on.", "Noted."];

/** Steps: 0 = contact, 1 = business name, 2.. = the tap questions, then done. */
const TOTAL = 2 + QUESTIONS.length;

export type QuizStage = "contact" | "quiz" | "done";

function formStep(step: "1 Started" | "2 Details sent" | "3 Questions answered" | "4 Booking shown") {
  try {
    vercelTrack(CONFIG.formEvent, { step });
  } catch {
    // Analytics must never break the form.
  }
}

const buzz = () => {
  try {
    navigator.vibrate?.(12);
  } catch {
    // Not every phone allows it.
  }
};

const field =
  "w-full rounded-2xl border border-line bg-white px-4 py-3.5 text-base text-ink placeholder:text-ink-3/70 transition-colors duration-200 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";
const primaryBtn =
  "group inline-flex min-h-[3.4rem] w-full items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-base font-medium text-paper transition-[background-color,transform] duration-200 hover:bg-accent-deep active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

export function TradesQuizForm({ onProgress, onFocusField }: { onProgress?: (stage: QuizStage, step: number, total: number) => void; onFocusField?: () => void }) {
  const reduce = useReducedMotion();
  const [contact, setContact] = useState({ name: "", phone: "", email: "" });
  const [business, setBusiness] = useState("");
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [answers, setAnswers] = useState<Answers>({});
  const [picked, setPicked] = useState<string | null>(null);
  const [nod, setNod] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const token = useRef<string | null>(null);
  const honeypot = useRef<HTMLInputElement>(null);
  const utm = useRef<string[]>([]);
  const started = useRef(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const bookingCounted = useRef(false);

  const firstName = contact.name.trim().split(/\s+/)[0] || "";
  const stage: QuizStage = done ? "done" : step === 0 ? "contact" : "quiz";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utm.current = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)}`);
    if (params.get("fbclid")) utm.current.push("from a Facebook or Instagram click");
  }, []);

  useEffect(() => {
    onProgress?.(stage, step, TOTAL);
  }, [stage, step, onProgress]);

  // Move focus to each new screen's heading (screen readers) without jumping the page.
  useEffect(() => {
    if (step === 0 && !done) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step, done]);

  const begin = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form: CONFIG.formName });
    formStep("1 Started");
  };

  const contactValid = !!contact.name.trim() && isPhone(contact.phone) && isEmail(contact.email);

  async function sendContact(e: FormEvent) {
    e.preventDefault();
    if (sending) return;
    if (!contactValid) {
      setShowErrors(true);
      return;
    }
    setShowErrors(false);
    setSending(true);
    setError(null);
    const name = contact.name.trim().replace(/\s+/g, " ");
    const [first, ...rest] = name.split(" ");
    const metaEventId = newMetaEventId();
    try {
      const res = await fetch("/api/book-call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          meta: metaServerContext(metaEventId, { leadWithoutCookies: true }),
          name,
          firstName: first,
          lastName: rest.join(" ") || undefined,
          phone: contact.phone.trim(),
          email: contact.email.trim(),
          industry: CONFIG.industry,
          offerTag: CONFIG.offerTag,
          primaryFocus: CONFIG.primaryFocus,
          message: utm.current.length ? `Ad: ${utm.current.join(", ")}` : "",
          source: CONFIG.source,
          company_website: honeypot.current?.value ?? "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      track("generate_lead", { form: CONFIG.formName, source: CONFIG.source });
      formStep("2 Details sent");
      metaSetUserData({ phone: contact.phone, email: contact.email.trim(), firstName: first, lastName: rest.join(" ") });
      metaTrack("Lead", { content_name: CONFIG.source, content_category: CONFIG.industry }, metaEventId);
      token.current = typeof json.answersToken === "string" ? json.answersToken : null;
      buzz();
      if (token.current) go(1);
      else setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  function go(next: number) {
    setDir(next > step ? 1 : -1);
    setPicked(null);
    setStep(next);
  }

  async function finish(final: Answers) {
    setSending(true);
    try {
      if (!token.current) throw new Error("no answers token");
      const res = await fetch("/api/trades-answers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answersToken: token.current, answers: final, funnel: "trades", company: business.trim() || undefined }),
      });
      if (!res.ok) throw new Error(`answers not saved (${res.status})`);
    } catch (err) {
      // The lead is already saved and we call everyone, so carry on either way.
      console.warn(`[${CONFIG.formName}]`, err instanceof Error ? err.message : err);
    }
    track("lead_questions", { form: CONFIG.formName, answered: Object.keys(final).length });
    formStep("3 Questions answered");
    setSending(false);
    setDone(true);
  }

  function pick(key: string, option: string) {
    if (picked) return;
    buzz();
    setPicked(option);
    setNod(NODS[Math.floor(Math.random() * NODS.length)]);
    const next = { ...answers, [key]: option };
    setAnswers(next);
    window.setTimeout(() => {
      if (step + 1 < TOTAL) go(step + 1);
      else void finish(next);
    }, reduce ? 120 : 380);
  }

  const showBooking = done && !!BOOKING_URL && isGoodFit(answers);
  useEffect(() => {
    if (!showBooking || bookingCounted.current) return;
    bookingCounted.current = true;
    formStep("4 Booking shown");
  }, [showBooking]);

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

  const slide = {
    initial: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * 48 }),
    animate: { opacity: 1, x: 0 },
    exit: (d: number) => (reduce ? { opacity: 0 } : { opacity: 0, x: d * -48 }),
  };

  const q = step >= 2 ? QUESTIONS[step - 2] : null;
  const pct = done ? 100 : Math.round((step / TOTAL) * 100);

  return (
    <div
      ref={cardRef}
      className="relative overflow-hidden rounded-[1.4rem] border border-line bg-card p-4 shadow-[0_40px_90px_-50px_rgba(27,26,22,0.45),0_2px_6px_-2px_rgba(27,26,22,0.06)] sm:p-7"
    >
      {/* Progress: fills as they go, so the end always feels close. */}
      <div className="mb-4 flex items-center gap-3">
        {step > 1 && !done ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            aria-label="Back to the last question"
            className="-ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-ink/5"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        ) : null}
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-ink/10" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="How far through">
          <motion.div className="h-full rounded-full bg-ink" initial={false} animate={{ width: `${Math.max(pct, 6)}%` }} transition={{ type: "spring", stiffness: 140, damping: 22 }} />
        </div>
        <span className="shrink-0 font-mono text-[0.72rem] tabular-nums text-ink-3">
          {done ? "Done" : `${step + 1} of ${TOTAL}`}
        </span>
      </div>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        {done ? (
          <motion.div key="done" custom={dir} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.28 }} role="status" aria-live="polite">
            <motion.span
              className="flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper"
              initial={reduce ? false : { scale: 0.4, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 14 }}
            >
              <Check className="h-7 w-7" />
            </motion.span>
            <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned mt-5 text-[1.6rem] font-medium leading-tight text-ink">
              {showBooking ? `You're in${firstName ? `, ${firstName}` : ""}. Pick a time.` : `All done${firstName ? `, ${firstName}` : ""}. We'll be in touch.`}
            </h3>
            {showBooking ? (
              <>
                <p className="mt-3 leading-relaxed text-ink-2">
                  {CONFIG.bookingBlurb} Or leave it and we&apos;ll call you from{" "}
                  <span className="whitespace-nowrap font-medium text-ink">{CALL_FROM}</span>.
                </p>
                <iframe src={bookingSrc} title="Book a call with Jack" loading="lazy" className="mt-4 h-[780px] w-full rounded-xl border border-line bg-white sm:h-[660px]" />
              </>
            ) : (
              <p className="mt-3 leading-relaxed text-ink-2">
                We&apos;ll call you on <span className="font-medium text-ink">{contact.phone.trim()}</span> from{" "}
                <span className="whitespace-nowrap font-medium text-ink">{CALL_FROM}</span>, so save it if you like.
              </p>
            )}
            <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-3">Jack and Jakub, Integrate</p>
          </motion.div>
        ) : step === 0 ? (
          <motion.form key="contact" custom={dir} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.25 }} onSubmit={sendContact} noValidate>
            <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
              <label>
                Company website
                <input ref={honeypot} type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
              </label>
            </div>
            <h3 className="font-display-tuned text-[1.4rem] font-medium leading-tight text-ink sm:text-[1.55rem]">Let&apos;s see if you&apos;re a fit</h3>
            <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-3">For kitchen and bathroom fitters. Your details, then a few quick taps.</p>

            <div className="mt-4 grid gap-2.5">
              {(
                [
                  { k: "name", label: "Your name", type: "text", ac: "name", im: "text", err: "Pop your name in." },
                  { k: "phone", label: "Mobile number", type: "tel", ac: "tel", im: "tel", err: "We need a number to call you on." },
                  { k: "email", label: "Email", type: "email", ac: "email", im: "email", err: "That email doesn't look right." },
                ] as const
              ).map((f, i) => {
                const bad = showErrors && (f.k === "name" ? !contact.name.trim() : f.k === "phone" ? !isPhone(contact.phone) : !isEmail(contact.email));
                return (
                  <div key={f.k}>
                    <label htmlFor={`tq-${f.k}`} className="sr-only">
                      {f.label}
                    </label>
                    <input
                      id={`tq-${f.k}`}
                      name={f.ac}
                      type={f.type}
                      inputMode={f.im}
                      autoComplete={f.ac}
                      enterKeyHint={i < 2 ? "next" : "go"}
                      placeholder={f.label}
                      aria-invalid={bad || undefined}
                      className={`${field} ${bad ? "border-[#b4533a]" : ""}`}
                      value={contact[f.k]}
                      onFocus={onFocusField}
                      onChange={(e) => {
                        begin();
                        setContact((c) => ({ ...c, [f.k]: e.target.value }));
                      }}
                    />
                    {bad ? <p className="mt-1 pl-1 text-[0.8rem] text-[#8a3b23]">{f.err}</p> : null}
                  </div>
                );
              })}

              {error ? (
                <p className="rounded-xl border border-[#d9b4a6] bg-[#f6e9e2] px-4 py-3 text-sm text-[#8a3b23]" role="alert">
                  {error}
                </p>
              ) : null}

              <button type="submit" disabled={sending} className={`${primaryBtn} mt-1`}>
                {sending ? "One sec…" : "Let's go"}
                {!sending && (
                  <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                )}
              </button>
              <p className="flex flex-wrap items-center justify-center gap-x-1.5 text-[0.78rem] leading-relaxed text-ink-3">
                No obligation. Never shared.{" "}
                <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">
                  Privacy Policy
                </a>
              </p>
            </div>
          </motion.form>
        ) : step === 1 ? (
          <motion.form
            key="business"
            custom={dir}
            variants={slide}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.25 }}
            onSubmit={(e) => {
              e.preventDefault();
              buzz();
              go(2);
            }}
          >
            <p className="text-[0.85rem] font-medium text-ink-3">Nice to meet you{firstName ? `, ${firstName}` : ""}.</p>
            <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned mt-1 text-[1.4rem] font-medium leading-tight text-ink sm:text-[1.55rem]">
              What&apos;s the business called?
            </h3>
            <label htmlFor="tq-business" className="sr-only">
              Business name
            </label>
            <input
              id="tq-business"
              name="organization"
              autoComplete="organization"
              enterKeyHint="next"
              placeholder="Business name"
              className={`${field} mt-4`}
              value={business}
              onFocus={onFocusField}
              onChange={(e) => setBusiness(e.target.value)}
            />
            <button type="submit" className={`${primaryBtn} mt-3`}>
              {business.trim() ? "Next" : "Skip for now"}
              <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.form>
        ) : q ? (
          <motion.fieldset key={q.key} custom={dir} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.25 }}>
            <p className="h-5 text-[0.85rem] font-medium text-ink-3" aria-live="polite">
              {step > 2 ? nod : "Five quick taps and you're done."}
            </p>
            <legend className="sr-only">{q.label}</legend>
            <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="font-display-tuned mt-1 text-[1.4rem] font-medium leading-tight text-ink sm:text-[1.55rem]">
              {q.label}
            </h3>
            <div className={`mt-4 grid gap-2 ${q.options.length > 4 ? "grid-cols-2" : ""}`}>
              {q.options.map((o, i) => {
                const on = (picked ?? answers[q.key]) === o;
                return (
                  <motion.button
                    key={o}
                    type="button"
                    aria-pressed={on}
                    disabled={sending}
                    onClick={() => pick(q.key, o)}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0, scale: on && picked ? [1, 1.03, 1] : 1 }}
                    transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.22 }}
                    className={`flex min-h-[3.4rem] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-2 text-left text-[1rem] leading-snug transition-colors duration-150 ${
                      on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink active:bg-ink/5"
                    }`}
                  >
                    <span>{o}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${on ? "border-paper bg-paper text-ink" : "border-line"}`}
                      aria-hidden="true"
                    >
                      {on ? <Check className="h-3.5 w-3.5" /> : null}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            {sending ? <p className="mt-3 text-center text-[0.85rem] text-ink-3">Saving…</p> : null}
          </motion.fieldset>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
