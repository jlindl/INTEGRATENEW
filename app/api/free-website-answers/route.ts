import { NextResponse } from "next/server";
import { verifyContactToken } from "@/lib/leadAnswers";
import { APPLIED_TAG, LEAD_SOURCE, MARKETING_TAG } from "@/lib/freeWebsite2027";

/**
 * POST /api/free-website-answers: the rest of a /free-website application.
 * The lead is already in GoHighLevel from step 1 (/api/book-call, tagged
 * free-website-2027). This adds the business, design and aftercare answers to
 * the same contact as a note, and tags it free-website-2027-applied so a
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

export async function POST(req: Request) {
  const token = process.env.GHL_API_TOKEN?.trim();
  const locationId = process.env.GHL_LOCATION_ID?.trim();
  if (!token || !locationId) return NextResponse.json({ ok: false, error: "Not configured." }, { status: 503 });

  let data: { answersToken?: unknown; message?: unknown; marketing?: unknown };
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
