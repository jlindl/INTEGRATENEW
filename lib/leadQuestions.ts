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
