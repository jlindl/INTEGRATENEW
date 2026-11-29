import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

/** Signed handles for the /trades form's second step. Server only: the secret never reaches the browser. */
const TTL_MS = 2 * 60 * 60 * 1000;

/** contactId.expiry.signature, signed with a server-only secret. */
export function signContactId(contactId: string, secret: string, now = Date.now()): string {
  const exp = String(now + TTL_MS);
  const sig = createHmac("sha256", secret).update(`${contactId}.${exp}`).digest("base64url");
  return `${contactId}.${exp}.${sig}`;
}

/** The contact id when the token is genuine and not expired, otherwise null. */
export function verifyContactToken(token: unknown, secret: string, now = Date.now()): string | null {
  if (typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [contactId, exp, sig] = parts;
  if (!/^[A-Za-z0-9]{6,64}$/.test(contactId) || !/^\d+$/.test(exp) || Number(exp) < now) return null;
  const want = createHmac("sha256", secret).update(`${contactId}.${exp}`).digest();
  const got = Buffer.from(sig, "base64url");
  return got.length === want.length && timingSafeEqual(got, want) ? contactId : null;
}
