"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureReferralFromLocation, rewriteInstallAnchor, syncReferralWithConsent } from "@/lib/referral-browser";

function onInstallIntent(event: Event) {
  const target = event.target;
  if (!(target instanceof Element)) return;
  const anchor = target.closest("a");
  if (anchor instanceof HTMLAnchorElement) rewriteInstallAnchor(anchor);
}

/**
 * Keeps ?ref= for later visits and tags Play Store / sign-up links just before they are used,
 * so Header and existing buttons need no edits. Server HTML stays clean for crawlers and no-JS.
 */
export function ReferralLinks() {
  const pathname = usePathname();

  useEffect(() => {
    captureReferralFromLocation();
  }, [pathname]);

  useEffect(() => {
    const onConsent = () => syncReferralWithConsent();
    window.addEventListener("ts-cookie-consent", onConsent);
    document.addEventListener("pointerdown", onInstallIntent, true);
    document.addEventListener("focusin", onInstallIntent, true);
    document.addEventListener("click", onInstallIntent, true);
    document.documentElement.setAttribute("data-ts-referral", "ready");
    return () => {
      window.removeEventListener("ts-cookie-consent", onConsent);
      document.removeEventListener("pointerdown", onInstallIntent, true);
      document.removeEventListener("focusin", onInstallIntent, true);
      document.removeEventListener("click", onInstallIntent, true);
      document.documentElement.removeAttribute("data-ts-referral");
    };
  }, []);

  return null;
}
