"use client";

/**
 * Cookie-based tracking (Google Analytics, the Meta Pixel, the cookie banner
 * and the contact click tracker), left off on pages that don't need it.
 *
 * /trades only gets visitors from our own ads, so Meta already knows who they
 * are and retargeting runs off ad audiences (video viewers, engagers). The
 * page sets no cookies, so it needs no banner and the whole screen goes to
 * the video and form. The lead still reaches Meta from the server when they
 * submit (lib/metaCapi), and Vercel's cookieless analytics still count visits.
 */
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const NO_COOKIE_TRACKING = ["/trades"];

export function ConsentTracking({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "";
  if (NO_COOKIE_TRACKING.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return null;
  return <>{children}</>;
}
