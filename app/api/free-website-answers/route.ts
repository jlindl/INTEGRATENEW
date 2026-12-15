import { NextResponse } from "next/server";
import { verifyContactToken } from "@/lib/leadAnswers";
import { APPLIED_TAG, GHL_FIELDS, LEAD_SOURCE, MARKETING_TAG, type AnswerKey } from "@/lib/freeWebsite2027";

/**
 * POST /api/free-website-answers: the rest of a /free-website application.
 * The lead is already in GoHighLevel from step 1 (/api/book-call, tagged
 * free-website-2027). This adds the business, design and aftercare answers to
 * the same contact, each in its own field (GHL_FIELDS) and together as a note, and tags it free-website-2027-applied so a
 * finished application can be told apart from one that stopped after step 1.
 *
 * The contact is named by the signed token /api/book-call returned, so this
 * route can't write to any other contact.
 */

export const runtime = "nodejs";

const GHL_API_BASE = process.env.GHL_API_BASE || "https://services.leadconnectorhq.com";
const HEADERS = (token: string) => ({
  Authorization: `Bearer ${token}`,
  Version: "2021-07-28",
  Accept: "application/json",
  "Content-Type": "application/json",
});

async function call(url: string, init: RequestInit) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

/** Custom field ids by name. Cached per instance once every field we need exists. */
let fieldIds: Map<string, string> | null = null;
async function loadFieldIds(token: string, locationId: string) {
  if (fieldIds) return fieldIds;
  const res = await call(`${GHL_API_BASE}/locations/${locationId}/customFields?model=contact`, { headers: HEADERS(token) });
  if (!res.ok) throw new Error(`customFields: GHL ${res.status}`);
  const json = (await res.json()) as { customFields?: Array<{ id: string; name: string }> };
  const ids = new Map((json.customFields ?? []).map((c) => [c.name.trim().toLowerCase(), c.id]));
  const missing = Object.values(GHL_FIELDS).filter((name) => !ids.has(name.toLowerCase()));
  if (missing.length) console.warn(`[free-website-answers] GHL has no contact field named: ${missing.join(", ")}`);
  else fieldIds = ids;
  return ids;
}

/**
 * Put each answer in its own GHL field. Never throws: the note already holds
 * every answer, so a problem here must not fail someone's application.
 */
async function saveFields(contactId: string, raw: unknown, token: string, locationId: string) {
  if (!raw || typeof raw !== "object") return;
  const given = raw as Record<string, unknown>;
  const clean = (key: string, max: number) => {
    const v = given[key];
    return typeof v === "string" ? v.trim().slice(0, max) : "";
  };
  try {
    const update: Record<string, unknown> = {};
    const business = clean("business", 120);
    const town = clean("town", 80);
    if (business) update.companyName = business;
    if (town) update.city = town;
    const ids = await loadFieldIds(token, locationId).catch((err) => {
      console.warn("[free-website-answers] couldn't list custom fields:", err);
      return new Map<string, string>();
    });
    const customFields = (Object.keys(GHL_FIELDS) as AnswerKey[]).flatMap((key) => {
      const id = ids.get(GHL_FIELDS[key].toLowerCase());
      const value = clean(key, 2000);
      return id && value ? [{ id, field_value: value }] : [];
    });
    if (customFields.length) update.customFields = customFields;
    if (!Object.keys(update).length) return;
    const res = await call(`${GHL_API_BASE}/contacts/${contactId}`, { method: "PUT", headers: HEADERS(token), body: JSON.stringify(update) });
    if (!res.ok) throw new Error(`update contact: GHL ${res.status} ${(await res.text().catch(() => "")).slice(0, 200)}`);
    console.log(`[free-website-answers] saved ${customFields.length} custom fields for contact ${contactId}`);
  } catch (err) {
    console.warn("[free-website-answers] fields not saved (answers are in the note):", err);
  }
}

export async function POST(req: Request) {
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return NextResponse.json({ ok: false, error: "Not configured." }, { status: 503 });

  let data: { answersToken?: unknown; message?: unknown; marketing?: unknown; answers?: unknown };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const contactId = verifyContactToken(data.answersToken, token);
  if (!contactId) return NextResponse.json({ ok: false, error: "This form has expired. Please refresh the page and send it again." }, { status: 403 });
  // Someone went back and unticked the marketing box: take the tag off.
  if (data.marketing === false && data.message === undefined) {
    try {
      const off = await call(`${GHL_API_BASE}/contacts/${contactId}/tags`, {
        method: "DELETE",
        headers: HEADERS(token),
        body: JSON.stringify({ tags: [MARKETING_TAG] }),
      });
      if (!off.ok) throw new Error(`remove tag: GHL ${off.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[free-website-answers] marketing tag not removed:", err);
      return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 502 });
    }
  }

  const message = typeof data.message === "string" ? data.message.trim().slice(0, 5000) : "";
  if (!message) return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });

  try {
    const note = await call(`${GHL_API_BASE}/contacts/${contactId}/notes`, {
      method: "POST",
      headers: HEADERS(token),
      body: JSON.stringify({ body: `${LEAD_SOURCE}:\n\n${message}` }),
    });
    if (!note.ok) throw new Error(`note: GHL ${note.status} ${(await note.text().catch(() => "")).slice(0, 200)}`);
    // Before the tag, so a workflow that starts on the tag can use the fields.
    await saveFields(contactId, data.answers, token, locationId);
    const tag = await call(`${GHL_API_BASE}/contacts/${contactId}/tags`, {
      method: "POST",
      headers: HEADERS(token),
      body: JSON.stringify({ tags: [APPLIED_TAG] }),
    });
    if (!tag.ok) console.warn(`[free-website-answers] tag not added: GHL ${tag.status}`);
    console.log(`[free-website-answers] application completed for contact ${contactId}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[free-website-answers] failed:", err);
    return NextResponse.json({ ok: false, error: "Something went wrong. Please try again." }, { status: 502 });
  }
}
