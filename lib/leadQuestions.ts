/**
 * The /trades form's qualifying questions, shared by the form and the
 * /api/trades-answers route so the route only accepts these exact answers.
 *
 * Each answer is saved to a GoHighLevel contact field of the same name. The
 * wording is chosen so Jakzwite HQ's ideal client check can read it: amounts
 * read from their lower end ("£5k to £10k" is 5,000, "Under £5k" is just under
 * 5,000), and the team answer starts with yes or "not yet".
 *
 * The questions and the good fit rule come from the Integrate 6 pillars board
 * (Pillar 1, frame 5): kitchen and bathroom fitters, jobs £5k+, turnover £20k+
 * a month, a team with room to grow, not subcontract only. "Other" trades get
 * a call rather than the calendar.
 */
export const QUESTIONS = [
  {
    field: "What do you do",
    key: "what_you_do",
    label: "What do you do?",
    options: ["Kitchen fitting", "Bathroom fitting", "Both", "Showroom that fits", "Subcontract only", "Other"],
  },
  {
    field: "Average job value",
    key: "average_job_value",
    label: "What are the jobs you want more of worth?",
    options: ["Under £5k", "£5k to £10k", "£10k to £20k", "£20k+"],
  },
  {
    field: "Monthly turnover",
    key: "monthly_turnover",
    label: "Monthly turnover?",
    options: ["Under £20k", "£20k to £30k", "£30k to £50k", "£50k+"],
  },
  {
    field: "Team with capacity",
    key: "team_capacity",
    label: "Do you have a team with capacity to grow?",
    options: ["Yes", "Not yet, it's just me"],
  },
  {
    field: "Where jobs come from",
    key: "job_sources",
    label: "Where do most jobs come from now?",
    options: ["Referrals", "Checkatrade or similar", "Google", "Own ads"],
  },
] as const;

/**
 * Where a /trades lead has got to in the quiz form, saved to the GHL contact
 * field "Trades form progress" after every step, so a lead who stops halfway
 * still shows exactly where they stopped. One per screen: contact details,
 * business name, then the five questions above, ending on Complete.
 */
export const TRADES_PROGRESS = [
  "1 Contact details",
  "2 Business name",
  "3 What you do",
  "4 Average job value",
  "5 Monthly turnover",
  "6 Team with capacity",
  "7 Complete",
] as const;
export const TRADES_PROGRESS_FIELD = "Trades form progress";

/**
 * The /ecommerce form's questions (the ecommerce offer: a custom Next.js site on Shopify, SEO and
 * 30 stories a month, from 30 Nov 2026). Saved to GHL contact fields of the same names, so
 * Jakzwite HQ scores the lead on Settings > Ideal client: ecommerce.
 */
export const ECOMMERCE_QUESTIONS = [
  {
    field: "Store platform",
    key: "store_platform",
    label: "Where do you sell online now?",
    options: ["Shopify", "WooCommerce", "Wix or Squarespace", "Etsy or Amazon only", "Other", "Not selling online yet"],
  },
  {
    field: "Monthly online sales",
    key: "monthly_online_sales",
    label: "Online sales a month?",
    options: ["Under £5k", "£5k to £20k", "£20k to £50k", "£50k+"],
  },
  {
    field: "Number of products",
    key: "number_of_products",
    label: "How many products?",
    options: ["Under 20", "20 to 100", "100 to 500", "500+"],
  },
  {
    field: "What you need most",
    key: "need_most",
    label: "What do you need most?",
    options: ["A better website", "More traffic from Google", "Social content", "All of it"],
  },
  {
    field: "Ready to start",
    key: "ready_to_start",
    label: "When do you want to start?",
    options: ["This month", "In 1 to 3 months", "Just looking"],
  },
] as const;

type AnyQuestion = { field: string; key: string; label: string; options: readonly string[] };
export type Answers = Partial<Record<string, string>>;
export type Funnel = "trades" | "ecommerce";
export const questionsFor = (funnel: Funnel): readonly AnyQuestion[] => (funnel === "ecommerce" ? ECOMMERCE_QUESTIONS : QUESTIONS);

/** Only known questions with one of their own options; anything else is dropped. */
export function cleanAnswers(raw: unknown, funnel: Funnel = "trades"): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== "object") return out;
  for (const q of questionsFor(funnel)) {
    const v = (raw as Record<string, unknown>)[q.key];
    if (typeof v === "string" && q.options.includes(v)) out[q.key] = v;
  }
  return out;
}

/**
 * A good fit for The 90 Day Quote Engine. Only good fits are shown the booking
 * calendar; everyone else gets a call. Keep this in step with Jakzwite HQ's
 * Settings > Ideal client, which decides the QualifiedLead event sent to Meta
 * (the site sends no qualified event of its own, so Meta never counts it twice).
 */
export function isGoodFit(a: Answers): boolean {
  return (
    !!a.what_you_do &&
    a.what_you_do !== "Subcontract only" &&
    a.what_you_do !== "Other" &&
    !!a.average_job_value &&
    a.average_job_value !== "Under £5k" &&
    !!a.monthly_turnover &&
    a.monthly_turnover !== "Under £20k" &&
    a.team_capacity === "Yes"
  );
}

/**
 * A good fit for the ecommerce offer: already selling online with sales of £5k a month or more.
 * Keep this in step with Jakzwite HQ's Settings > Ideal client: ecommerce. Starting values (Jack,
 * 30 Nov 2026), easy to change in both places.
 */
export function isGoodFitEcommerce(a: Answers): boolean {
  return !!a.store_platform && a.store_platform !== "Not selling online yet" && !!a.monthly_online_sales && a.monthly_online_sales !== "Under £5k";
}

export const isGoodFitFor = (funnel: Funnel, a: Answers) => (funnel === "ecommerce" ? isGoodFitEcommerce(a) : isGoodFit(a));
