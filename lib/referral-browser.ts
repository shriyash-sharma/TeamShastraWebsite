import {
  captureReferralFromSearch,
  consentChoiceFromStorage,
  hasReferralConsent,
  readKeptReferral,
  readReferralRecord,
  referralChangedEvent,
  referralStorageKey,
  srcForKeptReferral,
  srcForPath,
  taggedHref,
  writeReferralRecord,
  type ReferralRecord
} from "./referral";

function stores() {
  return { local: window.localStorage, session: window.sessionStorage };
}

export function referralConsentGranted(): boolean {
  try {
    return hasReferralConsent(consentChoiceFromStorage((key) => window.localStorage.getItem(key)));
  } catch {
    return false;
  }
}

export function notifyReferralChanged() {
  window.dispatchEvent(new Event(referralChangedEvent));
}

export function captureReferralFromLocation(now = Date.now()): ReferralRecord | null {
  const record = captureReferralFromSearch(window.location.search, stores(), {
    persist: referralConsentGranted(),
    now
  });
  notifyReferralChanged();
  return record;
}

export function currentReferral(): ReferralRecord | null {
  return readKeptReferral(stores(), referralConsentGranted());
}

/** After the visitor accepts analytics, keep the visit's code for 30 days. After decline, drop the 30-day copy. */
export function syncReferralWithConsent() {
  const persist = referralConsentGranted();
  const now = Date.now();
  const record =
    readReferralRecord(window.sessionStorage, now, true) ?? readReferralRecord(window.localStorage, now, true);
  if (!record) {
    if (!persist) window.localStorage.removeItem(referralStorageKey);
    notifyReferralChanged();
    return;
  }
  writeReferralRecord(window.sessionStorage, record);
  if (persist) writeReferralRecord(window.localStorage, record);
  else window.localStorage.removeItem(referralStorageKey);
  notifyReferralChanged();
}

export function currentTagSrc(): string {
  return srcForKeptReferral(currentReferral(), srcForPath(window.location.pathname));
}

export function rewriteInstallAnchor(anchor: HTMLAnchorElement) {
  const href = anchor.getAttribute("href");
  if (!href) return;
  const next = taggedHref(href, currentReferral()?.code ?? null, currentTagSrc());
  if (next && anchor.getAttribute("href") !== next) anchor.setAttribute("href", next);
}

