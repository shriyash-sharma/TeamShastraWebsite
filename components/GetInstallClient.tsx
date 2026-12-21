"use client";

import { useEffect } from "react";
import { captureReferralFromLocation } from "@/lib/referral-browser";

type Props = {
  playHref: string;
  signupHref: string;
};

/** Saves the partner code, then sends Android to Play and every other device to sign-up. */
export function GetInstallClient({ playHref, signupHref }: Props) {
  useEffect(() => {
    captureReferralFromLocation();
    if (process.env.NODE_ENV !== "production" && (window as Window & { __tsHoldGetRedirect?: boolean }).__tsHoldGetRedirect) {
      return;
    }
    const android = /Android/i.test(navigator.userAgent);
    window.location.replace(android ? playHref : signupHref);
  }, [playHref, signupHref]);

  return null;
}
