import { NextResponse } from "next/server";
import { verifyContactToken } from "@/lib/leadAnswers";
import { cleanAnswers, questionsFor, type Funnel } from "@/lib/leadQuestions";

/**
 * POST /api/trades-answers: the /trades form's second step. The lead is
 * already in GoHighLevel from /api/book-call; this adds their qualifying
 * answers to the same contact, as custom fields (named as in QUESTIONS) and as
 * a note, so nothing is lost if a field is missing in GHL.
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

export async function POST(req: Request) {
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return NextResponse.json({ ok: false, error: "Not configured." }, { status: 503 });

  let data: { answersToken?: unknown; answers?: unknown; funnel?: unknown; company?: unknown };
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const contactId = verifyContactToken(data.answersToken, token);
  if (!contactId) return NextResponse.json({ ok: false, error: "This form has expired. Please send it again." }, { status: 403 });
  const funnel: Funnel = data.funnel === "ecommerce" ? "ecommerce" : "trades";
  const answers = cleanAnswers(data.answers, funnel);
  const given = questionsFor(funnel).filter((q) => answers[q.key]);
  // The /trades quiz asks the business name after the contact details, so it comes in here.
  const company = typeof data.company === "string" ? data.company.trim().slice(0, 120) : "";
  if (!given.length && !company) return NextResponse.json({ ok: true });

  let ids = await loadFieldIds(token, locationId);
  // A field made in GHL after this instance cached the list: look again once.
  if (given.some((q) => !ids.has(q.field.toLowerCase()))) {
    fieldIds = null;
    ids = await loadFieldIds(token, locationId);
    const missing = given.filter((q) => !ids.has(q.field.toLowerCase())).map((q) => q.field);
    if (missing.length) console.warn(`[trades-answers] GHL has no contact field named: ${missing.join(", ")}. Make them in GHL so Jakzwite HQ can score the lead.`);
  }
  const customFields = given.map((q) => {
    const id = ids.get(q.field.toLowerCase());
    return id ? { id, field_value: answers[q.key] } : { key: q.key, field_value: answers[q.key] };
  });

  try {
    const res = await call(`${GHL_API_BASE}/contacts/${contactId}`, { method: "PUT", headers: HEADERS(token), body: JSON.stringify(company ? { customFields, companyName: company } : { customFields }) });
    if (!res.ok) console.error(`[trades-answers] fields not saved: GHL ${res.status} ${(await res.text().catch(() => "")).slice(0, 200)}`);
    const note = await call(`${GHL_API_BASE}/contacts/${contactId}/notes`, {
      method: "POST",
      headers: HEADERS(token),
      body: JSON.stringify({ body: `${funnel === "ecommerce" ? "Ecommerce" : "Trades"} landing page answers:\n\n${[company ? `Business: ${company}` : "", ...given.map((q) => `${q.field}: ${answers[q.key]}`)].filter(Boolean).join("\n")}` }),
    });
    if (!note.ok) console.warn(`[trades-answers] note not added: GHL ${note.status}`);
    if (!res.ok && !note.ok) throw new Error("GHL refused both writes");
    console.log(`[trades-answers] saved ${given.length} answers for contact ${contactId}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[trades-answers] failed:", err);
    return NextResponse.json({ ok: false, error: "Couldn't save that. Your details are in though, so I'll still be in touch." }, { status: 502 });
  }
}
