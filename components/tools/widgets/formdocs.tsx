"use client";

import { FormDocEngine, type FormDocConfig } from "./FormDocEngine";

const customerFields = [
  { key: "customer", label: "Customer name", half: true },
  { key: "phone", label: "Customer phone", type: "tel" as const, half: true },
  { key: "address", label: "Site address", type: "textarea" as const }
];

const jobCard: FormDocConfig = {
  tool: "job-card-generator",
  quick: ["customer", "phone", "equipment", "complaint", "work"],
  quickTitle: "Job",
  docTitle: "Job Card",
  numberPrefix: "JC",
  groups: [
    {
      title: "Job no., date, technician, priority",
      fields: [
        { key: "number", label: "Job card no.", half: true },
        { key: "date", label: "Date", type: "date", today: true, half: true },
        { key: "jobType", label: "Job type", type: "select", options: ["Repair", "Installation", "AMC visit", "Inspection", "Complaint"], half: true },
        { key: "priority", label: "Priority", type: "select", options: ["Normal", "Urgent", "Same day"], half: true },
        { key: "technician", label: "Technician", half: true },
        { key: "visitTime", label: "Visit time", type: "time", half: true }
      ]
    },
    { title: "Customer address and phone", fields: customerFields },
    {
      title: "Serial no., checks, parts",
      fields: [
        { key: "equipment", label: "Equipment / model", placeholder: "Split AC 1.5 ton, Brand X", half: true },
        { key: "serial", label: "Serial no.", half: true },
        { key: "complaint", label: "Complaint reported", type: "textarea", placeholder: "Not cooling, water leaking" },
        {
          key: "checks",
          label: "Checks done",
          type: "checklist",
          value: "Power supply checked|0\nFilters cleaned|0\nGas pressure checked|0\nWiring and earthing checked|0\nTest run done|0"
        },
        { key: "work", label: "Work done", type: "textarea" },
        { key: "parts", label: "Parts used", type: "textarea", placeholder: "Capacitor 2.5 mfd x 1" }
      ]
    },
    {
      title: "Time in/out, status, amount",
      fields: [
        { key: "timeIn", label: "Time in", type: "time", half: true },
        { key: "timeOut", label: "Time out", type: "time", half: true },
        { key: "status", label: "Status", type: "select", options: ["Completed", "Pending parts", "Customer not available", "Needs second visit"], half: true },
        { key: "charges", label: "Amount collected (₹)", type: "number", half: true },
        { key: "remarks", label: "Customer remarks", type: "textarea" }
      ]
    }
  ],
  blocks: [
    { kind: "grid", title: "Job details", keys: ["jobType", "priority", "technician", "visitTime", "status"] },
    { kind: "grid", title: "Customer", keys: ["customer", "phone", "address"] },
    { kind: "grid", title: "Equipment", keys: ["equipment", "serial"] },
    { kind: "text", key: "complaint", label: "Complaint reported" },
    { kind: "checklist", key: "checks", label: "Checks done" },
    { kind: "text", key: "work", label: "Work done" },
    { kind: "text", key: "parts", label: "Parts used" },
    { kind: "grid", keys: ["timeIn", "timeOut", "charges"] },
    { kind: "text", key: "remarks", label: "Customer remarks" },
    { kind: "signatures", labels: ["Technician signature", "Customer signature"] }
  ],
  fileName: (v) => `Job card ${v.number ?? ""} ${v.customer ?? ""}`
};

const serviceReport: FormDocConfig = {
  tool: "service-report-generator",
  quick: ["customer", "equipment", "observation", "action"],
  quickTitle: "Visit",
  docTitle: "Service Report",
  numberPrefix: "SR",
  groups: [
    {
      title: "Report no., date, engineer, contract",
      fields: [
        { key: "number", label: "Report no.", half: true },
        { key: "date", label: "Visit date", type: "date", today: true, half: true },
        { key: "visitType", label: "Visit type", type: "select", options: ["Breakdown call", "AMC preventive visit", "Installation", "Follow-up"], half: true },
        { key: "engineer", label: "Engineer", half: true },
        { key: "contract", label: "AMC / contract no. (if any)" }
      ]
    },
    { title: "Customer address and phone", fields: customerFields },
    {
      title: "Serial no., parts, next visit",
      fields: [
        { key: "equipment", label: "Equipment / model", half: true },
        { key: "serial", label: "Serial no.", half: true },
        { key: "observation", label: "What we found", type: "textarea" },
        { key: "action", label: "Action taken", type: "textarea" },
        { key: "parts", label: "Parts replaced", type: "textarea" },
        { key: "recommendation", label: "Recommendation", type: "textarea", placeholder: "Replace compressor before summer" },
        { key: "condition", label: "Condition after service", type: "select", options: ["Working normally", "Working, needs attention", "Not working, parts awaited"] },
        { key: "nextVisit", label: "Next visit due", type: "date" }
      ]
    },
    {
      title: "Customer rating and feedback",
      fields: [
        { key: "rating", label: "Customer rating", type: "select", options: ["Not asked", "5 - Excellent", "4 - Good", "3 - Okay", "2 - Poor", "1 - Very poor"] },
        { key: "feedback", label: "Customer feedback", type: "textarea" }
      ]
    }
  ],
  blocks: [
    { kind: "grid", title: "Visit", keys: ["visitType", "engineer", "contract"] },
    { kind: "grid", title: "Customer", keys: ["customer", "phone", "address"] },
    { kind: "grid", title: "Equipment", keys: ["equipment", "serial"] },
    { kind: "text", key: "observation", label: "What we found" },
    { kind: "text", key: "action", label: "Action taken" },
    { kind: "text", key: "parts", label: "Parts replaced" },
    { kind: "text", key: "recommendation", label: "Recommendation" },
    { kind: "grid", keys: ["condition", "nextVisit", "rating"] },
    { kind: "text", key: "feedback", label: "Customer feedback" },
    { kind: "signatures", labels: ["Engineer signature", "Customer signature and stamp"] }
  ],
  fileName: (v) => `Service report ${v.number ?? ""} ${v.customer ?? ""}`
};

const paymentReceipt: FormDocConfig = {
  tool: "payment-receipt-generator",
  quick: ["payer", "amount", "mode", "against"],
  quickTitle: "Receipt",
  docTitle: "Payment Receipt",
  numberPrefix: "RCPT",
  showGstin: true,
  groups: [
    {
      title: "Receipt no., date, reference, balance",
      fields: [
        { key: "number", label: "Receipt no.", half: true },
        { key: "date", label: "Date", type: "date", today: true, half: true },
        { key: "payer", label: "Received from", placeholder: "Customer name" },
        { key: "amount", label: "Amount received (₹)", type: "number", value: "5000", half: true },
        { key: "mode", label: "Payment mode", type: "select", options: ["UPI", "Cash", "Bank transfer", "Cheque", "Card"], half: true },
        { key: "reference", label: "UPI / cheque / transaction ref.", half: true },
        { key: "against", label: "Against invoice / for", placeholder: "Invoice INV-104", half: true },
        { key: "balance", label: "Balance still due (₹)", type: "number" },
        { key: "note", label: "Note", type: "textarea" }
      ]
    }
  ],
  blocks: [
    { kind: "grid", keys: ["payer", "mode", "reference", "against"] },
    { kind: "amount", key: "amount", label: "Amount received" },
    { kind: "grid", keys: ["balance"] },
    { kind: "text", key: "note", label: "Note" },
    { kind: "signatures", labels: ["Received by, for {business}"] }
  ],
  fileName: (v) => `Receipt ${v.number ?? ""} ${v.payer ?? ""}`
};

const warrantyCard: FormDocConfig = {
  tool: "warranty-card-generator",
  quick: ["product", "period", "customer", "phone"],
  quickTitle: "Warranty",
  docTitle: "Warranty Card",
  numberPrefix: "WC",
  groups: [
    {
      title: "Warranty no., dates, serial numbers",
      fields: [
        { key: "number", label: "Warranty no.", half: true },
        { key: "date", label: "Installation date", type: "date", today: true, half: true },
        { key: "product", label: "Product / work", placeholder: "4 camera CCTV system with 1 TB recorder" },
        { key: "serial", label: "Serial numbers", type: "textarea" },
        { key: "period", label: "Warranty period", type: "select", options: ["6 months", "1 year", "2 years", "3 years", "5 years"], value: "1 year", half: true },
        { key: "until", label: "Valid until", type: "date", half: true }
      ]
    },
    { title: "Customer address, invoice no.", fields: [...customerFields, { key: "invoice", label: "Invoice no." }] },
    {
      title: "What is covered, how to claim",
      fields: [
        {
          key: "covered",
          label: "What is covered",
          type: "textarea",
          value: "Free repair or replacement of faulty parts.\nFree service visits for problems caused by our installation."
        },
        {
          key: "notCovered",
          label: "What is not covered",
          type: "textarea",
          value: "Damage from power surges, water, fire, misuse or tampering.\nWork done by anyone else.\nConsumables and physical damage."
        },
        { key: "claim", label: "How to claim", type: "textarea", value: "Call or WhatsApp us with this warranty number and a photo of the problem." }
      ]
    }
  ],
  blocks: [
    { kind: "grid", title: "Product", keys: ["product", "serial", "period", "until"] },
    { kind: "grid", title: "Customer", keys: ["customer", "phone", "address", "invoice"] },
    { kind: "text", key: "covered", label: "What is covered" },
    { kind: "text", key: "notCovered", label: "What is not covered" },
    { kind: "text", key: "claim", label: "How to claim" },
    { kind: "signatures", labels: ["Customer signature", "For {business}"] }
  ],
  fileName: (v) => `Warranty card ${v.number ?? ""} ${v.customer ?? ""}`
};

export function JobCardGenerator() {
  return <FormDocEngine config={jobCard} />;
}
export function ServiceReportGenerator() {
  return <FormDocEngine config={serviceReport} />;
}
export function PaymentReceiptGenerator() {
  return <FormDocEngine config={paymentReceipt} />;
}
export function WarrantyCardGenerator() {
  return <FormDocEngine config={warrantyCard} />;
}
