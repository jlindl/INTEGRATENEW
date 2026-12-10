import { NextResponse, after } from "next/server";
import { verifyContactToken } from "@/lib/leadAnswers";
import { cleanAnswers, questionsFor, type Funnel } from "@/lib/leadQuestions";
import { readMetaContext, sendMetaLead } from "@/lib/metaCapi";

/**
 * POST /api/trades-answers: every step of the one-question-at-a-time /trades
 * (and /ecommerce) form after the email step. The contact is made in
 * GoHighLevel by /api/book-call at the email step; each later "Next" sends
 * just what's new to the same contact here:
 *
 *   contact.company   business name (companyName)
 *   contact.phone     mobile; with qualify: true this also adds the offer tag
 *                     ("Quote engine" or "Ecommerce"), which starts the GHL
 *                     thank-you SMS + email workflow, and sends Meta the Lead
 *   contact.website   website
 *   answers           the tap questions so far, as custom fields (named as in
 *                     QUESTIONS); with final: true a summary note is added too
 *
 * The contact is named by the signed token /api/book-call returned, so this
 * route can't be used to write to any other contact.
 */

export const runtime = "nodejs";

const GHL_API_BASE = process.env.GHL_API_BASE || "https://services.leadconnectorhq.com";
const HEADERS = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Version: "2021-07-28",
  Accept: "application/json",
  "Content-Type": "application/json",
});

/** The offer tag per funnel, set here so the browser can't add any other tag. */
const OFFER_TAG: Record<Funnel, string> = { trades: "Quote engine", ecommerce: "Ecommerce" };

async function call(url: string, init: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

/** Field ids by name, so the write doesn't depend on GHL's key format. Cached per instance. */
let fieldIds: Promise<Map<string, string>> | null = null;
function loadFieldIds(token: string, locationId: string) {
  fieldIds ??= call(`${GHL_API_BASE}/locations/${locationId}/customFields?model=contact`, { headers: HEADERS(token) })
    .then(async (res) => {
      if (!res.ok) throw new Error(`customFields ${res.status}`);
      const json = (await res.json()) as { customFields?: Array<{ id: string; name: string }> };
      return new Map((json.customFields ?? []).map((f) => [f.name.trim().toLowerCase(), f.id]));
    })
    .catch((err) => {
      console.warn("[trades-answers] couldn't list custom fields, writing by key:", err);
      fieldIds = null;
      return new Map<string, string>();
    });
  return fieldIds;
}

const clip = (v: unknown, max = 200) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined);
const isPhone = (v: string) => (v.match(/\d/g) || []).length >= 10;

export async function POST(req: Request) {
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return NextResponse.json({ ok: false, error: "Not configured." }, { status: 503 });

  let data: {
    answersToken?: unknown;
    answers?: unknown;
    funnel?: unknown;
    contact?: unknown;
    qualify?: unknown;
    final?: unknown;
    meta?: unknown;
    identity?: unknown;
  };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const contactId = verifyContactToken(data.answersToken, token);
  if (!contactId) return NextResponse.json({ ok: false, error: "This form has expired. Please refresh and start again." }, { status: 403 });
  const funnel: Funnel = data.funnel === "ecommerce" ? "ecommerce" : "trades";

  const raw = data.contact && typeof data.contact === "object" ? (data.contact as Record<string, unknown>) : {};
  const company = clip(raw.company, 120);
  const website = clip(raw.website, 300);
  const phone = clip(raw.phone, 40);
  if (phone && !isPhone(phone)) return NextResponse.json({ ok: false, error: "Please enter a number we can call you on." }, { status: 422 });

  const answers = cleanAnswers(data.answers, funnel);
  const given = questionsFor(funnel).filter((q) => answers[q.key]);

  let customFields: Array<{ id?: string; key?: string; field_value: string }> = [];
  if (given.length) {
    let ids = await loadFieldIds(token, locationId);
    // A field made in GHL after this instance cached the list: look again once.
    if (given.some((q) => !ids.has(q.field.toLowerCase()))) {
      fieldIds = null;
      ids = await loadFieldIds(token, locationId);
      const missing = given.filter((q) => !ids.has(q.field.toLowerCase())).map((q) => q.field);
      if (missing.length) console.warn(`[trades-answers] GHL has no contact field named: ${missing.join(", ")}. Make them in GHL so Jakzwite HQ can score the lead.`);
    }
    customFields = given.map((q) => {
      const id = ids.get(q.field.toLowerCase());
      return id ? { id, field_value: answers[q.key]! } : { key: q.key, field_value: answers[q.key]! };
    });
  }

  const update: Record<string, unknown> = {};
  if (company) update.companyName = company;
  if (website) update.website = website;
  if (phone) update.phone = phone;
  if (customFields.length) update.customFields = customFields;

  const notes: string[] = [];
  try {
    if (Object.keys(update).length) {
      let res = await call(`${GHL_API_BASE}/contacts/${contactId}`, { method: "PUT", headers: HEADERS(token), body: JSON.stringify(update) });
      // A number already on another contact is refused when the location blocks duplicates.
      // Save everything else, and keep the number as a note so Jack can still call it.
      if (!res.ok && phone) {
        console.warn(`[trades-answers] phone refused: GHL ${res.status} ${(await res.text().catch(() => "")).slice(0, 200)}`);
        delete update.phone;
        notes.push(`Mobile from the form: ${phone} (GHL wouldn't save it on the contact, probably already on another contact)`);
        res = Object.keys(update).length
          ? await call(`${GHL_API_BASE}/contacts/${contactId}`, { method: "PUT", headers: HEADERS(token), body: JSON.stringify(update) })
          : res;
      }
      if (!res.ok && Object.keys(update).length) {
        const detail = (await res.text().catch(() => "")).slice(0, 200);
        throw new Error(`GHL update ${res.status} ${detail}`);
      }
    }

    if (data.qualify === true) {
      const tag = await call(`${GHL_API_BASE}/contacts/${contactId}/tags`, {
        method: "POST",
        headers: HEADERS(token),
        body: JSON.stringify({ tags: [OFFER_TAG[funnel]] }),
      });
      if (!tag.ok) throw new Error(`GHL tag ${tag.status} ${(await tag.text().catch(() => "")).slice(0, 200)}`);

      // The Lead the ads optimise for, now there's a number to call. After the response,
      // so the visitor never waits on Meta. Shares its event id with the browser pixel.
      const id = data.identity && typeof data.identity === "object" ? (data.identity as Record<string, unknown>) : {};
      const metaCtx = readMetaContext(data.meta);
      after(() =>
        sendMetaLead(
          req,
          {
            email: clip(id.email),
            phone,
            firstName: clip(id.firstName, 80),
            lastName: clip(id.lastName, 80),
            source: clip(id.source),
            industry: clip(id.industry, 80),
          },
          metaCtx,
        ),
      );
    }

    if (data.final === true && given.length) {
      notes.push(`${funnel === "ecommerce" ? "Ecommerce" : "Trades"} landing page answers:\n\n${given.map((q) => `${q.field}: ${answers[q.key]}`).join("\n")}`);
    }
    for (const body of notes) {
      const note = await call(`${GHL_API_BASE}/contacts/${contactId}/notes`, { method: "POST", headers: HEADERS(token), body: JSON.stringify({ body }) });
      if (!note.ok) console.warn(`[trades-answers] note not added: GHL ${note.status}`);
    }

    console.log(
      `[trades-answers] contact ${contactId}: ${[company && "business", phone && "phone", website && "website", given.length && `${given.length} answers`, data.qualify === true && "offer tag"].filter(Boolean).join(", ") || "nothing new"}`,
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[trades-answers] failed:", err);
    return NextResponse.json({ ok: false, error: "Couldn't save that. Please try again." }, { status: 502 });
  }
}
