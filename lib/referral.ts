import { androidPackage, appUrl, cookieConsentStorageKey, marketingUrl, playStoreUrl, signupUrl } from "./site";

/** 30 days, in milliseconds. */
export const REFERRAL_TTL_MS = 30 * 24 * 60 * 60 * 1000;
export const referralStorageKey = "ts_referral_v1";
export const referralChangedEvent = "ts-referral-changed";

const CODE_PATTERN = /^[A-Z0-9]{4,16}$/;
const SRC_PATTERN = /^[a-z0-9][a-z0-9_-]{0,79}$/;

export type ReferralRecord = {
  code: string;
  /** SRC from the same link as the code, if that link had a valid src. */
  src: string | null;
  savedAt: number;
};

export type KeyValueStore = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
};

/** Remove spaces, "-" and "_", then uppercase. Valid only if ^[A-Z0-9]{4,16}$. */
export function cleanReferralCode(raw: string | null | undefined): string | null {
  if (raw == null) return null;
  const cleaned = raw.replace(/[\s\-_]/g, "").toUpperCase();
  return CODE_PATTERN.test(cleaned) ? cleaned : null;
}

/** Lowercase, then valid only if ^[a-z0-9][a-z0-9_-]{0,79}$. */
export function cleanReferralSrc(raw: string | null | undefined): string | null {
  if (raw == null) return null;
  const cleaned = raw.trim().toLowerCase();
  return SRC_PATTERN.test(cleaned) ? cleaned : null;
}

/** Tools use tool-<slug>. Other pages use a short page name such as home or pricing. */
export function srcForPath(pathname: string): string {
  let path = pathname.split("?")[0] || "/";
  path = path.replace(/\/+$/, "") || "/";
  if (path === "/hi") path = "/";
  else if (path.startsWith("/hi/")) path = path.slice(3);

  if (path === "/") return "home";
  if (path === "/tools") return "tools";
  if (path === "/get") return "get";

  const tool = path.match(/^\/tools\/([a-z0-9]+(?:-[a-z0-9]+)*)$/);
  if (tool) return cleanReferralSrc(`tool-${tool[1]}`) ?? "tools";

  const last = path.split("/").filter(Boolean).pop() ?? "page";
  return cleanReferralSrc(last) ?? "page";
}

export function playStoreHref(code: string | null, src: string): string {
  const campaign = cleanReferralSrc(src) ?? "home";
  const referrer = code
    ? `utm_source=share&utm_medium=web&utm_content=${code}&utm_campaign=${campaign}`
    : `utm_source=website&utm_medium=web&utm_campaign=${campaign}`;
  return `${playStoreUrl}&referrer=${encodeURIComponent(referrer)}`;
}

export function signupHref(code: string | null, src: string): string {
  const campaign = cleanReferralSrc(src) ?? "home";
  const params = new URLSearchParams();
  if (code) params.set("ref", code);
  params.set("src", campaign);
  return `${signupUrl}?${params.toString()}`;
}

export function getPageHref(code: string | null, src: string): string {
  const campaign = cleanReferralSrc(src) ?? "home";
  const params = new URLSearchParams();
  if (code) params.set("ref", code);
  params.set("src", campaign);
  return `${marketingUrl}/get?${params.toString()}`;
}

export function isTeamShastraPlayHref(href: string): boolean {
  try {
    const url = new URL(href, marketingUrl);
    return url.hostname === "play.google.com" && url.searchParams.get("id") === androidPackage;
  } catch {
    return false;
  }
}

export function isSignupHref(href: string): boolean {
  try {
    const url = new URL(href, marketingUrl);
    return url.origin === appUrl && (url.pathname === "/signup" || url.pathname === "/signup/");
  } catch {
    return false;
  }
}

export function taggedHref(href: string, code: string | null, src: string): string | null {
  if (isTeamShastraPlayHref(href)) return playStoreHref(code, src);
  if (isSignupHref(href)) return signupHref(code, src);
  return null;
}

export function parseReferralRecord(raw: string | null, now: number, enforceTtl: boolean): ReferralRecord | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<ReferralRecord>;
    const code = cleanReferralCode(value.code ?? null);
    if (!code) return null;
    const savedAt = typeof value.savedAt === "number" ? value.savedAt : 0;
    if (enforceTtl && now - savedAt > REFERRAL_TTL_MS) return null;
    const src = value.src == null || value.src === "" ? null : cleanReferralSrc(value.src);
    return { code, src, savedAt };
  } catch {
    return null;
  }
}

export function writeReferralRecord(store: KeyValueStore, record: ReferralRecord): void {
  store.setItem(referralStorageKey, JSON.stringify(record));
}

export function readReferralRecord(store: KeyValueStore, now: number, enforceTtl: boolean): ReferralRecord | null {
  const record = parseReferralRecord(store.getItem(referralStorageKey), now, enforceTtl);
  if (!record) store.removeItem(referralStorageKey);
  return record;
}

/**
 * Latest valid ?ref= wins. A visit without a valid ref never clears a kept code.
 * Invalid src on that link is stored as null so the current page SRC is used later.
 */
export function captureReferralFromSearch(
  search: string,
  stores: { local: KeyValueStore; session: KeyValueStore },
  options: { persist: boolean; now?: number }
): ReferralRecord | null {
  const now = options.now ?? Date.now();
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const incoming = cleanReferralCode(params.get("ref"));
  if (incoming) {
    const record: ReferralRecord = {
      code: incoming,
      src: cleanReferralSrc(params.get("src")),
      savedAt: now
    };
    writeReferralRecord(stores.session, record);
    if (options.persist) writeReferralRecord(stores.local, record);
    else stores.local.removeItem(referralStorageKey);
    return record;
  }
  return readKeptReferral(stores, options.persist, now);
}

export function readKeptReferral(
  stores: { local: KeyValueStore; session: KeyValueStore },
  persist: boolean,
  now = Date.now()
): ReferralRecord | null {
  if (persist) {
    const local = readReferralRecord(stores.local, now, true);
    if (local) return local;
  }
  return readReferralRecord(stores.session, now, true);
}

/** SRC used with a kept code: the link's src if it had one, otherwise the current page. */
export function srcForKeptReferral(record: ReferralRecord | null, pageSrc: string): string {
  if (record?.src) return record.src;
  return cleanReferralSrc(pageSrc) ?? "home";
}

export function hasReferralConsent(choice: string | null | undefined): boolean {
  return choice === "accepted";
}

export function consentChoiceFromStorage(getItem: (key: string) => string | null): string | null {
  try {
    return getItem(cookieConsentStorageKey);
  } catch {
    return null;
  }
}
