"use client";

/**
 * The /free-website application form (27 for 2027), in four steps:
 * contact details, business, design ideas, then aftercare.
 *
 * Step 1 saves the lead straight away: name, phone and email go to
 * /api/book-call (tagged free-website-2027) and the Lead event fires, so we
 * keep the lead even if they stop there. The final step adds the rest to the
 * same contact through /api/free-website-answers, which tags it
 * free-website-2027-applied. If GHL is on the webhook route (no token comes
 * back), the final step sends the whole application to /api/book-call again.
 *
 * Source is "27 for 2027 page". Everything the applicant told us, plus any
 * UTM tags, goes on the contact as a note.
 *
 * Meta: the browser Lead event fires on success only if the visitor accepted
 * cookies, and the server sends its matching copy under the same rule.
 * Inputs are 16px so iOS doesn't zoom.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@/lib/gtag";
import { metaServerContext, metaSetUserData, metaTrack, newMetaEventId } from "@/lib/metaPixel";
import { RollArrow } from "@/components/free-website-2027/RollArrow";
import { isUkPhone, toE164 } from "@/lib/blackFriday";
import { APPLIED_TAG, AREAS_TEXT, DRAWN_BY, LEAD_SOURCE, LEAD_TAG, MARKETING_CONSENT_TEXT, MARKETING_TAG, PLAN_MONTHLY, REPLY_DAYS, TERMS_PATH, TOTAL_BUILDS } from "@/lib/freeWebsite2027";

const WEBSITE_OPTIONS = ["Yes", "No"] as const;
type WebsiteAnswer = (typeof WEBSITE_OPTIONS)[number] | "";

const PLAN_OPTIONS = ["Yes", "No", "Not sure yet"] as const;
type PlanAnswer = (typeof PLAN_OPTIONS)[number] | "";

/** Optional brief fields: inspiration, colours and socials. */
const BRIEF_FIELDS: { key: "inspo" | "colours" | "socials"; label: string; placeholder: string }[] = [
  { key: "inspo", label: "Any websites you like the look of?", placeholder: "Paste a link or two" },
  { key: "colours", label: "Colours or style ideas", placeholder: "For example, dark green and gold, clean and modern" },
  { key: "socials", label: "Your socials", placeholder: "Instagram, Facebook or TikTok links" },
];

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

type Fields = { name: string; business: string; does: string; town: string; phone: string; email: string; inspo: string; colours: string; socials: string; extra: string };
type Status = "idle" | "submitting" | "success" | "error";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const label = "mb-1.5 block text-[0.84rem] font-medium text-ink-2";
const field =
  "w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-3/70 transition-[border-color,box-shadow] duration-200 hover:border-ink/40 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

const NO_OUTLINE = { outline: "none" } as const;

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} className="mt-1.5 text-[0.82rem] text-[#8a3b23]">
      {children}
    </p>
  );
}

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M4 12.5l5 5L20 6" />
  </svg>
);

function RadioGroup({
  name,
  legend,
  hint,
  options,
  value,
  onChange,
  error,
}: {
  name: string;
  legend: string;
  hint?: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error: string;
}) {
  return (
    <fieldset className="mt-5" aria-describedby={error ? `fw-${name}-err` : hint ? `fw-${name}-hint` : undefined}>
      <legend className={label}>{legend}</legend>
      {hint ? (
        <p id={`fw-${name}-hint`} className="-mt-0.5 mb-2.5 text-[0.82rem] leading-relaxed text-ink-3">
          {hint}
        </p>
      ) : null}
      <div className={`grid gap-2 ${options.length === 3 ? "sm:grid-cols-3" : "grid-cols-2"}`}>
        {options.map((opt, i) => (
          <label
            key={opt}
            className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-3.5 py-2.5 text-[0.92rem] font-medium leading-snug transition-[border-color,box-shadow] duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/20 ${
              value === opt ? "border-ink text-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : `${error ? "border-[#b4533a]" : "border-line"} text-ink-2 hover:border-ink/40`
            }`}
          >
            <input
              id={`fw-${name}-${i}`}
              type="radio"
              name={`fw-${name}`}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="h-4 w-4 shrink-0 accent-[#1b1a16]"
            />
            {opt}
          </label>
        ))}
      </div>
      {error ? <FieldError id={`fw-${name}-err`}>{error}</FieldError> : null}
    </fieldset>
  );
}

type TextKey = "name" | "business" | "does" | "town" | "phone" | "email";
type ErrKey = TextKey | "website" | "plan";

const TEXT_FIELDS: Record<TextKey, { label: string; auto?: string; type?: string; mode?: "tel" | "email"; placeholder?: string }> = {
  business: { label: "Business name", auto: "organization" },
  does: { label: "What does your business do?", placeholder: "For example, a joinery firm" },
  town: { label: "Town or city", auto: "address-level2", placeholder: "For example, Wigan" },
  name: { label: "Your name", auto: "name" },
  phone: { label: "Phone number", auto: "tel", type: "tel", mode: "tel" },
  email: { label: "Email", auto: "email", type: "email", mode: "email" },
};

/** The steps, in order. Contact details first: that's the lead, saved as soon as step 1 is done. */
const STEPS: { title: string; sub: string; keys: ErrKey[] }[] = [
  { title: "Your details", sub: "So we can tell you if you're picked.", keys: ["name", "phone", "email"] },
  { title: "Your business", sub: "Tell us what you do.", keys: ["business", "does", "town", "website"] },
  { title: "Help us design it", sub: "All optional, but it helps us get it right first time.", keys: [] },
  { title: "Looking after it", sub: "Your answer doesn't affect your application.", keys: ["plan"] },
];
const LAST = STEPS.length - 1;

export function ApplyForm() {
  const [f, setF] = useState<Fields>({ name: "", business: "", does: "", town: "", phone: "", email: "", inspo: "", colours: "", socials: "", extra: "" });
  const [plan, setPlan] = useState<PlanAnswer>("");
  const [website, setWebsite] = useState<WebsiteAnswer>("");
  /** Optional and unticked by default: never needed to apply. */
  const [marketing, setMarketing] = useState(false);
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const stepHeadRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const utm = useRef<string[]>([]);
  /** Signed handle for the saved contact, and the details it was saved with. */
  const answersToken = useRef<string | undefined>(undefined);
  const savedAs = useRef("");
  /** Whether the saved contact currently carries the marketing tag. */
  const taggedMarketing = useRef(false);
  const started = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utm.current = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)}`);
    if (params.get("fbclid")) utm.current.push("from a Facebook or Instagram click");
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  // After Next or Back, bring the top of the form into view and move focus to the step heading.
  useEffect(() => {
    if (!moved.current) return;
    const top = formRef.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    stepHeadRef.current?.focus({ preventScroll: true });
  }, [step]);

  const set = (key: keyof Fields, value: string) => setF((prev) => ({ ...prev, [key]: value }));

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form: "free_website_2027" });
  };

  const errors: Record<ErrKey, string> = {
    name: !f.name.trim() ? "Please enter your name." : "",
    business: !f.business.trim() ? "Please enter your business name." : "",
    does: !f.does.trim() ? "Please tell us what your business does." : "",
    town: !f.town.trim() ? "Please enter your town or city." : "",
    phone: !isUkPhone(f.phone) ? "Please enter a UK phone number, like 07700 900123." : "",
    email: !isEmail(f.email.trim()) ? "Please enter a valid email." : "",
    website: !website ? "Please choose one." : "",
    plan: !plan ? "Please choose one." : "",
  };
  const err = (k: ErrKey) => (showErrors && errors[k] ? errors[k] : "");

  /** Checks the current step. Shows errors and focuses the first one if it fails. */
  function stepOk() {
    const first = STEPS[step].keys.find((k) => errors[k]);
    if (!first) return true;
    setShowErrors(true);
    const id = first === "website" || first === "plan" ? `fw-${first}-0` : `fw-${first}`;
    document.getElementById(id)?.focus();
    return false;
  }

  function go(to: number) {
    moved.current = true;
    setShowErrors(false);
    setError(null);
    setStatus((st) => (st === "error" ? "idle" : st));
    setStep(to);
  }

  const contact = () => {
    const name = f.name.trim().replace(/\s+/g, " ");
    const [firstName, ...rest] = name.split(" ");
    return { name, firstName, lastName: rest.join(" ") || undefined, phone: toE164(f.phone), email: f.email.trim() };
  };

  /** Goes on the contact as the record of what they chose and the words they saw. */
  const consentLine = () => `Marketing consent: ${marketing ? "YES" : "NO"} (optional box: "${MARKETING_CONSENT_TEXT}")`;

  const fullMessage = () =>
    [
      `27 for 2027: application for a free website build`,
      `Business: ${f.business.trim()}`,
      `What the business does: ${f.does.trim()}`,
      `Town or city: ${f.town.trim()}`,
      `Has a website now: ${website}`,
      f.inspo.trim() ? `Websites they like: ${f.inspo.trim()}` : "",
      f.colours.trim() ? `Colours or style ideas: ${f.colours.trim()}` : "",
      f.socials.trim() ? `Socials: ${f.socials.trim()}` : "",
      `Wants us to host and manage it (£${PLAN_MONTHLY}/month): ${plan}`,
      f.extra.trim() ? `Anything else: ${f.extra.trim()}` : "",
      consentLine(),
      utm.current.length ? `Ad: ${utm.current.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

  /** The same answers one by one, for their own fields in GHL. */
  const answerFields = () => ({
    business: f.business.trim(),
    town: f.town.trim(),
    does: f.does.trim(),
    website,
    inspo: f.inspo.trim(),
    colours: f.colours.trim(),
    socials: f.socials.trim(),
    plan,
    extra: f.extra.trim(),
    marketing: marketing ? "Yes" : "No",
    ad: utm.current.join(", "),
  });

  async function post(url: string, body: unknown) {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
    return json as { ok: true; answersToken?: string };
  }

  /** Step 1: save the lead in GHL now, so we keep it even if they stop here. */
  async function saveLead() {
    const c = contact();
    const key = `${c.name}|${c.phone}|${c.email}|${marketing}`;
    if (savedAs.current === key) return true;
    const firstSave = !savedAs.current;
    const metaEventId = newMetaEventId();
    setStatus("submitting");
    setError(null);
    try {
      const json = await post("/api/book-call", {
        meta: firstSave ? metaServerContext(metaEventId) : undefined,
        ...c,
        primaryFocus: "27 for 2027: free website build",
        message: [
          "27 for 2027: started an application for a free website build. Contact details only so far; the rest follows as another note if they finish.",
          consentLine(),
          utm.current.length ? `Ad: ${utm.current.join(", ")}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        source: LEAD_SOURCE,
        tags: marketing ? [LEAD_TAG, MARKETING_TAG] : [LEAD_TAG],
        hp_check: honeypotRef.current?.value ?? "",
      });
      answersToken.current = json.answersToken;
      // Unticked after saving: take the tag back off, so nobody is marketed to by mistake.
      if (!marketing && taggedMarketing.current && answersToken.current) {
        await post("/api/free-website-answers", { answersToken: answersToken.current, marketing: false });
      }
      taggedMarketing.current = marketing;
      savedAs.current = key;
      if (firstSave) {
        track("generate_lead", { form: "free_website_2027", source: LEAD_SOURCE });
        metaSetUserData({ email: c.email, phone: c.phone, firstName: c.firstName, lastName: c.lastName });
        metaTrack("Lead", { content_name: "27 for 2027" }, metaEventId);
      }
      setStatus("idle");
      return true;
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
      return false;
    }
  }

  async function next() {
    if (!stepOk()) return;
    if (step === 0 && !(await saveLead())) return;
    track("form_step", { form: "free_website_2027", step: step + 2 });
    go(step + 1);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    if (step < LAST) return next();
    if (!stepOk()) return;
    setShowErrors(false);
    setStatus("submitting");
    setError(null);

    const message = fullMessage();
    const c = contact();
    try {
      if (answersToken.current) {
        await post("/api/free-website-answers", { answersToken: answersToken.current, message, answers: answerFields() });
      } else {
        // Webhook route: no token, so send the whole application again. The
        // Lead event already fired at step 1, so no Meta data this time.
        await post("/api/book-call", {
          ...c,
          company: f.business.trim(),
          businessName: f.business.trim(),
          industry: f.does.trim(),
          noWebsite: website === "No" ? true : undefined,
          primaryFocus: "27 for 2027: free website build",
          message,
          source: LEAD_SOURCE,
          tags: marketing ? [LEAD_TAG, APPLIED_TAG, MARKETING_TAG] : [LEAD_TAG, APPLIED_TAG],
          hp_check: honeypotRef.current?.value ?? "",
        });
      }
      track("application_complete", { form: "free_website_2027", has_website: website, wants_plan: plan });
      setStatus("success");
    } catch (e) {
      setStatus("error");
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="rounded-[1.4rem] border border-line bg-card p-6 shadow-float sm:p-8">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-carbon text-ivory">
          <Check className="h-5 w-5" />
        </span>
        <h3 ref={successRef} tabIndex={-1} style={NO_OUTLINE} className="mt-5 text-[1.7rem] font-semibold leading-tight tracking-[-0.03em] text-ink">
          Application received.
        </h3>
        <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-2">
          Thanks, you&apos;re in the draw. We pick the {TOTAL_BUILDS} winners at random and contact them by {DRAWN_BY}. If you&apos;re one of them you&apos;ll have {REPLY_DAYS} days to reply, so keep an eye on your phone and email.
        </p>
      </div>
    );
  }

  const borderFor = (k: ErrKey) => (err(k) ? "border-[#b4533a]" : "border-line");

  const textField = (k: TextKey) => {
    const t = TEXT_FIELDS[k];
    return (
      <div key={k}>
        <label htmlFor={`fw-${k}`} className={label}>
          {t.label}
        </label>
        <input
          id={`fw-${k}`}
          type={t.type ?? "text"}
          inputMode={t.mode}
          className={`${field} ${borderFor(k)}`}
          autoComplete={t.auto}
          placeholder={t.placeholder}
          enterKeyHint="next"
          value={f[k]}
          onChange={(e) => set(k, e.target.value)}
          aria-invalid={!!err(k)}
          aria-describedby={err(k) ? `fw-${k}-err` : undefined}
        />
        {err(k) && <FieldError id={`fw-${k}-err`}>{err(k)}</FieldError>}
      </div>
    );
  };

  const s = STEPS[step];
  const btn =
    "group inline-flex min-h-[3.4rem] flex-1 items-center justify-center gap-2.5 rounded-full bg-carbon px-7 py-4 text-base font-medium text-ivory shadow-[0_10px_30px_-12px_rgba(10,10,12,0.6)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#1c1c21] disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate onFocus={onStart} className="scroll-mt-24 rounded-[1.4rem] border border-line bg-card p-5 shadow-float sm:p-7">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this empty
          <input ref={honeypotRef} type="text" name="hp_check" tabIndex={-1} autoComplete="off" data-1p-ignore data-bwignore data-lpignore="true" data-form-type="other" defaultValue="" />
        </label>
      </div>

      {/* Progress */}
      <div className="text-[0.8rem] font-medium text-ink-3">
        <span>
          Step {step + 1} of {STEPS.length}
        </span>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
        {STEPS.map((_, i) => (
          <span key={i} className={`h-1.5 rounded-full transition-colors duration-300 ${i <= step ? "bg-carbon" : "bg-line"}`} />
        ))}
      </div>

      <h3 ref={stepHeadRef} tabIndex={-1} style={NO_OUTLINE} className="mt-5 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
        {s.title}
      </h3>
      <p className="mt-1 text-[0.92rem] leading-relaxed text-ink-3">{s.sub}</p>

      <div className="mt-5">
        {step === 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">{textField("name")}</div>
            {textField("phone")}
            {textField("email")}
            <label htmlFor="fw-marketing" className="flex cursor-pointer items-start gap-3 text-[0.88rem] leading-relaxed text-ink-2 sm:col-span-2">
              <input
                id="fw-marketing"
                type="checkbox"
                checked={marketing}
                onChange={(e) => setMarketing(e.target.checked)}
                className="mt-[0.2rem] h-[1.1rem] w-[1.1rem] shrink-0 accent-[#1b1a16]"
              />
              <span>
                {MARKETING_CONSENT_TEXT} <span className="text-ink-3">Optional. It doesn&apos;t affect your application, and you can opt out at any time.</span>
              </span>
            </label>
          </div>
        ) : null}
        {step === 1 ? (
          <>
            <div className="grid gap-4">
              {textField("business")}
              {textField("does")}
              {textField("town")}
            </div>
            <RadioGroup
              name="website"
              legend="Do you have a website right now?"
              options={WEBSITE_OPTIONS}
              value={website}
              onChange={(v) => setWebsite(v as WebsiteAnswer)}
              error={err("website")}
            />
          </>
        ) : null}

        {step === 2 ? (
          <div className="grid gap-4">
            {BRIEF_FIELDS.map((b) => (
              <div key={b.key}>
                <label htmlFor={`fw-${b.key}`} className={label}>
                  {b.label}
                </label>
                <input id={`fw-${b.key}`} type="text" enterKeyHint="next" className={`${field} border-line`} placeholder={b.placeholder} value={f[b.key]} onChange={(e) => set(b.key, e.target.value)} />
              </div>
            ))}
          </div>
        ) : null}

        {step === 3 ? (
          <>
            <div className="-mt-2">
              <RadioGroup
                name="plan"
                legend={`Would you like us to host and manage your website for £${PLAN_MONTHLY} a month?`}
                hint="Covers hosting, maintenance and unlimited changes. No minimum term."
                options={PLAN_OPTIONS}
                value={plan}
                onChange={(v) => setPlan(v as PlanAnswer)}
                error={err("plan")}
              />
            </div>
            <div className="mt-5">
              <label htmlFor="fw-extra" className={label}>
                Anything else we should know? <span className="font-normal text-ink-3">(optional)</span>
              </label>
              <textarea id="fw-extra" rows={3} className={`${field} border-line resize-y`} value={f.extra} onChange={(e) => set("extra", e.target.value)} />
            </div>
          </>
        ) : null}

      </div>

      {status === "error" && error ? (
        <p className="mt-5 rounded-xl border border-[#d9b4a6] bg-[#f6e9e2] px-4 py-3 text-sm text-[#8a3b23]" role="alert">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex gap-3">
        {step > 0 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="inline-flex min-h-[3.4rem] items-center justify-center rounded-full border border-line bg-white px-6 text-base font-medium text-ink transition-colors duration-200 hover:border-ink/40"
          >
            Back
          </button>
        ) : null}
        <button type="submit" disabled={status === "submitting"} className={btn}>
          {status === "submitting" ? (step === LAST ? "Sending…" : "Saving…") : step < LAST ? (step === 2 && !f.inspo.trim() && !f.colours.trim() && !f.socials.trim() ? "Skip" : "Next") : "Send application"}
          {status !== "submitting" && (
            <RollArrow />
          )}
        </button>
      </div>

      {step === 0 ? (
        <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-3">
          Open to businesses in {AREAS_TEXT}. By applying you agree to the{" "}
          <a href={TERMS_PATH} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink">
            offer terms
          </a>
          . We use your details to run the offer and contact you about it.{" "}
          <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy Policy
          </a>
        </p>
      ) : (
        <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-3">Open to businesses in {AREAS_TEXT}.</p>
      )}
    </form>
  );
}
