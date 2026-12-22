"use client";

import { useEffect, useMemo, useState } from "react";
import { inr, num } from "@/lib/tools/format";
import { encodeQr, qrPath } from "@/lib/tools/qr";
import {
  FieldGroup,
  GatedButton,
  LeadFields,
  markToolComplete,
  NumberField,
  PrintBar,
  SelectField,
  TextField,
  ToolOutputFooter,
  trackTool,
  useBusiness,
  useStoredState
} from "../ui";

/** Older versions kept the business name in the tool's own storage: carry it into the shared profile once. */
function useCarryBusinessName(oldName: string) {
  const [, setBusiness] = useBusiness();
  useEffect(() => {
    const name = oldName.trim();
    if (name) setBusiness((prev) => (prev.name.trim() ? prev : { ...prev, name }));
  }, [oldName, setBusiness]);
}

function QrSvg({ text, size = 240, colour = "#000000", label }: { text: string; size?: number; colour?: string; label: string }) {
  const matrix = useMemo(() => {
    try {
      return text ? encodeQr(text, "M") : null;
    } catch {
      return null;
    }
  }, [text]);
  if (!matrix) return <div className="tool-qr-empty">Fill in the details to see the QR code</div>;
  const dim = matrix.length + 8;
  return (
    <svg className="tool-qr" role="img" aria-label={label} viewBox={`0 0 ${dim} ${dim}`} width={size} height={size} shapeRendering="crispEdges">
      <rect width={dim} height={dim} fill="#ffffff" />
      <path d={qrPath(matrix)} fill={colour} />
    </svg>
  );
}

/** Saves the QR (inside `svgSelector`) as a PNG at 1024 px. */
function downloadPng(container: HTMLElement | null, fileName: string, tool: string) {
  const svg = container?.querySelector("svg.tool-qr");
  if (!svg) return;
  const xml = new XMLSerializer().serializeToString(svg);
  const img = new Image();
  img.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1104;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, 1024, 1024);
    ctx.fillStyle = "#5d6863";
    ctx.font = "22px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Generated via TeamShastra — Field Operations & Billing App for Contractors", 512, 1072);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `${fileName}.png`;
    a.click();
    trackTool("tool_download_png", tool);
    markToolComplete(tool, "png");
  };
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
}

/** UPI deep link as defined by NPCI's UPI linking specification. */
export function upiLink(payee: string, name: string, amount: number, note: string): string {
  const params = [`pa=${encodeURIComponent(payee.trim())}`, `pn=${encodeURIComponent(name.trim() || payee.trim())}`];
  if (amount > 0) params.push(`am=${amount.toFixed(2)}`);
  params.push("cu=INR");
  if (note.trim()) params.push(`tn=${encodeURIComponent(note.trim().slice(0, 50))}`);
  return `upi://pay?${params.join("&")}`;
}

const UPI_PATTERN = /^[a-zA-Z0-9.\-_]{2,256}@[a-zA-Z][a-zA-Z0-9]{1,64}$/;

export function UpiQrGenerator() {
  const [saved, setSaved] = useStoredState("ts_tools_upi_v1", { upi: "", name: "" });
  const [business] = useBusiness();
  useCarryBusinessName(saved.name);
  const payeeName = business.name;
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const validUpi = UPI_PATTERN.test(saved.upi.trim());
  const link = validUpi ? upiLink(saved.upi, payeeName, num(amount), note) : "";

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <LeadFields nameLabel="Business name (shown to the payer)" />
        <FieldGroup title="Payment details">
          <TextField
            label="Your UPI ID"
            value={saved.upi}
            onChange={(upi) => setSaved({ ...saved, upi })}
            placeholder="yourshop@okaxis"
            hint={saved.upi && !validUpi ? "A UPI ID looks like name@bank" : "Find it in your UPI app's profile."}
          />
          <NumberField label="Amount (₹), optional" value={amount} onChange={setAmount} hint="Leave blank so the customer types the amount." />
          <TextField label="Note, optional" value={note} onChange={setNote} placeholder="Invoice INV-104" maxLength={50} />
        </FieldGroup>
        <p className="tool-note">
          Test it: scan with your own phone and check the name before you share it. Money goes straight to your UPI ID; TeamShastra never
          touches it. We keep your business name and phone to contact you about TeamShastra, never your UPI ID or payments.
        </p>
      </div>
      <div className="tool-result">
        <div className="tool-qr-card tool-print-area" ref={setBox}>
          <p className="tool-qr-title">{payeeName || "Scan to pay"}</p>
          <QrSvg text={link} label={`UPI QR code for ${saved.upi}`} />
          <p className="tool-qr-sub">
            {num(amount) > 0 ? `Pay ${inr(num(amount))}` : "Scan with any UPI app"}
            {saved.upi ? ` · ${saved.upi}` : ""}
          </p>
          <ToolOutputFooter />
        </div>
        {link ? (
          <>
            <div className="tool-actions">
              <GatedButton className="button primary" onClick={() => downloadPng(box, `UPI QR ${payeeName || saved.upi}`, "upi-qr-code-generator")}>
                Download PNG
              </GatedButton>
            </div>
            <PrintBar tool="upi-qr-code-generator" fileName={`UPI QR ${payeeName}`} label="Print or save as PDF" />
          </>
        ) : null}
      </div>
    </div>
  );
}

export function GoogleReviewQrGenerator() {
  const [saved, setSaved] = useStoredState("ts_tools_review_v1", { link: "", business: "", headline: "Happy with our service?", colour: "#1a73e8" });
  const [business] = useBusiness();
  useCarryBusinessName(saved.business);
  const businessName = business.name;
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const link = saved.link.trim();
  const looksRight = /^https:\/\/(g\.page|search\.google\.com|www\.google\.com|maps\.app\.goo\.gl|g\.co|goo\.gl)\//.test(link);

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <LeadFields />
        <FieldGroup title="Your review link">
          <TextField
            label="Google review link"
            type="url"
            value={saved.link}
            onChange={(v) => setSaved({ ...saved, link: v })}
            placeholder="https://g.page/r/..../review"
            hint={link && !looksRight ? "This does not look like a Google link. It will still work if it opens your review page." : "Google Business Profile → Ask for reviews → copy the link."}
          />
          <TextField label="Headline" value={saved.headline} onChange={(headline) => setSaved({ ...saved, headline })} maxLength={40} />
          <SelectField
            label="Colour"
            value={saved.colour}
            onChange={(colour) => setSaved({ ...saved, colour })}
            options={[
              { value: "#1a73e8", label: "Blue" },
              { value: "#176f58", label: "Green" },
              { value: "#111827", label: "Black" },
              { value: "#c2410c", label: "Orange" }
            ]}
          />
        </FieldGroup>
      </div>
      <div className="tool-result">
        <div className="tool-qr-card tool-review-poster tool-print-area" ref={setBox} style={{ borderColor: saved.colour }}>
          <p className="tool-qr-title" style={{ color: saved.colour }}>
            {saved.headline || "Happy with our service?"}
          </p>
          <p className="tool-review-stars" aria-hidden="true">
            ★★★★★
          </p>
          <p className="tool-qr-sub">Scan to leave us a Google review</p>
          <QrSvg text={link} label={`QR code for ${businessName || "your"} Google review page`} size={260} />
          <p className="tool-review-business">{businessName || "Your business"}</p>
          <p className="tool-qr-sub">It takes 30 seconds. Thank you!</p>
          <ToolOutputFooter />
        </div>
        {link ? (
          <>
            <div className="tool-actions">
              <GatedButton className="button primary" onClick={() => downloadPng(box, `Review QR ${businessName}`, "google-review-qr-code-generator")}>
                Download QR as PNG
              </GatedButton>
            </div>
            <PrintBar tool="google-review-qr-code-generator" fileName={`Review poster ${businessName}`} label="Print the poster (PDF)" />
          </>
        ) : null}
      </div>
    </div>
  );
}
