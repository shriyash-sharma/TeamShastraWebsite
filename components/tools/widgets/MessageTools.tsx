"use client";

import { useEffect, useState } from "react";
import { formatDate, inr, num } from "@/lib/tools/format";
import {
  CopyButton,
  FieldGroup,
  LeadFields,
  markToolComplete,
  NumberField,
  SelectField,
  TextArea,
  TextField,
  ToolOutputFooter,
  trackTool,
  useBusiness,
  useLeadGate,
  useStoredState
} from "../ui";

/** A wa.me link that stays locked, like the other finish buttons, until name + phone are valid. */
function WhatsappOpenLink({ href, tool, className, children }: { href: string; tool: string; className: string; children: string }) {
  const gate = useLeadGate();
  return (
    <a
      className={`${className}${gate.blocked ? " is-locked" : ""}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-disabled={gate.blocked || undefined}
      onClick={(event) => {
        if (!gate.attempt()) {
          event.preventDefault();
          return;
        }
        trackTool("tool_open", tool);
        markToolComplete(tool, "open");
      }}
    >
      {children}
    </a>
  );
}

function whatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `91${digits.slice(1)}`;
  return digits;
}

export function WhatsappLinkGenerator() {
  // The visitor's own WhatsApp number is the business phone saved for the lead.
  const [business] = useBusiness();
  const [message, setMessage] = useState("Hi, I want to book a service visit.");
  const number = whatsappNumber(business.phone);
  const valid = number.length >= 11 && number.length <= 15;
  const link = valid ? `https://wa.me/${number}${message.trim() ? `?text=${encodeURIComponent(message.trim())}` : ""}` : "";

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <LeadFields title="Your WhatsApp" phoneLabel="Your WhatsApp number" phoneHint="10-digit Indian numbers get +91 added.">
          <TextArea label="Message the customer starts with" value={message} onChange={setMessage} rows={3} />
        </LeadFields>
      </div>
      <div className="tool-result">
        {link ? (
          <>
            <p className="tool-result-title">Your link</p>
            <p className="tool-link-box">{link}</p>
            <div className="tool-actions">
              <CopyButton text={link} label="Copy link" tool="whatsapp-link-generator" />
              <WhatsappOpenLink className="button primary" href={link} tool="whatsapp-link-generator">
                Test the link
              </WhatsappOpenLink>
                          </div>
            <p className="tool-result-title">Ready-made HTML button for your website</p>
            <p className="tool-link-box">{`<a href="${link}">Chat on WhatsApp</a>`}</p>
            <CopyButton text={`<a href="${link}">Chat on WhatsApp</a>`} label="Copy HTML" tool="whatsapp-link-generator" />
          </>
        ) : (
          <p className="tool-small">Type your WhatsApp number to make the link.</p>
        )}
        <ToolOutputFooter />
      </div>
    </div>
  );
}

type Tone = "friendly" | "firm" | "final";

function reminder(tone: Tone, lang: "en" | "hi", v: { customer: string; business: string; invoice: string; amount: number; due: string; upi: string }): string {
  const amount = inr(v.amount);
  const due = v.due ? formatDate(v.due) : "";
  const pay = v.upi ? (lang === "en" ? `\nUPI: ${v.upi}` : `\nUPI: ${v.upi}`) : "";
  const name = v.customer || (lang === "en" ? "Sir/Madam" : "जी");
  if (lang === "hi") {
    if (tone === "friendly")
      return `नमस्ते ${name},\n${v.business || "हमारी"} ओर से याद दिला रहे हैं कि बिल ${v.invoice} के ${amount}${due ? ` की तारीख ${due} थी` : " बाकी हैं"}। सुविधा हो तो आज भुगतान कर दीजिए।${pay}\nधन्यवाद!`;
    if (tone === "firm")
      return `नमस्ते ${name},\nबिल ${v.invoice} के ${amount} अभी तक नहीं मिले हैं${due ? ` (तारीख ${due})` : ""}। कृपया 3 दिन में भुगतान कर दें, या बताएँ कि कब तक हो पाएगा।${pay}\n${v.business}`;
    return `नमस्ते ${name},\nबिल ${v.invoice} के ${amount} कई बार याद दिलाने के बाद भी बाकी हैं। कृपया 7 दिन में भुगतान करें। उसके बाद नई सर्विस/AMC विज़िट रोकनी पड़ेगी।${pay}\n${v.business}`;
  }
  if (tone === "friendly")
    return `Hi ${name}, this is a gentle reminder from ${v.business || "us"}. Invoice ${v.invoice} for ${amount}${due ? ` was due on ${due}` : " is pending"}. Could you please clear it today?${pay}\nThank you!`;
  if (tone === "firm")
    return `Hello ${name}, we have not yet received ${amount} against invoice ${v.invoice}${due ? `, due on ${due}` : ""}. Please make the payment within 3 days, or let us know when we can expect it.${pay}\n${v.business}`;
  return `Hello ${name}, invoice ${v.invoice} for ${amount} is still unpaid after our earlier reminders. Please pay within 7 days. After that we will have to pause new service and AMC visits until the account is cleared.${pay}\n${v.business}`;
}

export function PaymentReminderTemplates() {
  const [saved, setSaved] = useStoredState("ts_tools_reminder_v1", { business: "", upi: "" });
  const [business, setBusiness] = useBusiness();
  // Older versions kept the business name here: carry it into the shared profile once.
  useEffect(() => {
    const name = saved.business.trim();
    if (name) setBusiness((prev) => (prev.name.trim() ? prev : { ...prev, name }));
  }, [saved.business, setBusiness]);
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [invoice, setInvoice] = useState("INV-104");
  const [amount, setAmount] = useState("4500");
  const [due, setDue] = useState("");
  const [lang, setLang] = useState<"en" | "hi">("en");

  const values = { customer, business: business.name, invoice, amount: num(amount), due, upi: saved.upi };
  const number = whatsappNumber(phone);
  const tones: Array<{ tone: Tone; title: string; when: string }> = [
    { tone: "friendly", title: "Friendly", when: "On the due date or a day after" },
    { tone: "firm", title: "Firm", when: "About a week late" },
    { tone: "final", title: "Final", when: "After two reminders" }
  ];

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <LeadFields title="Your details" phoneLabel="Your phone">
          <TextField label="UPI ID (optional)" value={saved.upi} onChange={(upi) => setSaved({ ...saved, upi })} hint="Goes in the message only. Not saved by TeamShastra." />
        </LeadFields>
        <FieldGroup title="The unpaid bill">
          <div className="tool-row">
            <TextField label="Customer name" value={customer} onChange={setCustomer} />
            <TextField label="Customer WhatsApp" type="tel" value={phone} onChange={setPhone} />
          </div>
          <div className="tool-row">
            <TextField label="Invoice no." value={invoice} onChange={setInvoice} />
            <NumberField label="Amount due (₹)" value={amount} onChange={setAmount} />
          </div>
          <TextField label="Due date" type="date" value={due} onChange={setDue} />
          <SelectField
            label="Language"
            value={lang}
            onChange={(v) => setLang(v as "en" | "hi")}
            options={[
              { value: "en", label: "English" },
              { value: "hi", label: "Hindi" }
            ]}
          />
        </FieldGroup>
      </div>
      <div className="tool-result">
        {tones.map((t) => {
          const text = reminder(t.tone, lang, values);
          return (
            <div className="tool-message" key={t.tone}>
              <p className="tool-result-title">
                {t.title} <span>· {t.when}</span>
              </p>
              <p className="tool-message-text" lang={lang === "hi" ? "hi" : "en"}>
                {text}
              </p>
              <div className="tool-actions">
                <CopyButton text={text} tool="payment-reminder-message-templates" />
                <WhatsappOpenLink
                  className="button ghost"
                  href={`https://wa.me/${number.length >= 11 ? number : ""}?text=${encodeURIComponent(text)}`}
                  tool="payment-reminder-message-templates"
                >
                  Send on WhatsApp
                </WhatsappOpenLink>
              </div>
            </div>
          );
        })}
        <ToolOutputFooter />
      </div>
    </div>
  );
}

const prefixes = ["Shri", "Sai", "Om", "Jai", "Royal", "Prime", "Smart", "Super", "Star", "Quick", "City", "Metro", "Ace", "Bright", "True"];
const suffixes = ["Services", "Solutions", "Care", "Experts", "Point", "Hub", "Works", "Tech", "Zone", "Pro", "Masters", "Mart", "Associates"];
const patterns: Array<(word: string, city: string, p: string, s: string) => string> = [
  (w, _c, _p, s) => `${w} ${s}`,
  (w, _c, p) => `${p} ${w}`,
  (w, c, _p, s) => (c ? `${c} ${w} ${s}` : `${w} ${s} India`),
  (w, _c, p, s) => `${p} ${w} ${s}`,
  (w) => `${w}Wala`,
  (w, c) => (c ? `${w} ${c}` : `${w} Express`),
  (w) => `Fix My ${w}`,
  (w, _c, _p, s) => `${w}${s.toLowerCase()}`
];

export function BusinessNameGenerator() {
  const [keyword, setKeyword] = useState("AC");
  const [city, setCity] = useState("");
  const [seed, setSeed] = useState(1);
  const word = keyword.trim().replace(/\s+/g, " ") || "Service";
  const words = word.split(" ").map((w) => (w.length <= 3 ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)));
  const w = words.join(" ");
  const c = city.trim() ? city.trim().charAt(0).toUpperCase() + city.trim().slice(1) : "";

  const names = new Set<string>();
  let i = 0;
  while (names.size < 24 && i < 200) {
    const p = prefixes[(i * 7 + seed * 3) % prefixes.length];
    const s = suffixes[(i * 5 + seed) % suffixes.length];
    names.add(patterns[(i + seed) % patterns.length](w, c, p, s));
    i++;
  }

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <FieldGroup title="Your business">
          <TextField label="What you do (one or two words)" value={keyword} onChange={setKeyword} placeholder="CCTV, RO, Electric, Pest control" />
          <TextField label="City (optional)" value={city} onChange={setCity} placeholder="Indore" />
          <button type="button" className="button secondary" onClick={() => setSeed(seed + 1)}>
            Show more names
          </button>
        </FieldGroup>
        <p className="tool-note">Before you print boards, search the name on Google Maps and the trademark register, and check the domain is free.</p>
      </div>
      <div className="tool-result">
        <ul className="tool-names">
          {[...names].map((name) => (
            <li key={name}>
              <span>{name}</span>
              <CopyButton text={name} tool="business-name-generator" />
            </li>
          ))}
        </ul>
        <ToolOutputFooter />
      </div>
    </div>
  );
}
