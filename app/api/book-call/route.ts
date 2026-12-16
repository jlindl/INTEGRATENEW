import { NextResponse, after } from "next/server";
import { readMetaContext, sendMetaLead } from "@/lib/metaCapi";
import { signContactId } from "@/lib/leadAnswers";
import { LEAD_TAG, MARKETING_TAG } from "@/lib/freeWebsite2027";

/**
 * POST /api/book-call — receives the "Book a call" form and forwards the lead
 * to GoHighLevel (LeadConnector).
 *
 * Two integration styles are supported, configured entirely via env vars
 * (see .env.example). The webhook is preferred when set because it captures
 * every field (including the free-text message) for you to map in a GHL
 * Workflow; the Contacts API creates a proper contact from the standard fields.
 *
 *   1. Inbound Webhook  → GHL_WEBHOOK_URL
 *   2. Contacts API     → GHL_API_TOKEN + GHL_LOCATION_ID
 *
 * With neither configured, submissions are logged and accepted in development
 * (so the UI can be tested) and rejected in production.
 */

export const runtime = "nodejs";

const GHL_API_BASE = process.env.GHL_API_BASE || "https://services.leadconnectorhq.com";
const GHL_API_VERSION = "2021-07-28";

type Lead = {
  name: string;
  /** Optional when there is a phone number (the /trades form asks for no email). */
  email?: string;
  phone?: string;
  company?: string;
  interest?: string;
  message?: string;
  source?: string;
  // Extended "Getting Started" wizard fields — forwarded to the webhook for
  // mapping in a GHL Workflow. Optional so the simpler callers still work.
  firstName?: string;
  lastName?: string;
  businessName?: string;
  industry?: string;
  role?: string;
  website?: string;
  noWebsite?: boolean;
  primaryFocus?: string;
  bottleneck?: string;
  aiExperience?: string;
  vision?: string;
  timeline?: string;
  budget?: string;
  // Tags the calling form wants on the contact, replacing the default.
  tags?: string[];
  /** One extra tag added on top of the usual ones: the offer the lead came in for (Jakzwite HQ values deals by it). */
  offerTag?: string;
};

/** Sanitise caller-supplied tags: trimmed, deduped, bounded. */
function cleanTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  for (const raw of value) {
    if (typeof raw !== "string") continue;
    const tag = raw.trim().slice(0, 60);
    if (tag) seen.add(tag);
    if (seen.size >= 10) break;
  }
  return [...seen];
}

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

/** Loose on format, strict on "is there actually a number here". */
function isPhone(value: string): boolean {
  return (value.match(/\d/g) || []).length >= 10;
}

/** POST a JSON body with a hard timeout so a slow upstream can't hang the route. */
async function postJson(url: string, body: unknown, headers: Record<string, string>) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeout);
  }
}

async function forwardToWebhook(webhookUrl: string, lead: Lead) {
  const [firstFromName, ...rest] = lead.name.trim().split(/\s+/);
  const res = await postJson(webhookUrl, {
    ...lead,
    // Prefer the wizard's explicit parts; fall back to splitting the full name.
    firstName: lead.firstName || firstFromName,
    lastName: lead.lastName || rest.join(" ") || undefined,
    // Sent both ways: an array for Workflow "Add Tag" steps that accept one,
    // and a comma-joined string for the simpler custom-value mappings.
    tags: [...(lead.tags ?? []), ...(lead.offerTag ? [lead.offerTag] : [])],
    tagList: [...(lead.tags ?? []), ...(lead.offerTag ? [lead.offerTag] : [])].join(","),
    submittedAt: new Date().toISOString(),
  }, {});
  if (!res.ok) throw new Error(`GHL webhook responded ${res.status}`);
}

/**
 * Tags already on this person's contact. GoHighLevel's upsert replaces a
 * contact's tags with the ones it is sent, so these are sent back along with
 * the new ones. Best-effort: if the lookup fails the lead is still saved.
 */
async function existingTags(token: string, locationId: string, lead: Lead): Promise<string[]> {
  const query = new URLSearchParams({ locationId });
  if (lead.email) query.set("email", lead.email);
  if (lead.phone) query.set("number", lead.phone);
  try {
    const res = await fetch(`${GHL_API_BASE}/contacts/search/duplicate?${query}`, {
      headers: { Authorization: `Bearer ${token}`, Version: GHL_API_VERSION, Accept: "application/json" },
      cache: "no-store",
      signal: AbortSignal.timeout(5_000),
    });
    if (!res.ok) throw new Error(`GHL responded ${res.status}`);
    const json = (await res.json()) as { contact?: { tags?: unknown } | null };
    const tags = json?.contact?.tags;
    return Array.isArray(tags) ? tags.filter((t): t is string => typeof t === "string") : [];
  } catch (err) {
    console.warn("[book-call] could not read existing tags, so any the contact had may be replaced:", err);
    return [];
  }
}

async function upsertContact(token: string, locationId: string, lead: Lead) {
  const [firstName, ...rest] = lead.name.trim().split(/\s+/);
  // Forms that name their own tags replace the default; otherwise this is a
  // booking enquiry.
  const defaults = ["book-a-call"];
  if (process.env.GHL_BOOKING_TAG) defaults.push(process.env.GHL_BOOKING_TAG);

  const tags = lead.tags?.length ? [...lead.tags] : defaults;
  if (lead.interest) tags.push(lead.interest);
  if (lead.offerTag) tags.push(lead.offerTag);

  // Keep what's already on the contact. The exception is the marketing tag on a
  // new 27 for 2027 application: the box on this application decides that.
  for (const tag of await existingTags(token, locationId, lead)) {
    if (tag === MARKETING_TAG && tags.includes(LEAD_TAG)) continue;
    if (!tags.includes(tag)) tags.push(tag);
  }

  const res = await postJson(
    `${GHL_API_BASE}/contacts/upsert`,
    {
      locationId,
      name: lead.name,
      firstName,
      lastName: rest.join(" ") || undefined,
      email: lead.email,
      phone: lead.phone || undefined,
      companyName: lead.company || undefined,
      source: lead.source || "Website — Book a call",
      tags,
    },
    {
      Authorization: `Bearer ${token}`,
      Version: GHL_API_VERSION,
      Accept: "application/json",
    },
  );

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`GHL contacts API responded ${res.status} ${detail.slice(0, 200)}`);
  }

  const json = (await res.json().catch(() => null)) as
    | { contact?: { id?: string } }
    | null;
  const contactId = json?.contact?.id;

  // The upsert body has no field for free text, so the enquiry itself goes on
  // as a note. Best-effort: the lead is already saved, so a failure here is
  // logged rather than shown to the visitor as a failed submission.
  if (lead.message) {
    if (!contactId) {
      console.warn("[book-call] upsert returned no contact id — note not added");
      return contactId;
    }
    const noteRes = await postJson(
      `${GHL_API_BASE}/contacts/${contactId}/notes`,
      { body: `${lead.source || "Website"}:\n\n${lead.message}` },
      {
        Authorization: `Bearer ${token}`,
        Version: GHL_API_VERSION,
        Accept: "application/json",
      },
    ).catch((err) => {
      console.warn("[book-call] note request failed:", err);
      return null;
    });
    if (noteRes && !noteRes.ok) {
      console.warn(`[book-call] note not added: GHL responded ${noteRes.status}`);
    }
  }

  return contactId;
}

export async function POST(req: Request) {
  let data: Partial<Lead> & { hp_check?: string; meta?: unknown };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: people never see this field. It used to be called
  // "company_website", which browsers autofilled, so real leads were binned
  // (15 Dec 2026). The name now means nothing to autofill, and the old key is
  // ignored. 27 for 2027 applications are never binned: they're entries in a
  // draw, so a filled trap only tags the contact for a person to check.
  const trapped = typeof data.hp_check === "string" && data.hp_check.trim() !== "";
  const keepAnyway = trapped && cleanTags(data.tags).includes(LEAD_TAG);
  if (trapped && !keepAnyway) {
    console.warn("[book-call] rejected: honeypot filled, not delivered");
    return NextResponse.json({ ok: true });
  }
  if (keepAnyway) console.warn("[book-call] honeypot filled on a 27 for 2027 application: delivering with a check-spam tag");

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const phone = (data.phone || "").trim();
  // A name plus a way to reach them: a valid email, or (for forms like
  // /trades that only ask for a number) a phone number. An email that is
  // given must still be valid.
  if (!name || (email ? !isEmail(email) : !isPhone(phone))) {
    return NextResponse.json(
      { ok: false, error: "Please enter your name and a valid email or phone number." },
      { status: 422 },
    );
  }

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "") || undefined;
  const lead: Lead = {
    name,
    email: email || undefined,
    phone: phone || undefined,
    company: (data.company || "").trim() || undefined,
    interest: (data.interest || "").trim() || undefined,
    message: (data.message || "").trim() || undefined,
    source: (data.source || "").trim() || "Website — Book a call",
    // Extended wizard fields (all optional).
    firstName: str(data.firstName),
    lastName: str(data.lastName),
    businessName: str(data.businessName),
    industry: str(data.industry),
    role: str(data.role),
    website: str(data.website),
    noWebsite: data.noWebsite === true ? true : undefined,
    primaryFocus: str(data.primaryFocus),
    bottleneck: str(data.bottleneck),
    aiExperience: str(data.aiExperience),
    vision: str(data.vision),
    timeline: str(data.timeline),
    budget: str(data.budget),
    tags: keepAnyway ? [...cleanTags(data.tags), "check-spam"] : cleanTags(data.tags),
    offerTag: cleanTags([data.offerTag])[0],
  };

  const webhookUrl = process.env.GHL_WEBHOOK_URL?.trim();
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();

  // Which credentials the deploy can see, without ever printing them. This is
  // the first thing to read in the Vercel log when a lead doesn't show up.
  console.log(
    `[book-call] config: webhook=${webhookUrl ? (/^https?:\/\//.test(webhookUrl) ? "url" : "SET-BUT-NOT-A-URL") : "unset"} token=${token ? "set" : "unset"} location=${locationId ? "set" : "unset"}`,
  );

  // A non-URL webhook value (e.g. a pit- token pasted into the wrong variable)
  // would throw on fetch and 502 every lead. Ignore it and use the API instead.
  const usableWebhook = webhookUrl && /^https?:\/\//.test(webhookUrl) ? webhookUrl : undefined;
  if (webhookUrl && !usableWebhook) {
    console.error("[book-call] GHL_WEBHOOK_URL is not an http(s) URL — ignoring it; falling back to the Contacts API");
  }

  // Once the lead is safely in GoHighLevel, also send it to Meta's
  // Conversions API (after the response, so the visitor never waits on Meta).
  const metaCtx = readMetaContext(data.meta);
  const reportToMeta = () =>
    after(() =>
      sendMetaLead(
        req,
        {
          email: lead.email,
          phone: lead.phone,
          firstName: lead.firstName || lead.name.split(/\s+/)[0],
          lastName: lead.lastName || lead.name.split(/\s+/).slice(1).join(" ") || undefined,
          source: lead.source,
          industry: lead.industry,
        },
        metaCtx,
      ),
    );

  try {
    if (usableWebhook) {
      // NB: a GHL Inbound Webhook accepts the POST and returns 2xx whether or
      // not its Workflow is published or has a "Create Contact" action — so a
      // 200 here does NOT prove a contact was created. Say so in the log.
      await forwardToWebhook(usableWebhook, lead);
      console.log(
        `[book-call] delivered via webhook (${lead.email || lead.phone}): contact creation depends on the GHL Workflow`,
      );
      reportToMeta();
      return NextResponse.json({ ok: true, via: "webhook" });
    }
    if (token && locationId) {
      const contactId = await upsertContact(token, locationId, lead);
      console.log(`[book-call] delivered via contacts API (${lead.email || lead.phone}): contact ${contactId ?? "id unknown"}`);
      reportToMeta();
      // A signed handle so the /trades form can add its qualifying answers to
      // this contact afterwards (see /api/trades-answers). Never the raw id alone.
      const answersToken = contactId ? signContactId(contactId, token) : undefined;
      return NextResponse.json({ ok: true, via: "contacts-api", answersToken });
    }
    console.error("[book-call] NOT DELIVERED: no GHL_WEBHOOK_URL and no GHL_API_TOKEN + GHL_LOCATION_ID");

    // Not configured yet.
    if (process.env.NODE_ENV !== "production") {
      console.warn("[book-call] GHL not configured — lead not delivered:", lead);
      return NextResponse.json({ ok: true, delivered: false });
    }
    return NextResponse.json(
      { ok: false, error: "Booking is not configured yet." },
      { status: 503 },
    );
  } catch (err) {
    console.error("[book-call] delivery failed:", err);
    return NextResponse.json(
      { ok: false, error: "Something went wrong sending your details. Please try again or email us." },
      { status: 502 },
    );
  }
}
