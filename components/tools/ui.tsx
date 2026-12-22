"use client";

import { createContext, useCallback, useContext, useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import {
  buildToolLeadPayload,
  normalizeIndianPhone,
  sendToolLead,
  TOOL_LEAD_DEBOUNCE_MS,
  type ToolLeadAction,
  type ToolLeadContact,
  type ToolLeadPayload,
  type ToolLeadSlug
} from "@/lib/tool-lead";

/**
 * Keeps a value in localStorage so a returning visitor's details are filled in.
 * Writes only after the saved value was read, so a second copy mounting can never blank it.
 * `enabled: false` makes it plain state (used when the lead provider already owns the key).
 */
export function useStoredState<T>(key: string, initial: T, enabled = true): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(initial);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue({ ...initial, ...JSON.parse(raw) } as T);
    } catch {
      /* private mode or bad JSON: keep the defaults */
    }
    setLoaded(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, enabled]);
  useEffect(() => {
    if (!enabled || !loaded) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full (a large logo) or blocked: the tool still works */
    }
  }, [key, value, loaded, enabled]);
  return [value, setValue];
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a GA event (only fires if the visitor accepted analytics; gtag queues it otherwise). */
export function trackTool(action: string, tool: string) {
  try {
    window.gtag?.("event", action, { tool_name: tool });
  } catch {
    /* analytics is optional */
  }
}

export const TOOL_COMPLETE_EVENT = "ts-tool-complete";
export const TOOL_OUTPUT_FOOTER = "Generated via TeamShastra — Field Operations & Billing App for Contractors";

export type ToolCompleteDetail = { tool: string; action: ToolLeadAction };

export function markToolComplete(tool: string, action: ToolLeadAction) {
  try {
    window.dispatchEvent(new CustomEvent<ToolCompleteDetail>(TOOL_COMPLETE_EVENT, { detail: { tool, action } }));
  } catch {
    /* ignore */
  }
}

export function ToolOutputFooter() {
  return <p className="tool-output-footer">{TOOL_OUTPUT_FOOTER}</p>;
}

/** Opens the print window for the document area; "Save as PDF" in that window gives the PDF. */
export function printDocument(tool: string, fileName: string, action: ToolLeadAction = "download") {
  const previous = document.title;
  document.title = fileName.replace(/[\\/:*?"<>|]+/g, "-").slice(0, 120) || "document";
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  trackTool("tool_download", tool);
  markToolComplete(tool, action);
  window.print();
  // Safari on iOS may not fire afterprint.
  window.setTimeout(restore, 4000);
}

type BaseProps = { label: string; hint?: string; className?: string };

function FieldLabel({ htmlFor, label, required }: { htmlFor: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor}>
      {label}
      {required ? (
        <span className="tool-required" aria-hidden="true">
          {" "}
          *
        </span>
      ) : null}
    </label>
  );
}

export function TextField({
  label,
  value,
  onChange,
  hint,
  type = "text",
  placeholder,
  className,
  maxLength,
  inputMode,
  name,
  required,
  error,
  autoComplete
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "month" | "email" | "tel" | "url" | "time";
  placeholder?: string;
  maxLength?: number;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email" | "url";
  name?: string;
  required?: boolean;
  /** Shown under the box, and marks it invalid for screen readers. */
  error?: string;
  autoComplete?: string;
}) {
  const id = useId();
  const noteId = `${id}-note`;
  const note = error || hint;
  return (
    <div className={`tool-field${className ? ` ${className}` : ""}${error ? " has-error" : ""}`}>
      <FieldLabel htmlFor={id} label={label} required={required} />
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        autoComplete={autoComplete}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <small id={noteId} className="tool-field-error">
          {error}
        </small>
      ) : hint ? (
        <small id={noteId}>{hint}</small>
      ) : null}
    </div>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  hint,
  className,
  step = "any",
  min = 0,
  suffix
}: BaseProps & { value: string; onChange: (value: string) => void; step?: string; min?: number; suffix?: string }) {
  const id = useId();
  return (
    <div className={`tool-field${className ? ` ${className}` : ""}`}>
      <label htmlFor={id}>{label}</label>
      <div className={suffix ? "tool-input-suffix" : undefined}>
        <input
          id={id}
          type="number"
          inputMode="decimal"
          step={step}
          min={min}
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
        {suffix ? <span aria-hidden="true">{suffix}</span> : null}
      </div>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

export function TextArea({
  label,
  value,
  onChange,
  hint,
  rows = 3,
  className,
  placeholder
}: BaseProps & { value: string; onChange: (value: string) => void; rows?: number; placeholder?: string }) {
  const id = useId();
  return (
    <div className={`tool-field${className ? ` ${className}` : ""}`}>
      <label htmlFor={id}>{label}</label>
      <textarea id={id} rows={rows} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options,
  hint,
  className
}: BaseProps & { value: string; onChange: (value: string) => void; options: Array<{ value: string; label: string }> }) {
  const id = useId();
  return (
    <div className={`tool-field${className ? ` ${className}` : ""}`}>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

export function CheckField({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (value: boolean) => void; hint?: string }) {
  const id = useId();
  return (
    <div className="tool-check">
      <input id={id} type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
      <label htmlFor={id}>{label}</label>
      {hint ? <small>{hint}</small> : null}
    </div>
  );
}

export function FieldGroup({ title, children, open = true, className }: { title: string; children: ReactNode; open?: boolean; className?: string }) {
  return (
    <details className={`tool-group${className ? ` ${className}` : ""}`} open={open}>
      <summary>{title}</summary>
      <div className="tool-group-body">{children}</div>
    </details>
  );
}

/**
 * Folded extras: closed by default so a first-time visitor sees only the few boxes that matter.
 * The document already has sensible defaults for everything inside.
 */
export function MoreOptions({ label = "More options", hint = "optional", children }: { label?: string; hint?: string; children: ReactNode }) {
  return (
    <details className="tool-more">
      <summary>
        {label} {hint ? <span className="tool-more-hint">({hint})</span> : null}
      </summary>
      <div className="tool-more-body">{children}</div>
    </details>
  );
}

/** Logo picker: shrinks the image to 320 px wide so it fits in localStorage. */
export function LogoField({ value, onChange }: { value: string; onChange: (dataUrl: string) => void }) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id}>Logo (optional)</label>
      <input
        id={id}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/svg+xml"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            const src = String(reader.result);
            const img = new Image();
            img.onload = () => {
              const scale = Math.min(1, 320 / img.width);
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(img.width * scale));
              canvas.height = Math.max(1, Math.round(img.height * scale));
              const ctx = canvas.getContext("2d");
              if (!ctx) return onChange(src);
              ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
              onChange(canvas.toDataURL("image/png"));
            };
            img.onerror = () => onChange("");
            img.src = src;
          };
          reader.readAsDataURL(file);
        }}
      />
      {value ? (
        <button type="button" className="tool-link-button" onClick={() => onChange("")}>
          Remove logo
        </button>
      ) : null}
    </div>
  );
}

export function ResultRows({ rows, caption }: { rows: Array<{ label: string; value: string; strong?: boolean }>; caption: string }) {
  return (
    <table className="tool-results">
      <caption className="visually-hidden">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className={row.strong ? "is-total" : undefined}>
            <th scope="row">{row.label}</th>
            <td>{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CopyButton({ text, label = "Copy", tool }: { text: string; label?: string; tool: string }) {
  const [copied, setCopied] = useState(false);
  const gate = useLeadGate();
  return (
    <button
      type="button"
      className={`button secondary${gate.blocked ? " is-locked" : ""}`}
      aria-disabled={gate.blocked || undefined}
      onClick={async () => {
        if (!gate.attempt()) return;
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          trackTool("tool_copy", tool);
          markToolComplete(tool, "copy");
          window.setTimeout(() => setCopied(false), 1800);
        } catch {
          setCopied(false);
        }
      }}
    >
      {copied ? "Copied" : label}
    </button>
  );
}

export function PrintBar({
  tool,
  fileName,
  label = "Download PDF",
  action,
  children
}: {
  tool: string;
  fileName: string;
  label?: string;
  /** Lead completion type; "print" when the label says print, else "download". */
  action?: ToolLeadAction;
  children?: ReactNode;
}) {
  const gate = useLeadGate();
  return (
    <div className="tool-actions">
      <GatedButton className="button primary" onClick={() => printDocument(tool, fileName, action ?? (/print/i.test(label) ? "print" : "download"))}>
        {label}
      </GatedButton>
      {children}
      <p className="tool-note">
        In the print window, pick <strong>Save as PDF</strong> to download, or choose a printer.
        {gate.inScope ? " We keep only your business name and contact details, not this document." : ""}
      </p>
    </div>
  );
}

/** The business details most documents share; saved once and reused across tools. */
export type BusinessProfile = {
  name: string;
  address: string;
  phone: string;
  email: string;
  gstin: string;
  state: string;
  logo: string;
};

export const emptyBusiness: BusinessProfile = { name: "", address: "", phone: "", email: "", gstin: "", state: "", logo: "" };
export const BUSINESS_KEY = "ts_tools_business_v1";

type BusinessSetter = (value: BusinessProfile | ((prev: BusinessProfile) => BusinessProfile)) => void;

/** Shared business details. Inside a free tool, the lead provider owns them so every field stays in step. */
export function useBusiness(): [BusinessProfile, BusinessSetter] {
  const lead = useContext(LeadContext);
  const own = useStoredState<BusinessProfile>(BUSINESS_KEY, emptyBusiness, !lead);
  return lead ? [lead.business, lead.setBusiness] : own;
}

/* ---------------------------------------------------------------------------------------------
 * Free-tool lead capture. Business name + phone are required on every in-scope tool. As soon as
 * both are valid the lead is saved (debounced), edits update it, and Download / Print / Copy /
 * PNG / Open mark it completed. Only the visitor's own business contact is sent (lib/tool-lead).
 * ------------------------------------------------------------------------------------------- */

const LEAD_NAME_INPUT = "lead-business-name";
const LEAD_PHONE_INPUT = "lead-phone";
export const LEAD_PHONE_ERROR = "Enter a 10-digit phone number, e.g. 98765 43210";
export const LEAD_NAME_ERROR = "Enter your business name";
export const LEAD_GATE_ERROR = "Add your business name and a 10-digit phone number at the top first.";

type LeadState = {
  slug: ToolLeadSlug;
  business: BusinessProfile;
  setBusiness: BusinessSetter;
  nameOk: boolean;
  phoneOk: boolean;
  ready: boolean;
  showErrors: boolean;
  /** Before a completion: true when name + phone are valid, else shows the errors and focuses the box. */
  attempt: () => boolean;
  /** Tool-specific contact extras the profile does not hold (the seller's GST state). */
  setExtra: (extra: Pick<ToolLeadContact, "state">) => void;
};

const LeadContext = createContext<LeadState | null>(null);

export function ToolLeadProvider({ slug, children }: { slug: ToolLeadSlug; children: ReactNode }) {
  const [business, setBusiness] = useStoredState<BusinessProfile>(BUSINESS_KEY, emptyBusiness);
  const [showErrors, setShowErrors] = useState(false);
  const [extraState, setExtraState] = useState("");
  const completion = useRef<{ completed: boolean; action?: ToolLeadAction }>({ completed: false });
  const pending = useRef<ToolLeadPayload | null>(null);
  const lastSent = useRef("");
  const timer = useRef<number | undefined>(undefined);

  const nameOk = business.name.trim().length > 0;
  const phoneOk = normalizeIndianPhone(business.phone) !== null;
  const ready = nameOk && phoneOk;

  const contactRef = useRef<ToolLeadContact>({ business_name: "", phone: "" });
  contactRef.current = {
    business_name: business.name,
    phone: business.phone,
    email: business.email,
    gstin: business.gstin,
    address: business.address,
    state: extraState || business.state
  };

  const flush = useCallback((unloading = false) => {
    window.clearTimeout(timer.current);
    const payload = pending.current;
    pending.current = null;
    if (!payload) return;
    const signature = JSON.stringify(payload);
    if (signature === lastSent.current) return;
    lastSent.current = signature;
    sendToolLead(payload, { unloading });
  }, []);

  const queue = useCallback(
    (now: boolean) => {
      const payload = buildToolLeadPayload(slug, contactRef.current, completion.current);
      if (!payload) {
        pending.current = null;
        window.clearTimeout(timer.current);
        return;
      }
      if (JSON.stringify(payload) === lastSent.current) return;
      pending.current = payload;
      window.clearTimeout(timer.current);
      if (now) flush();
      else timer.current = window.setTimeout(() => flush(), TOOL_LEAD_DEBOUNCE_MS);
    },
    [slug, flush]
  );

  // Save once name + phone are valid (typed, or prefilled for a returning visitor); update on edits.
  const { name, phone, email, gstin, address, state } = business;
  useEffect(() => queue(false), [queue, name, phone, email, gstin, address, state, extraState]);

  // Completed: Download / Print / Copy / PNG / Open on this tool. Sent at once.
  useEffect(() => {
    const onComplete = (event: Event) => {
      const detail = (event as CustomEvent<ToolCompleteDetail>).detail;
      if (!detail || detail.tool !== slug) return;
      completion.current = { completed: true, action: detail.action };
      queue(true);
    };
    window.addEventListener(TOOL_COMPLETE_EVENT, onComplete);
    return () => window.removeEventListener(TOOL_COMPLETE_EVENT, onComplete);
  }, [slug, queue]);

  // Leaving or hiding the tab: send what is waiting without the debounce.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") flush(true);
    };
    const onPageHide = () => flush(true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onPageHide);
      flush(true);
    };
  }, [flush]);

  const attempt = useCallback(() => {
    if (ready) return true;
    setShowErrors(true);
    const target = document.querySelector<HTMLInputElement>(`input[name="${nameOk ? LEAD_PHONE_INPUT : LEAD_NAME_INPUT}"]`);
    if (target) {
      target.closest("details")?.setAttribute("open", "");
      target.scrollIntoView({ block: "center", behavior: "smooth" });
      target.focus({ preventScroll: true });
    }
    return false;
  }, [ready, nameOk]);

  const setExtra = useCallback((extra: Pick<ToolLeadContact, "state">) => setExtraState(extra.state ?? ""), []);

  const value = useMemo<LeadState>(
    () => ({ slug, business, setBusiness, nameOk, phoneOk, ready, showErrors, attempt, setExtra }),
    [slug, business, setBusiness, nameOk, phoneOk, ready, showErrors, attempt, setExtra]
  );
  return <LeadContext.Provider value={value}>{children}</LeadContext.Provider>;
}

/** Download / Print / Copy / PNG / Open stay locked until name + phone are valid. Outside a free tool: always open. */
export function useLeadGate(): { inScope: boolean; blocked: boolean; attempt: () => boolean } {
  const lead = useContext(LeadContext);
  if (!lead) return { inScope: false, blocked: false, attempt: () => true };
  return { inScope: true, blocked: !lead.ready, attempt: lead.attempt };
}

/** Sends a tool-specific contact extra (the seller's state on GST bills) with the lead. */
export function useLeadExtra(extra: Pick<ToolLeadContact, "state">) {
  const lead = useContext(LeadContext);
  const setExtra = lead?.setExtra;
  const state = extra.state ?? "";
  useEffect(() => setExtra?.({ state }), [setExtra, state]);
}

/** Short inline error after they try to finish with a missing or invalid name/phone. */
export function LeadGateError() {
  const lead = useContext(LeadContext);
  if (!lead || !lead.showErrors || lead.ready) return null;
  return (
    <p className="tool-gate-error" role="alert">
      {LEAD_GATE_ERROR}
    </p>
  );
}

/** A completion button that looks disabled until the lead is valid, and explains why when pressed. */
export function GatedButton({ className, onClick, children }: { className: string; onClick: () => void; children: ReactNode }) {
  const gate = useLeadGate();
  return (
    <button
      type="button"
      className={`${className}${gate.blocked ? " is-locked" : ""}`}
      aria-disabled={gate.blocked || undefined}
      onClick={() => {
        if (gate.attempt()) onClick();
      }}
    >
      {children}
    </button>
  );
}

/** Business name + phone boxes, required on free tools. Bound to the shared business profile. */
function LeadNamePhone({
  business,
  setBusiness,
  nameLabel = "Business name",
  phoneLabel = "Phone",
  phoneHint,
  phonePlaceholder = "98765 43210"
}: {
  business: BusinessProfile;
  setBusiness: (update: (prev: BusinessProfile) => BusinessProfile) => void;
  nameLabel?: string;
  phoneLabel?: string;
  phoneHint?: string;
  phonePlaceholder?: string;
}) {
  const lead = useContext(LeadContext);
  const required = Boolean(lead);
  // Errors show after a completion attempt, or once a typed phone is clearly not a number we can call.
  const phoneTyped = business.phone.replace(/\D/g, "").length >= 10 || /[^\d\s\-().+]/.test(business.phone);
  const nameError = lead && lead.showErrors && !lead.nameOk ? LEAD_NAME_ERROR : undefined;
  const phoneError = lead && !lead.phoneOk && (lead.showErrors || (phoneTyped && business.phone.trim())) ? LEAD_PHONE_ERROR : undefined;
  return (
    <div className="tool-row">
      <TextField
        label={nameLabel}
        name={LEAD_NAME_INPUT}
        value={business.name}
        onChange={(name) => setBusiness((prev) => ({ ...prev, name }))}
        placeholder="Sharma AC Service"
        required={required}
        error={nameError}
        autoComplete="organization"
      />
      <TextField
        label={phoneLabel}
        name={LEAD_PHONE_INPUT}
        type="tel"
        inputMode="tel"
        value={business.phone}
        onChange={(phone) => setBusiness((prev) => ({ ...prev, phone }))}
        placeholder={phonePlaceholder}
        hint={phoneHint}
        required={required}
        error={phoneError}
        autoComplete="tel"
        maxLength={20}
      />
    </div>
  );
}

export const LEAD_PRIVACY_NOTE =
  "Saved in this browser so you type it once. We also keep your business name and contact details so our team can tell you about TeamShastra. Nothing else you type here is sent.";

/**
 * The top box on calculators, QR and message tools: required business name + phone.
 * CalcLayout adds it on its own; other layouts put it first in their form.
 */
export function LeadFields({
  title = "Your business",
  nameLabel,
  phoneLabel,
  phoneHint,
  children
}: {
  title?: string;
  nameLabel?: string;
  phoneLabel?: string;
  phoneHint?: string;
  children?: ReactNode;
}) {
  const [business, setBusiness] = useBusiness();
  return (
    <FieldGroup title={title} className="tool-lead-fields">
      <LeadNamePhone business={business} setBusiness={setBusiness} nameLabel={nameLabel} phoneLabel={phoneLabel} phoneHint={phoneHint} />
      {children}
      <LeadGateError />
      <small className="tool-saved-note">{LEAD_PRIVACY_NOTE}</small>
    </FieldGroup>
  );
}

export function BusinessFields({
  business,
  setBusiness,
  showGstin = true,
  title = "Your business",
  allVisible = false
}: {
  business: BusinessProfile;
  setBusiness: (update: (prev: BusinessProfile) => BusinessProfile) => void;
  showGstin?: boolean;
  title?: string;
  /** Visiting card and letterhead: the address and logo are the point, so show them up front. */
  allVisible?: boolean;
}) {
  const set = (key: keyof BusinessProfile) => (value: string) => setBusiness((prev) => ({ ...prev, [key]: value }));
  return (
    <FieldGroup title={title} className="tool-lead-fields">
      <LeadNamePhone business={business} setBusiness={setBusiness} />
      {allVisible ? (
        <>
          <TextArea label="Address" value={business.address} onChange={set("address")} rows={2} />
          <LogoField value={business.logo} onChange={set("logo")} />
          <MoreOptions label={showGstin ? "Email, GSTIN" : "Email"}>
            <TextField label="Email" type="email" value={business.email} onChange={set("email")} />
            {showGstin ? <TextField label="GSTIN" value={business.gstin} onChange={(v) => set("gstin")(v.toUpperCase())} maxLength={15} /> : null}
          </MoreOptions>
        </>
      ) : (
        <MoreOptions label={showGstin ? "Address, GSTIN, email, logo" : "Address, email, logo"}>
          <TextArea label="Address" value={business.address} onChange={set("address")} rows={2} />
          <TextField label="Email" type="email" value={business.email} onChange={set("email")} />
          {showGstin ? <TextField label="GSTIN" value={business.gstin} onChange={(v) => set("gstin")(v.toUpperCase())} maxLength={15} /> : null}
          <LogoField value={business.logo} onChange={set("logo")} />
        </MoreOptions>
      )}
      <LeadGateError />
      <small className="tool-saved-note">{LEAD_PRIVACY_NOTE}</small>
    </FieldGroup>
  );
}

/** Letter or document header with logo and business details. */
export function DocHeader({ business, title, meta }: { business: BusinessProfile; title?: string; meta?: ReactNode }) {
  return (
    <div className="doc-header">
      <div className="doc-brand">
        {business.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={business.logo} alt="" className="doc-logo" />
        ) : null}
        <div>
          <p className="doc-business">{business.name || "Your business name"}</p>
          {business.address ? <p className="doc-small doc-pre">{business.address}</p> : null}
          <p className="doc-small">
            {[business.phone, business.email].filter(Boolean).join(" · ")}
            {business.gstin ? `${business.phone || business.email ? " · " : ""}GSTIN ${business.gstin}` : ""}
          </p>
        </div>
      </div>
      {title || meta ? (
        <div className="doc-title-block">
          {title ? <p className="doc-title">{title}</p> : null}
          {meta}
        </div>
      ) : null}
    </div>
  );
}

/** Two-column tool layout: form on the left, live document on the right. */
export function ToolLayout({ form, preview, actions }: { form: ReactNode; preview: ReactNode; actions?: ReactNode }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [previewVisible, setPreviewVisible] = useState(true);
  // On phones the preview sits under the form: keep a Download button in reach until it scrolls in.
  useEffect(() => {
    const node = previewRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setPreviewVisible(entry.isIntersecting), { rootMargin: "0px 0px -40% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="tool-layout">
      <div className="tool-form">
        <p className="tool-quick">
          Fill the boxes below. The document updates as you type. Press <strong>Download PDF</strong> when it looks right.
        </p>
        {form}
      </div>
      <div className="tool-preview" ref={previewRef}>
        {actions}
        <div className="doc-paper tool-print-area">
          {preview}
          <ToolOutputFooter />
        </div>
      </div>
      {previewVisible ? null : (
        <button
          type="button"
          className="button primary tool-fab"
          onClick={() => previewRef.current?.querySelector<HTMLButtonElement>(".tool-actions .button.primary")?.click()}
        >
          Download PDF
        </button>
      )}
    </div>
  );
}

/** Calculator layout: inputs on the left, answer on the right (sticky on desktop). */
export function CalcLayout({ form, result }: { form: ReactNode; result: ReactNode }) {
  const lead = useContext(LeadContext);
  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        {lead ? <LeadFields /> : null}
        {form}
      </div>
      <div className="tool-result" aria-live="polite">
        {result}
        <ToolOutputFooter />
      </div>
    </div>
  );
}

export function BigNumber({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="tool-big">
      <p className="tool-big-label">{label}</p>
      <p className="tool-big-value">{value}</p>
      {sub ? <p className="tool-big-sub">{sub}</p> : null}
    </div>
  );
}
