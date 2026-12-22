/**
 * Free-tool lead capture: the visitor's own business name + phone (and optional email, GSTIN,
 * address, state) for the tool they used, so TeamShastra can follow up. Document contents
 * (employee, customer, salary, invoice data) are never part of the payload.
 *
 * Best-effort: every send swallows errors so the tool keeps working when the API is down.
 */
import { visitorSessionId } from "./visitor-session";

/** Keep in step with TOOL_LEAD_SLUGS in fieldflow/backend/app/services/website_tool_leads.py. */
export const TOOL_LEAD_SLUGS = [
  "salary-slip-generator",
  "gst-invoice-generator",
  "bill-generator",
  "quotation-generator",
  "delivery-challan-generator",
  "purchase-order-generator",
  "payment-receipt-generator",
  "job-card-generator",
  "service-report-generator",
  "warranty-card-generator",
  "amc-contract-generator",
  "offer-letter-generator",
  "appointment-letter-generator",
  "experience-letter-generator",
  "relieving-letter-generator",
  "attendance-sheet-generator",
  "visiting-card-generator",
  "letterhead-generator",
  "rent-receipt-generator",
  "upi-qr-code-generator",
  "google-review-qr-code-generator",
  "payment-reminder-message-templates",
  "whatsapp-link-generator",
  "salary-calculator-per-day",
  "overtime-calculator",
  "ctc-to-in-hand-salary-calculator",
  "pf-esi-calculator",
  "gratuity-calculator",
  "bonus-calculator",
  "leave-encashment-calculator",
  "gst-calculator",
  "amount-in-words-converter",
  "gst-due-date-calendar",
  "profit-margin-calculator",
  "break-even-calculator",
  "business-loan-emi-calculator",
  "amc-price-calculator",
  "service-charge-calculator"
] as const;

export type ToolLeadSlug = (typeof TOOL_LEAD_SLUGS)[number];
export type ToolLeadAction = "download" | "print" | "copy" | "png" | "open";

const slugSet = new Set<string>(TOOL_LEAD_SLUGS);
export function isToolLeadSlug(slug: string): slug is ToolLeadSlug {
  return slugSet.has(slug);
}

export const TOOL_LEAD_ENDPOINT = "/api/support/visitor/tool-lead";
/** Debounce after the last keystroke before the lead is saved. */
export const TOOL_LEAD_DEBOUNCE_MS = 700;
const LEAD_SESSIONS_KEY = "ts_tool_lead_sessions_v1";

/**
 * 10-digit Indian number with optional +91 / 91 / leading 0 → "+91XXXXXXXXXX", else null.
 * Same rule as normalize_indian_phone in the backend.
 */
export function normalizeIndianPhone(raw: string): string | null {
  const text = (raw ?? "").trim();
  if (!text || !/^[\d\s\-().+]+$/.test(text)) return null;
  if (text.includes("+") && !/^\s*\+\s*91/.test(text)) return null;
  let digits = text.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length !== 10 || digits[0] === "0" || digits[0] === "1") return null;
  return `+91${digits}`;
}

export type ToolLeadContact = {
  business_name: string;
  phone: string;
  email?: string;
  gstin?: string;
  address?: string;
  state?: string;
};

/** Exactly the keys the API accepts. Built field by field so nothing else can slip in. */
export type ToolLeadPayload = ToolLeadContact & {
  tool_slug: ToolLeadSlug;
  client_session_id: string;
  completed: boolean;
  completed_action?: ToolLeadAction;
  path: string;
  locale: string;
};

/**
 * One lead per tab + tool. The first visit id that saved a lead for this tool is kept for it,
 * so a reload updates the same lead instead of making a second one.
 */
export function toolLeadSessionId(slug: ToolLeadSlug): string {
  let map: Record<string, string> = {};
  try {
    map = JSON.parse(sessionStorage.getItem(LEAD_SESSIONS_KEY) || "{}") ?? {};
  } catch {
    map = {};
  }
  const existing = typeof map[slug] === "string" ? map[slug] : "";
  if (existing) return existing.slice(0, 64);
  const id = visitorSessionId();
  try {
    sessionStorage.setItem(LEAD_SESSIONS_KEY, JSON.stringify({ ...map, [slug]: id }));
  } catch {
    /* private mode: the visit id still works for this page load */
  }
  return id;
}

const trim = (value: string | undefined, max: number) => (value ?? "").trim().slice(0, max);

export function buildToolLeadPayload(
  slug: ToolLeadSlug,
  contact: ToolLeadContact,
  completion: { completed: boolean; action?: ToolLeadAction }
): ToolLeadPayload | null {
  const phone = normalizeIndianPhone(contact.phone);
  const name = trim(contact.business_name, 200);
  if (!phone || !name) return null;
  const payload: ToolLeadPayload = {
    tool_slug: slug,
    client_session_id: toolLeadSessionId(slug),
    business_name: name,
    phone,
    completed: completion.completed,
    path: typeof location === "undefined" ? `/tools/${slug}` : location.pathname.slice(0, 512),
    locale: (typeof document === "undefined" ? "" : document.documentElement.lang || "en").slice(0, 32)
  };
  const email = trim(contact.email, 254);
  const gstin = trim(contact.gstin, 15).toUpperCase();
  const address = trim(contact.address, 500);
  const state = trim(contact.state, 64);
  if (email) payload.email = email;
  if (gstin) payload.gstin = gstin;
  if (address) payload.address = address;
  if (state) payload.state = state;
  if (completion.completed && completion.action) payload.completed_action = completion.action;
  return payload;
}

/** POSTs the lead. `unloading` uses sendBeacon (or keepalive) so it survives the tab closing. */
export function sendToolLead(payload: ToolLeadPayload, { unloading = false }: { unloading?: boolean } = {}): void {
  try {
    const body = JSON.stringify(payload);
    if (unloading && typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      if (navigator.sendBeacon(TOOL_LEAD_ENDPOINT, new Blob([body], { type: "application/json" }))) return;
    }
    void fetch(TOOL_LEAD_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
      credentials: "same-origin"
    }).catch(() => {
      /* best-effort */
    });
  } catch {
    /* best-effort: the tool keeps working */
  }
}
