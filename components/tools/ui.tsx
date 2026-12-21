"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/** Keeps a value in localStorage so a returning visitor's details are filled in. Nothing leaves the browser. */
export function useStoredState<T>(key: string, initial: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [value, setValue] = useState<T>(initial);
  const loaded = useRef(false);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue({ ...initial, ...JSON.parse(raw) } as T);
    } catch {
      /* private mode or bad JSON: keep the defaults */
    }
    loaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    if (!loaded.current) return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage full (a large logo) or blocked: the tool still works */
    }
  }, [key, value]);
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

export function markToolComplete(tool: string) {
  try {
    window.dispatchEvent(new CustomEvent(TOOL_COMPLETE_EVENT, { detail: { tool } }));
  } catch {
    /* ignore */
  }
}

export function ToolOutputFooter() {
  return <p className="tool-output-footer">{TOOL_OUTPUT_FOOTER}</p>;
}

/** Opens the print window for the document area; "Save as PDF" in that window gives the PDF. */
export function printDocument(tool: string, fileName: string) {
  const previous = document.title;
  document.title = fileName.replace(/[\\/:*?"<>|]+/g, "-").slice(0, 120) || "document";
  const restore = () => {
    document.title = previous;
    window.removeEventListener("afterprint", restore);
  };
  window.addEventListener("afterprint", restore);
  trackTool("tool_download", tool);
  markToolComplete(tool);
  window.print();
  // Safari on iOS may not fire afterprint.
  window.setTimeout(restore, 4000);
}

type BaseProps = { label: string; hint?: string; className?: string };

export function TextField({
  label,
  value,
  onChange,
  hint,
  type = "text",
  placeholder,
  className,
  maxLength,
  inputMode
}: BaseProps & {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "date" | "month" | "email" | "tel" | "url" | "time";
  placeholder?: string;
  maxLength?: number;
  inputMode?: "text" | "numeric" | "decimal" | "tel" | "email" | "url";
}) {
  const id = useId();
  return (
    <div className={`tool-field${className ? ` ${className}` : ""}`}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type={type}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <small>{hint}</small> : null}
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

export function FieldGroup({ title, children, open = true }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details className="tool-group" open={open}>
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
  return (
    <button
      type="button"
      className="button secondary"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          trackTool("tool_copy", tool);
          markToolComplete(tool);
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

export function PrintBar({ tool, fileName, label = "Download PDF", children }: { tool: string; fileName: string; label?: string; children?: ReactNode }) {
  return (
    <div className="tool-actions">
      <button type="button" className="button primary" onClick={() => printDocument(tool, fileName)}>
        {label}
      </button>
      {children}
      <p className="tool-note">
        In the print window, pick <strong>Save as PDF</strong> to download, or choose a printer. Your details stay in this browser.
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

export function useBusiness() {
  return useStoredState<BusinessProfile>(BUSINESS_KEY, emptyBusiness);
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
    <FieldGroup title={title}>
      <div className="tool-row">
        <TextField label="Business name" value={business.name} onChange={set("name")} placeholder="Sharma AC Service" />
        <TextField label="Phone" type="tel" value={business.phone} onChange={set("phone")} />
      </div>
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
      <small className="tool-saved-note">Saved in this browser, so you type it only once.</small>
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
  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">{form}</div>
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
