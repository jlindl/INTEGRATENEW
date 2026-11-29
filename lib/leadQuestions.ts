/**
 * The /trades form's qualifying questions, shared by the form and the
 * /api/trades-answers route so the route only accepts these exact answers.
 *
 * Each answer is saved to a GoHighLevel contact field of the same name. The
 * wording is chosen so Jakzwite HQ's ideal client check can read it: amounts
 * read from their lower end ("£5k to £15k" is 5,000, "Under £1k" is just under
 * 1,000), team sizes start with a number, and the marketing answer starts with
 * yes or no.
 */
export const QUESTIONS = [
  {
    field: "Average job value",
    key: "average_job_value",
    label: "What's a typical job worth?",
    options: ["Under £1k", "£1k to £5k", "£5k to £15k", "£15k+"],
  },
  {
    field: "Monthly turnover",
    key: "monthly_turnover",
    label: "Roughly what's the business turning over a month?",
    options: ["Under £10k", "£10k to £30k", "£30k to £75k", "£75k+"],
  },
  {
    field: "Team size",
    key: "team_size",
    label: "How many of you are there?",
    options: ["1 (just me)", "2 to 4", "5 to 10", "11+"],
  },
  {
    field: "Current marketing",
    key: "current_marketing",
    label: "Paying for any marketing at the moment?",
    options: ["Yes, my own ads", "Yes, lead sites like Checkatrade", "No, word of mouth only"],
  },
  {
    field: "Start timescale",
    key: "start_timescale",
    label: "When would you want more work coming in?",
    options: ["As soon as possible", "In the next 3 months", "Just looking for now"],
  },
] as const;

export type Answers = Partial<Record<(typeof QUESTIONS)[number]["key"], string>>;

/** Only known questions with one of their own options; anything else is dropped. */
export function cleanAnswers(raw: unknown): Answers {
  const out: Answers = {};
  if (!raw || typeof raw !== "object") return out;
  for (const q of QUESTIONS) {
    const v = (raw as Record<string, unknown>)[q.key];
    if (typeof v === "string" && (q.options as readonly string[]).includes(v)) out[q.key] = v;
  }
  return out;
}
