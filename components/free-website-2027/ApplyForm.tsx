"use client";

/**
 * The /free-website application form (27 for 2027). One screen.
 *
 * Submits to /api/book-call, the same handler as /black-friday and /trades,
 * so the application lands in GoHighLevel tagged free-website-2027 with the
 * source "27 for 2027 page". Everything the applicant told us, plus any UTM
 * tags, goes in the message, which GHL saves as a note on the contact.
 *
 * Meta: the browser Lead event fires on success only if the visitor accepted
 * cookies, and the server sends its matching copy under the same rule.
 * Inputs are 16px so iOS doesn't zoom.
 */
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@/lib/gtag";
import { metaServerContext, metaSetUserData, metaTrack, newMetaEventId } from "@/lib/metaPixel";
import { isUkPhone, toE164 } from "@/lib/blackFriday";
import { AREAS_TEXT, LEAD_SOURCE, LEAD_TAG, PICKED, TOTAL_BUILDS } from "@/lib/freeWebsite2027";

const WEBSITE_OPTIONS = ["Yes", "No"] as const;
type WebsiteAnswer = (typeof WEBSITE_OPTIONS)[number] | "";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

type Fields = { name: string; business: string; does: string; town: string; phone: string; email: string; extra: string };
type Status = "idle" | "submitting" | "success" | "error";

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

const label = "mb-1.5 block text-[0.84rem] font-medium text-ink-2";
const field =
  "w-full rounded-xl border bg-white px-4 py-3 text-base text-ink placeholder:text-ink-3/70 transition-colors duration-200 focus:border-ink focus:outline-none focus:ring-2 focus:ring-ink/10";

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

const TEXT_FIELDS: { key: keyof Omit<Fields, "extra">; label: string; auto?: string; type?: string; mode?: "tel" | "email"; placeholder?: string; wide?: boolean }[] = [
  { key: "name", label: "Your name", auto: "name" },
  { key: "business", label: "Business name", auto: "organization" },
  { key: "does", label: "What does your business do?", placeholder: "For example, a joinery firm", wide: true },
  { key: "town", label: "Town or city", auto: "address-level2", placeholder: "For example, Wigan", wide: true },
  { key: "phone", label: "Phone number", auto: "tel", type: "tel", mode: "tel" },
  { key: "email", label: "Email", auto: "email", type: "email", mode: "email" },
];

export function ApplyForm() {
  const [f, setF] = useState<Fields>({ name: "", business: "", does: "", town: "", phone: "", email: "", extra: "" });
  const [website, setWebsite] = useState<WebsiteAnswer>("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [showErrors, setShowErrors] = useState(false);

  const honeypotRef = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const utm = useRef<string[]>([]);
  const started = useRef(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    utm.current = UTM_KEYS.filter((k) => params.get(k)).map((k) => `${k}=${params.get(k)}`);
    if (params.get("fbclid")) utm.current.push("from a Facebook or Instagram click");
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const set = (key: keyof Fields, value: string) => setF((prev) => ({ ...prev, [key]: value }));

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { form: "free_website_2027" });
  };

  const errors = {
    name: !f.name.trim() ? "Please enter your name." : "",
    business: !f.business.trim() ? "Please enter your business name." : "",
    does: !f.does.trim() ? "Please tell us what your business does." : "",
    town: !f.town.trim() ? "Please enter your town or city." : "",
    phone: !isUkPhone(f.phone) ? "Please enter a UK phone number, like 07700 900123." : "",
    email: !isEmail(f.email.trim()) ? "Please enter a valid email." : "",
    website: !website ? "Please choose one." : "",
  };
  const valid = Object.values(errors).every((e) => !e);
  const err = (k: keyof typeof errors) => (showErrors && errors[k] ? errors[k] : "");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    if (!valid) {
      setShowErrors(true);
      const first = TEXT_FIELDS.map((t) => t.key).find((k) => errors[k]);
      if (first) document.getElementById(`fw-${first}`)?.focus();
      else document.getElementById("fw-website-0")?.focus();
      return;
    }
    setShowErrors(false);
    setStatus("submitting");
    setError(null);

    const name = f.name.trim().replace(/\s+/g, " ");
    const [firstName, ...rest] = name.split(" ");
    const lastName = rest.join(" ") || undefined;
    const phone = toE164(f.phone);
    const email = f.email.trim();
    const message = [
      `27 for 2027: application for a free website build`,
      `Business: ${f.business.trim()}`,
      `What the business does: ${f.does.trim()}`,
      `Town or city: ${f.town.trim()}`,
      `Has a website now: ${website}`,
      f.extra.trim() ? `Anything else: ${f.extra.trim()}` : "",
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
          meta: metaServerContext(metaEventId),
          name,
          firstName,
          lastName,
          email,
          phone,
          company: f.business.trim(),
          businessName: f.business.trim(),
          industry: f.does.trim(),
          noWebsite: website === "No" ? true : undefined,
          primaryFocus: "27 for 2027: free website build",
          message,
          source: LEAD_SOURCE,
          tags: [LEAD_TAG],
          company_website: honeypotRef.current?.value ?? "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Something went wrong. Please try again.");
      track("generate_lead", { form: "free_website_2027", source: LEAD_SOURCE, has_website: website });
      metaSetUserData({ email, phone, firstName, lastName });
      metaTrack("Lead", { content_name: "27 for 2027", content_category: f.does.trim() }, metaEventId);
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
          Thanks. We pick the {TOTAL_BUILDS} businesses on {PICKED} and will be in touch.
        </p>
      </div>
    );
  }

  const borderFor = (k: keyof typeof errors) => (err(k) ? "border-[#b4533a]" : "border-line");

  return (
    <form onSubmit={handleSubmit} noValidate onFocus={onStart} className="rounded-[1.4rem] border border-line bg-card p-5 shadow-float sm:p-7">
      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
        <label>
          Company website
          <input ref={honeypotRef} type="text" name="company_website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {TEXT_FIELDS.map((t) => (
          <div key={t.key} className={t.wide ? "sm:col-span-2" : undefined}>
            <label htmlFor={`fw-${t.key}`} className={label}>
              {t.label}
            </label>
            <input
              id={`fw-${t.key}`}
              type={t.type ?? "text"}
              inputMode={t.mode}
              className={`${field} ${borderFor(t.key)}`}
              autoComplete={t.auto}
              placeholder={t.placeholder}
              enterKeyHint="next"
              value={f[t.key]}
              onChange={(e) => set(t.key, e.target.value)}
              aria-invalid={!!err(t.key)}
              aria-describedby={err(t.key) ? `fw-${t.key}-err` : undefined}
            />
            {err(t.key) && <FieldError id={`fw-${t.key}-err`}>{err(t.key)}</FieldError>}
          </div>
        ))}
      </div>

      <fieldset className="mt-5" aria-describedby={err("website") ? "fw-website-err" : undefined}>
        <legend className={label}>Do you have a website right now?</legend>
        <div className="grid grid-cols-2 gap-2">
          {WEBSITE_OPTIONS.map((opt, i) => (
            <label
              key={opt}
              className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border bg-white px-3.5 py-2.5 text-[0.92rem] font-medium leading-snug transition-[border-color,box-shadow] duration-200 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ink/20 ${
                website === opt ? "border-ink text-ink shadow-[inset_0_0_0_1px_var(--color-ink)]" : `${err("website") ? "border-[#b4533a]" : "border-line"} text-ink-2 hover:border-ink/40`
              }`}
            >
              <input
                id={`fw-website-${i}`}
                type="radio"
                name="fw-website"
                value={opt}
                checked={website === opt}
                onChange={() => setWebsite(opt)}
                className="h-4 w-4 shrink-0 accent-[#1b1a16]"
              />
              {opt}
            </label>
          ))}
        </div>
        {err("website") && <FieldError id="fw-website-err">{err("website")}</FieldError>}
      </fieldset>

      <div className="mt-5">
        <label htmlFor="fw-extra" className={label}>
          Anything else we should know? <span className="font-normal text-ink-3">(optional)</span>
        </label>
        <textarea id="fw-extra" rows={3} className={`${field} border-line resize-y`} value={f.extra} onChange={(e) => set("extra", e.target.value)} />
      </div>

      {status === "error" && error ? (
        <p className="mt-5 rounded-xl border border-[#d9b4a6] bg-[#f6e9e2] px-4 py-3 text-sm text-[#8a3b23]" role="alert">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex min-h-[3.4rem] w-full items-center justify-center gap-2.5 rounded-full bg-carbon px-7 py-4 text-base font-medium text-ivory shadow-[0_10px_30px_-12px_rgba(10,10,12,0.6)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#1c1c21] disabled:cursor-not-allowed disabled:opacity-70 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending…" : "Apply for a free website"}
        {status !== "submitting" && (
          <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        )}
      </button>
      <p className="mt-3 text-[0.8rem] leading-relaxed text-ink-3">
        Open to businesses in {AREAS_TEXT}. We use your details to assess your application and contact you about it.{" "}
        <a href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">
          Privacy Policy
        </a>
      </p>
    </form>
  );
}
