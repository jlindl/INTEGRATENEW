import "server-only";

/**
 * The /trades booking link follow-up.
 *
 * Two minutes after a lead sends their contact details on /trades, check
 * whether that number already has a booking in GoHighLevel. If not, send them
 * the booking link, so anyone who stops before the calendar still gets it.
 *
 * Runs from /api/book-call with next/server's after(), so the visitor never
 * waits on it (the route's maxDuration covers the two minute wait). It tries
 * WhatsApp first and falls back to SMS, because WhatsApp only accepts free
 * text inside an open conversation. When the link goes out the contact gets
 * the "Booking link sent" tag, so GHL and Jakzwite HQ can see it.
 *
 * TRADES_FOLLOWUP=off turns it off. TRADES_FOLLOWUP_DELAY_MS changes the wait
 * (for testing). The link is NEXT_PUBLIC_TRADES_BOOKING_URL or the GHL
 * "Integrate AI meeting" calendar, the same one the form shows.
 */

const GHL_API_BASE = process.env.GHL_API_BASE || "https://services.leadconnectorhq.com";
const DELAY_MS = Number(process.env.TRADES_FOLLOWUP_DELAY_MS) || 2 * 60 * 1000;
export const BOOKING_URL =
  process.env.NEXT_PUBLIC_TRADES_BOOKING_URL?.trim() && process.env.NEXT_PUBLIC_TRADES_BOOKING_URL.trim() !== "off"
    ? process.env.NEXT_PUBLIC_TRADES_BOOKING_URL.trim()
    : "https://api.leadconnectorhq.com/widget/bookings/integrate-ai-meeting";
export const LINK_SENT_TAG = "Booking link sent";

const headers = (token: string, version = "2021-07-28") => ({
  Authorization: `Bearer ${token}`,
  Version: version,
  Accept: "application/json",
  "Content-Type": "application/json",
});

async function call(url: string, init: RequestInit) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), 10_000);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(t);
  }
}

/** UK mobile to E.164: "07700 900123" becomes "+447700900123". */
export function e164(phone: string): string {
  let d = phone.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) return d;
  d = d.replace(/\D/g, "");
  if (d.startsWith("00")) return `+${d.slice(2)}`;
  if (d.startsWith("0")) return `+44${d.slice(1)}`;
  if (d.startsWith("44")) return `+${d}`;
  return `+${d}`;
}

/** Contacts in GHL holding this number (the lead's own, plus any duplicate). */
async function contactsForNumber(token: string, locationId: string, contactId: string, phone: string) {
  const ids = new Set([contactId]);
  try {
    const res = await call(
      `${GHL_API_BASE}/contacts/search/duplicate?locationId=${encodeURIComponent(locationId)}&number=${encodeURIComponent(e164(phone))}`,
      { headers: headers(token) },
    );
    if (res.ok) {
      const json = (await res.json()) as { contact?: { id?: string } | null };
      if (json.contact?.id) ids.add(json.contact.id);
    }
  } catch (err) {
    console.warn("[trades-followup] duplicate lookup failed, checking the lead's own contact only:", err);
  }
  return [...ids];
}

type Appointment = { id?: string; appointmentStatus?: string; status?: string; deleted?: boolean };

/** True if any of these contacts has a live (not cancelled) appointment. Unknown counts as booked, so nobody gets chased by mistake. */
async function hasBooking(token: string, contactIds: string[]): Promise<boolean> {
  for (const id of contactIds) {
    const res = await call(`${GHL_API_BASE}/contacts/${id}/appointments`, { headers: headers(token) });
    if (!res.ok) {
      console.warn(`[trades-followup] couldn't read appointments for ${id} (GHL ${res.status}); not sending, to be safe`);
      return true;
    }
    const json = (await res.json()) as { events?: Appointment[] };
    const live = (json.events ?? []).filter((e) => {
      const s = (e.appointmentStatus || e.status || "").toLowerCase();
      return !e.deleted && s !== "cancelled" && s !== "invalid" && s !== "noshow";
    });
    if (live.length) return true;
  }
  return false;
}

async function send(token: string, contactId: string, type: "WhatsApp" | "SMS", message: string) {
  const res = await call(`${GHL_API_BASE}/conversations/messages`, {
    method: "POST",
    headers: headers(token, "2021-04-15"),
    body: JSON.stringify({ type, contactId, message }),
  });
  if (!res.ok) throw new Error(`${type} ${res.status} ${(await res.text().catch(() => "")).slice(0, 160)}`);
}

export function bookingLink(lead: { firstName?: string; lastName?: string; phone?: string; email?: string }) {
  const u = new URL(BOOKING_URL);
  if (lead.firstName) u.searchParams.set("first_name", lead.firstName);
  if (lead.lastName) u.searchParams.set("last_name", lead.lastName);
  if (lead.phone) u.searchParams.set("phone", lead.phone);
  if (lead.email) u.searchParams.set("email", lead.email);
  return u.toString();
}

export async function tradesBookingFollowUp(opts: {
  token: string;
  locationId: string;
  contactId: string;
  phone: string;
  firstName?: string;
  lastName?: string;
  email?: string;
}) {
  if (process.env.TRADES_FOLLOWUP?.trim().toLowerCase() === "off") return;
  await new Promise((r) => setTimeout(r, DELAY_MS));
  const { token, locationId, contactId } = opts;
  try {
    const ids = await contactsForNumber(token, locationId, contactId, opts.phone);
    if (await hasBooking(token, ids)) {
      console.log(`[trades-followup] ${contactId} already has a booking; no link sent`);
      return;
    }
    const link = bookingLink(opts);
    const message = `Hi ${opts.firstName || "there"}, it's Jack from Integrate. Thanks for filling in the form. Grab a time for a quick call here and I'll show you how we'd get you more booked quotes: ${link}`;
    let via: "WhatsApp" | "SMS" = "WhatsApp";
    try {
      await send(token, contactId, "WhatsApp", message);
    } catch (err) {
      console.warn("[trades-followup] WhatsApp not sent, trying SMS:", err instanceof Error ? err.message : err);
      via = "SMS";
      await send(token, contactId, "SMS", message);
    }
    const tag = await call(`${GHL_API_BASE}/contacts/${contactId}/tags`, {
      method: "POST",
      headers: headers(token),
      body: JSON.stringify({ tags: [LINK_SENT_TAG] }),
    });
    if (!tag.ok) console.warn(`[trades-followup] tag not added: GHL ${tag.status}`);
    console.log(`[trades-followup] booking link sent to ${contactId} by ${via}`);
  } catch (err) {
    console.error("[trades-followup] failed:", err);
  }
}
