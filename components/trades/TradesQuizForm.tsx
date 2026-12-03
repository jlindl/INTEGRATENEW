"use client";

/**
 * TradesQuizForm: the /trades lead form as a one question per screen quiz,
 * built for phones arriving from the Meta ads.
 *
 * Screen 1 is name, mobile and email only, with autocomplete hints so the
 * phone fills them in. Sending it saves the lead in GoHighLevel straight away
 * (/api/book-call), which also sends the Lead to Meta from the server. Then one
 * screen per question: the business name (typed, can be skipped), then the
 * five tap questions from lib/leadQuestions. A tap ticks the answer and moves
 * on by itself.
 *
 * Every step is saved to the same GHL contact as it happens
 * (/api/trades-answers): the answers so far, the business name, and the
 * "Trades form progress" field (1 Contact details ... 7 Complete), so a lead
 * who stops halfway is still captured and GHL shows exactly where they
 * stopped. Saves run one at a time, in order, so a later step is never
 * overwritten by an earlier one. Vercel's cookieless events record the same
 * steps for the drop-off chart in Jakzwite HQ.
 *
 * The last screen is a typed note from Jack, then the booking calendar. Anyone
 * who stops before booking is sent the link two minutes after their contact
 * details, unless that number has already booked (lib/tradesFollowUp).
 *
 * No cookies, pixels or animation libraries here, to keep the page fast:
 * animations are the .quiz-* classes in globals.css. The /ecommerce page
 * still uses TradesLeadForm.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track as vercelTrack } from "@vercel/analytics";
import { metaServerContext, newMetaEventId } from "@/lib/metaPixel";
import { QUESTIONS, TRADES_PROGRESS, type Answers } from "@/lib/leadQuestions";
import { TypedNote } from "@/components/trades/TypedNote";

/** The GHL "Integrate AI meeting" calendar (the sales call). NEXT_PUBLIC_TRADES_BOOKING_URL overrides it. Keep in step with lib/tradesFollowUp. */
const BOOKING_URL = process.env.NEXT_PUBLIC_TRADES_BOOKING_URL?.trim() || "https://api.leadconnectorhq.com/widget/bookings/integrate-ai-meeting";

const CONFIG = {
  source: "Meta ads: trades landing page",
  offerTag: "Quote engine",
  industry: "Kitchens and bathrooms",
  primaryFocus: "Lead generation",
  formEvent: "Trades form",
};
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

const isPhone = (v: string) => (v.match(/\d/g) || []).length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
const NO_OUTLINE = { outline: "none" } as const;

/** Little nods after each tap, so it feels like a chat rather than a form. */
const NODS = ["Nice one.", "Got it.", "Sorted.", "Lovely.", "Spot on.", "Noted."];

/** Steps: 0 = contact, 1 = business name, 2.. = the tap questions, then done. */
const TOTAL = 2 + QUESTIONS.length;

export type QuizStage = "contact" | "quiz" | "done";

/** Vercel custom events, numbered so Jakzwite HQ charts them in order. */
function vercelStep(step: string) {
  try {
    vercelTrack(CONFIG.formEvent, { step });
  } catch {
    // Analytics must never break the form.
  }
}

const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  const queue = useRef<Promise<void>>(Promise.resolve());
  const furthest = useRef(0);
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

  /**
   * Save where they've got to on the GHL contact. `reached` is the step just
   * completed (1 = contact details ... TOTAL = complete). Runs after any save
   * already in flight, and never moves the progress field backwards.
   */
  function saveStep(reached: number, snapshot: { answers: Answers; company: string }) {
    furthest.current = Math.max(furthest.current, reached);
    const progress = TRADES_PROGRESS[Math.min(furthest.current, TRADES_PROGRESS.length) - 1];
    const final = reached >= TOTAL;
    // Step 1 is already "2 Details sent"; the rest sit between that and "3 Questions answered".
    if (final) vercelStep("3 Questions answered");
    else if (reached > 1) vercelStep(`2.${reached - 1} ${progress.replace(/^\d+ /, "")}`);
    queue.current = queue.current.then(async () => {
      if (!token.current) return;
      try {
        const res = await fetch("/api/trades-answers", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            answersToken: token.current,
            answers: snapshot.answers,
            funnel: "trades",
            company: snapshot.company.trim() || undefined,
            progress,
            final,
          }),
        });
        if (!res.ok) throw new Error(`step not saved (${res.status})`);
      } catch (err) {
        // The lead is already saved and we call everyone, so carry on either way.
        console.warn("[trades_quiz]", err instanceof Error ? err.message : err);
      }
    });
    return queue.current;
  }

  const begin = () => {
    if (started.current) return;
    started.current = true;
    vercelStep("1 Started");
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
      vercelStep("2 Details sent");
      token.current = typeof json.answersToken === "string" ? json.answersToken : null;
      buzz();
      if (token.current) {
        void saveStep(1, { answers: {}, company: "" });
        go(1);
      } else setDone(true);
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

  function pick(key: string, option: string) {
    if (picked) return;
    buzz();
    setPicked(option);
    setNod(NODS[Math.floor(Math.random() * NODS.length)]);
    const next = { ...answers, [key]: option };
    setAnswers(next);
    const reached = step + 1;
    const saved = saveStep(reached, { answers: next, company: business });
    window.setTimeout(async () => {
      if (reached < TOTAL) {
        go(reached);
        return;
      }
      setSending(true);
      await saved;
      setSending(false);
      setDone(true);
    }, reducedMotion() ? 120 : 380);
  }

  // The calendar, prefilled with what they've already typed.
  const bookingSrc = (() => {
    const u = new URL(BOOKING_URL);
    const [first, ...last] = contact.name.trim().split(/\s+/);
    if (first) u.searchParams.set("first_name", first);
    if (last.length) u.searchParams.set("last_name", last.join(" "));
    if (contact.phone.trim()) u.searchParams.set("phone", contact.phone.trim());
    if (contact.email.trim()) u.searchParams.set("email", contact.email.trim());
    return u.toString();
  })();

  const q = step >= 2 ? QUESTIONS[step - 2] : null;
  const pct = done ? 100 : Math.round((step / TOTAL) * 100);
  const slide = dir > 0 ? "quiz-next" : "quiz-back";

  return (
    <div className="relative overflow-hidden rounded-[1.4rem] border border-line bg-card p-4 shadow-[0_40px_90px_-50px_rgba(27,26,22,0.45),0_2px_6px_-2px_rgba(27,26,22,0.06)] sm:p-7">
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
          <div className="h-full rounded-full bg-ink transition-[width] duration-500 ease-out" style={{ width: `${Math.max(pct, 6)}%` }} />
        </div>
        <span className="shrink-0 font-mono text-[0.72rem] tabular-nums text-ink-3">{done ? "Done" : `${step + 1} of ${TOTAL}`}</span>
      </div>

      {done ? (
        <div key="done" className={slide}>
          <h3 ref={headingRef} tabIndex={-1} style={NO_OUTLINE} className="sr-only">
            Thanks{firstName ? `, ${firstName}` : ""}. You&apos;re all done.
          </h3>
          <TypedNote
            lines={["Thank you for filling out your form.", "Now it's time to scale.", "Pick a time below to book your call."]}
            sign="Speak soon, Jack"
          />
          {/* The booking calendar, prefilled with what they typed. It fades in as the note finishes typing. */}
          <iframe
            src={bookingSrc}
            title="Book a call with Jack"
            onLoad={() => {
              if (bookingCounted.current) return;
              bookingCounted.current = true;
              vercelStep("4 Booking shown");
            }}
            className="quiz-rise mt-5 h-[780px] w-full rounded-xl border border-line bg-white sm:h-[660px]"
            style={{ animationDelay: "3.2s" }}
          />
        </div>
      ) : step === 0 ? (
        <form key="contact" onSubmit={sendContact} noValidate>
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
        </form>
      ) : step === 1 ? (
        <form
          key="business"
          className={slide}
          onSubmit={(e) => {
            e.preventDefault();
            buzz();
            void saveStep(2, { answers, company: business });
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
        </form>
      ) : q ? (
        <fieldset key={q.key} className={slide}>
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
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  disabled={sending}
                  onClick={() => pick(q.key, o)}
                  style={{ animationDelay: on && picked ? "0ms" : `${i * 40}ms` }}
                  className={`flex min-h-[3.4rem] w-full items-center justify-between gap-2 rounded-2xl border px-4 py-2 text-left text-[1rem] leading-snug transition-colors duration-150 ${
                    on && picked ? "quiz-pulse" : "quiz-rise"
                  } ${on ? "border-ink bg-ink text-paper" : "border-line bg-white text-ink hover:border-ink active:bg-ink/5"}`}
                >
                  <span>{o}</span>
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${on ? "border-paper bg-paper text-ink" : "border-line"}`}
                    aria-hidden="true"
                  >
                    {on ? <Check className="h-3.5 w-3.5" /> : null}
                  </span>
                </button>
              );
            })}
          </div>
          {sending ? <p className="mt-3 text-center text-[0.85rem] text-ink-3">Saving…</p> : null}
        </fieldset>
      ) : null}
    </div>
  );
}
