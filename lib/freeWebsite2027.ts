/**
 * 27 for 2027: every fact /free-website states, in one place.
 *
 * Copy rules (same as /black-friday): British English, no em dashes, no
 * exclamation marks, and nothing that isn't true. The facts below are the
 * ones Jack confirmed for the press release. Don't add build details (page
 * counts, timelines per site, hosting terms without the plan) until he has
 * confirmed them.
 */

/** How many free builds are on offer. */
export const TOTAL_BUILDS = 27;

/** Where applicants must be based. */
export const AREAS = ["Lancashire", "Greater Manchester", "Merseyside"] as const;
export const AREAS_TEXT = "Lancashire, Greater Manchester or Merseyside";

/** What each free build covers (confirmed by Jack, 15 Dec 2026). */
export const MAX_PAGES = 4;
export const FREE_REVISIONS = 1;

/** The optional aftercare plan: hosting, maintenance and unlimited changes. */
export const PLAN_MONTHLY = 40;

/**
 * Applications close at 23:59 on 1 February 2027, Europe/London. The UK is
 * on GMT in February, so London time and UTC are the same.
 */
export const DEADLINE_ISO = "2027-02-01T23:59:00+00:00";
export const DEADLINE_MS = Date.parse(DEADLINE_ISO);

/** Plain-English dates used in the copy. */
export const CLOSES = "1 February";
export const BUILT_BY = "the end of February";
/** Winners are drawn and contacted by this date (confirmed by Jack, 15 Dec 2026). */
export const DRAWN_BY = "5 February";
/** Days a winner has to reply before another business can be drawn. */
export const REPLY_DAYS = 3;

/** GoHighLevel tag and source for applications. */
export const LEAD_TAG = "free-website-2027";
export const LEAD_SOURCE = "27 for 2027 page";
/** Added once the applicant finishes every step, not just their contact details. */
export const APPLIED_TAG = "free-website-2027-applied";

/** Added only when someone ticks the optional marketing box; removed if they untick it. */
export const MARKETING_TAG = "free-website-2027-marketing-yes";
/** The exact wording people tick, saved on the contact as the record of consent. */
export const MARKETING_CONSENT_TEXT = "I'd like Integrate to send me tips and offers by email, phone, text or WhatsApp.";

/** Press coverage. Only outlets that have published the story, linked to the live article. */
export const PRESS: { outlet: string; headline: string; url: string }[] = [
  {
    outlet: "Prolific North",
    headline: "Entrepreneurial former AJ Bell pair offer North West SMEs free New Year website build",
    url: "https://www.prolificnorth.co.uk/news/entrepreneurial-former-aj-bell-pair-offer-north-west-smes-free-new-year-website-build/",
  },
  {
    outlet: "Lancashire Evening Post",
    headline: "Two 21-year-olds from Chorley and Parbold offer 27 small businesses free websites",
    url: "https://www.lep.co.uk/your-world/chorley-and-parbold-lads-both-21-giving-27-small-businesses-a-free-website-9509748",
  },
];

export const PAGE_PATH = "/free-website";
export const TERMS_SLUG = "27-for-2027";
export const TERMS_PATH = `/legal/${TERMS_SLUG}`;

export type ApplyState = "open" | "closed";

/** Whether applications are open. Pass server time where you can. */
export function applyState(now: number = Date.now()): ApplyState {
  return now >= DEADLINE_MS ? "closed" : "open";
}
