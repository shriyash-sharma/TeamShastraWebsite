"use client";

import { useEffect, useState } from "react";
import { formatDate, inr, num, todayIso } from "@/lib/tools/format";
import { BusinessFields, DocHeader, FieldGroup, MoreOptions, NumberField, PrintBar, SelectField, TextArea, TextField, ToolLayout, useBusiness } from "../ui";

type LetterField = {
  key: string;
  label: string;
  type?: "text" | "date" | "number" | "select" | "textarea";
  value?: string;
  options?: string[];
  placeholder?: string;
  today?: boolean;
};

type Values = Record<string, string>;

type LetterConfig = {
  tool: string;
  title: string;
  fields: Array<{ group: string; items: LetterField[] }>;
  /** The few boxes shown up front; the rest fold under "More options" with good defaults. */
  quick: string[];
  quickTitle: string;
  /** Addressee lines under the date. */
  to: (v: Values) => string[];
  subject: (v: Values) => string;
  salutation: (v: Values) => string;
  body: (v: Values, businessName: string) => string[];
  /** Optional numbered list printed after the body. */
  list?: (v: Values, businessName: string) => string[];
  closing?: (v: Values, businessName: string) => string[];
  signatory: { nameKey: string; titleKey: string };
  acceptance?: (v: Values) => string;
  fileName: (v: Values) => string;
};

const d = (value: string) => (value ? formatDate(value) : "____");
const or = (value: string, fallback: string) => value || fallback;
const money = (value: string) => (num(value) > 0 ? inr(num(value)) : "₹____");

function LetterEngine({ config }: { config: LetterConfig }) {
  const [business, setBusiness] = useBusiness();
  const all = config.fields.flatMap((group) => group.items);
  const [values, setValues] = useState<Values>(() => Object.fromEntries(all.map((f) => [f.key, f.value ?? (f.type === "select" ? f.options?.[0] ?? "" : "")])));
  const [extra, setExtra] = useState("");

  useEffect(() => {
    const today = todayIso();
    setValues((prev) => {
      const next = { ...prev };
      all.forEach((f) => {
        if (f.today && !next[f.key]) next[f.key] = today;
      });
      return next;
    });
    // once after mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const set = (key: string) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));
  const name = business.name || "[Company name]";

  const renderField = (f: LetterField) =>
    f.type === "select" ? (
      <SelectField key={f.key} label={f.label} value={values[f.key]} onChange={set(f.key)} options={(f.options ?? []).map((o) => ({ value: o, label: o }))} />
    ) : f.type === "number" ? (
      <NumberField key={f.key} label={f.label} value={values[f.key]} onChange={set(f.key)} />
    ) : f.type === "textarea" ? (
      <TextArea key={f.key} label={f.label} value={values[f.key]} onChange={set(f.key)} placeholder={f.placeholder} />
    ) : (
      <TextField key={f.key} label={f.label} type={f.type === "date" ? "date" : "text"} value={values[f.key]} onChange={set(f.key)} placeholder={f.placeholder} />
    );
  const quickSet = new Set(config.quick);
  const byKey = new Map(all.map((f) => [f.key, f]));

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} title="Company" showGstin={false} />
      <FieldGroup title={config.quickTitle}>
        {config.quick.map((key) => byKey.get(key)).filter((f): f is LetterField => Boolean(f)).map(renderField)}
        {config.fields.map((group) => {
          const rest = group.items.filter((f) => !quickSet.has(f.key));
          return rest.length ? (
            <MoreOptions key={group.group} label={group.group}>
              {rest.map(renderField)}
            </MoreOptions>
          ) : null;
        })}
        <MoreOptions label="Add your own paragraph">
          <TextArea label="Extra paragraph" value={extra} onChange={setExtra} rows={4} />
        </MoreOptions>
      </FieldGroup>
    </>
  );

  const list = config.list?.(values, name) ?? [];
  const preview = (
    <div className="doc-letter">
      <DocHeader business={business} />
      <p className="doc-letter-date">
        {values.ref ? `Ref: ${values.ref}` : ""}
        <span>Date: {d(values.date)}</span>
      </p>
      <div className="doc-letter-to">
        {config.to(values).map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
      <p className="doc-letter-subject">Subject: {config.subject(values)}</p>
      {config.salutation(values) ? <p>{config.salutation(values)}</p> : null}
      {config.body(values, name).map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}
      {list.length ? (
        <ol className="doc-letter-list">
          {list.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ol>
      ) : null}
      {extra ? <p className="doc-pre">{extra}</p> : null}
      {config.closing?.(values, name).map((paragraph, i) => <p key={`c${i}`}>{paragraph}</p>)}
      <div className="doc-letter-sign">
        <p>For {name}</p>
        <div className="doc-sign-space" />
        <p className="doc-strong">{or(values[config.signatory.nameKey], "[Name]")}</p>
        <p>{or(values[config.signatory.titleKey], "[Designation]")}</p>
      </div>
      {config.acceptance ? (
        <div className="doc-letter-accept">
          <p>{config.acceptance(values)}</p>
          <div className="doc-signatures">
            <div>
              <span>Signature</span>
            </div>
            <div>
              <span>Date</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );

  return <ToolLayout form={form} preview={preview} actions={<PrintBar tool={config.tool} fileName={config.fileName(values)} />} />;
}

const signer: LetterField[] = [
  { key: "signName", label: "Signed by (name)" },
  { key: "signTitle", label: "Signer's designation", value: "Proprietor" }
];

const employeeBasics: LetterField[] = [
  { key: "name", label: "Employee name", placeholder: "Suresh Patil" },
  { key: "address", label: "Employee address", type: "textarea" },
  { key: "designation", label: "Designation", value: "Service Technician" }
];

const offer: LetterConfig = {
  tool: "offer-letter-generator",
  quick: ["name", "designation", "joining", "salary"],
  quickTitle: "Offer",
  title: "Offer letter",
  fields: [
    { group: "Letter date and reference no.", items: [{ key: "date", label: "Letter date", type: "date", today: true }, { key: "ref", label: "Reference no. (optional)" }] },
    {
      group: "Address, location, hours, probation",
      items: [
        ...employeeBasics,
        { key: "joining", label: "Joining date", type: "date" },
        { key: "salary", label: "Monthly salary (₹)", type: "number", value: "18000" },
        { key: "location", label: "Work location", value: "Head office and customer sites" },
        { key: "hours", label: "Working hours", value: "10 AM to 7 PM, Monday to Saturday" },
        { key: "probation", label: "Probation", type: "select", options: ["3 months", "6 months", "No probation"] },
        { key: "acceptBy", label: "Accept by", type: "date" }
      ]
    },
    { group: "Signed by", items: signer }
  ],
  to: (v) => [or(v.name, "[Employee name]"), ...(v.address ? v.address.split("\n") : [])],
  subject: (v) => `Offer of employment as ${or(v.designation, "[designation]")}`,
  salutation: (v) => `Dear ${or(v.name, "[Employee name]")},`,
  body: (v, company) => [
    `We are happy to offer you the position of ${or(v.designation, "[designation]")} at ${company}. This letter sets out the main terms of the offer.`,
    `Your monthly salary will be ${money(v.salary)}, paid by the 7th of the following month after any deductions required by law. A full salary break-up will be given with your appointment letter.`,
    `You will join on ${d(v.joining)} and work at ${or(v.location, "[location]")}. Working hours are ${or(v.hours, "[hours]")}.${v.probation && v.probation !== "No probation" ? ` You will be on probation for ${v.probation}.` : ""}`,
    "Please bring your Aadhaar, PAN, bank details, two photos and copies of your certificates on the joining day."
  ],
  closing: (v) => [
    `Please sign and return a copy of this letter${v.acceptBy ? ` by ${d(v.acceptBy)}` : ""} to accept the offer. We look forward to working with you.`
  ],
  signatory: { nameKey: "signName", titleKey: "signTitle" },
  acceptance: (v) => `I, ${or(v.name, "[Employee name]")}, accept this offer on the terms above.`,
  fileName: (v) => `Offer letter ${v.name ?? ""}`
};

const appointment: LetterConfig = {
  tool: "appointment-letter-generator",
  quick: ["name", "designation", "joining", "salary"],
  quickTitle: "Appointment",
  title: "Appointment letter",
  fields: [
    { group: "Letter date and reference no.", items: [{ key: "date", label: "Letter date", type: "date", today: true }, { key: "ref", label: "Reference no. (optional)" }] },
    {
      group: "Employee ID, hours, leave, notice period",
      items: [
        ...employeeBasics,
        { key: "employeeId", label: "Employee ID" },
        { key: "joining", label: "Date of joining", type: "date" },
        { key: "salary", label: "Monthly gross salary (₹)", type: "number", value: "18000" },
        { key: "basic", label: "Basic + DA in that salary (₹)", type: "number", value: "9000" },
        { key: "divisor", label: "Per-day pay is monthly salary divided by", type: "select", options: ["26 days", "30 days", "the actual days in the month"] },
        { key: "hours", label: "Working hours", value: "9 hours a day including a 1-hour break, 6 days a week" },
        { key: "weeklyOff", label: "Weekly off", value: "Sunday" },
        { key: "leave", label: "Paid leave", value: "12 days a year, plus national and festival holidays notified by the company" },
        { key: "probation", label: "Probation", type: "select", options: ["3 months", "6 months", "No probation"] },
        { key: "notice", label: "Notice period", type: "select", options: ["15 days", "30 days", "60 days"], value: "30 days" }
      ]
    },
    { group: "Signed by", items: signer }
  ],
  to: (v) => [or(v.name, "[Employee name]"), ...(v.address ? v.address.split("\n") : [])],
  subject: (v) => `Appointment as ${or(v.designation, "[designation]")}`,
  salutation: (v) => `Dear ${or(v.name, "[Employee name]")},`,
  body: (v, company) => [
    `Further to your acceptance of our offer, ${company} appoints you as ${or(v.designation, "[designation]")}${v.employeeId ? ` (Employee ID ${v.employeeId})` : ""} from ${d(v.joining)} on the following terms.`
  ],
  list: (v) => [
    `Salary: ${money(v.salary)} a month gross, of which Basic + DA is ${money(v.basic)}. Statutory deductions such as PF, ESI and professional tax apply where the law requires them.`,
    `Per-day pay for unpaid leave or part months is the monthly salary divided by ${v.divisor}.`,
    "Salary is paid by the 7th of the following month, with a wage slip.",
    `Working hours: ${or(v.hours, "[hours]")}. Weekly off: ${or(v.weeklyOff, "[day]")}. Overtime, when approved, is paid at twice the normal rate.`,
    `Leave: ${or(v.leave, "[leave policy]")}.`,
    v.probation && v.probation !== "No probation"
      ? `Probation: ${v.probation}. Your work will be reviewed before confirmation.`
      : "You are confirmed from the date of joining.",
    `Notice: either side may end this employment with ${v.notice}' notice or salary in place of notice.`,
    "You will keep customer details, prices and company information confidential during and after your employment.",
    "Company tools, uniforms, phones and stock given to you remain company property and must be returned when you leave."
  ],
  closing: () => ["Please sign a copy of this letter as acceptance. We wish you a long and happy career with us."],
  signatory: { nameKey: "signName", titleKey: "signTitle" },
  acceptance: (v) => `I, ${or(v.name, "[Employee name]")}, have read and accept these terms.`,
  fileName: (v) => `Appointment letter ${v.name ?? ""}`
};

const experience: LetterConfig = {
  tool: "experience-letter-generator",
  quick: ["name", "designation", "from", "to"],
  quickTitle: "Employee",
  title: "Experience letter",
  fields: [
    { group: "Letter date and reference no.", items: [{ key: "date", label: "Letter date", type: "date", today: true }, { key: "ref", label: "Reference no. (optional)" }] },
    {
      group: "Work done, conduct, he/she/they",
      items: [
        { key: "name", label: "Employee name" },
        { key: "pronoun", label: "Refer to them as", type: "select", options: ["they", "he", "she"] },
        { key: "designation", label: "Last designation", value: "Senior Technician" },
        { key: "from", label: "Worked from", type: "date" },
        { key: "to", label: "Worked until", type: "date" },
        { key: "duties", label: "Main work done", type: "textarea", value: "installation and servicing of CCTV systems, handling customer complaints and training new technicians" },
        { key: "conduct", label: "Conduct", type: "select", options: ["good", "very good", "excellent"] }
      ]
    },
    { group: "Signed by", items: signer }
  ],
  to: () => ["To whom it may concern"],
  subject: () => "Experience certificate",
  salutation: () => "",
  body: (v, company) => {
    const subject = v.pronoun === "he" ? "He" : v.pronoun === "she" ? "She" : "They";
    const possessive = v.pronoun === "he" ? "his" : v.pronoun === "she" ? "her" : "their";
    const verb = v.pronoun === "they" ? "were" : "was";
    return [
      `This is to certify that ${or(v.name, "[Employee name]")} worked with ${company} from ${d(v.from)} to ${d(v.to)}. ${subject} ${verb} working as ${or(v.designation, "[designation]")} at the time of leaving.`,
      `During this time ${possessive} work included ${or(v.duties, "[duties]")}. ${subject} ${verb} sincere, and ${possessive} conduct was ${v.conduct}.`,
      `We wish ${v.pronoun === "they" ? "them" : v.pronoun === "he" ? "him" : "her"} success in the future.`
    ];
  },
  signatory: { nameKey: "signName", titleKey: "signTitle" },
  fileName: (v) => `Experience letter ${v.name ?? ""}`
};

const relieving: LetterConfig = {
  tool: "relieving-letter-generator",
  quick: ["name", "designation", "relieved"],
  quickTitle: "Employee",
  title: "Relieving letter",
  fields: [
    { group: "Letter date and reference no.", items: [{ key: "date", label: "Letter date", type: "date", today: true }, { key: "ref", label: "Reference no. (optional)" }] },
    {
      group: "Employee ID, address, resignation date",
      items: [
        ...employeeBasics,
        { key: "employeeId", label: "Employee ID" },
        { key: "resigned", label: "Resignation date", type: "date" },
        { key: "relieved", label: "Last working day", type: "date" },
        { key: "settlement", label: "Full and final settlement", type: "select", options: ["has been paid", "will be paid within two working days", "will be paid on the next salary date"] }
      ]
    },
    { group: "Signed by", items: signer }
  ],
  to: (v) => [or(v.name, "[Employee name]"), ...(v.address ? v.address.split("\n") : [])],
  subject: () => "Relieving letter",
  salutation: (v) => `Dear ${or(v.name, "[Employee name]")},`,
  body: (v, company) => [
    `This refers to your resignation dated ${d(v.resigned)}. ${company} accepts your resignation, and you are relieved from your duties as ${or(v.designation, "[designation]")}${v.employeeId ? ` (Employee ID ${v.employeeId})` : ""} at the close of work on ${d(v.relieved)}.`,
    `You have handed over company property and work in your charge. Your full and final settlement ${v.settlement}.`,
    "Please keep customer details and company information confidential, as agreed during your employment. We thank you for your work and wish you well."
  ],
  signatory: { nameKey: "signName", titleKey: "signTitle" },
  fileName: (v) => `Relieving letter ${v.name ?? ""}`
};

const amcContract: LetterConfig = {
  tool: "amc-contract-generator",
  quick: ["customer", "equipment", "start", "end", "fee"],
  quickTitle: "Contract",
  title: "AMC contract",
  fields: [
    { group: "Contract date and no.", items: [{ key: "date", label: "Contract date", type: "date", today: true }, { key: "ref", label: "Contract no.", value: "AMC-001" }] },
    {
      group: "Customer address and contact",
      items: [
        { key: "customer", label: "Customer name" },
        { key: "address", label: "Site address", type: "textarea" },
        { key: "contact", label: "Customer contact person and phone" }
      ]
    },
    {
      group: "Contract type, visits, payment terms",
      items: [
        { key: "equipment", label: "Equipment covered", type: "textarea", value: "3 split ACs (1.5 ton) at the office, serial numbers listed in the annexure" },
        { key: "type", label: "Contract type", type: "select", options: ["Non-comprehensive (labour only)", "Comprehensive (labour and parts)"] },
        { key: "start", label: "Start date", type: "date" },
        { key: "end", label: "End date", type: "date" },
        { key: "visits", label: "Preventive visits", value: "4 visits a year, one every 3 months" },
        { key: "response", label: "Breakdown response time", value: "Within 24 hours of a call on working days" },
        { key: "fee", label: "AMC fee (₹, before GST)", type: "number", value: "7500" },
        { key: "payment", label: "Payment terms", value: "100% in advance at the start of the contract" },
        { key: "excluded", label: "Not covered", type: "textarea", value: "Damage from power fluctuation, water, fire or misuse; gas refilling beyond one top-up a year; civil, electrical or shifting work" }
      ]
    },
    { group: "Signed by", items: signer }
  ],
  to: (v) => [or(v.customer, "[Customer name]"), ...(v.address ? v.address.split("\n") : [])],
  subject: (v) => `Annual maintenance contract ${v.ref ? `no. ${v.ref}` : ""}`.trim(),
  salutation: () => "",
  body: (v, company) => [
    `This annual maintenance contract is between ${company} (the service provider) and ${or(v.customer, "[Customer name]")} (the customer), for the period ${d(v.start)} to ${d(v.end)}.`
  ],
  list: (v) => [
    `Equipment covered: ${or(v.equipment, "[equipment]")}.`,
    `Type: ${v.type}.${v.type.startsWith("Non") ? " Spare parts, when needed, will be charged separately after the customer approves a quote." : " Spare parts that fail in normal use are replaced free, except items listed as not covered."}`,
    `Preventive maintenance: ${or(v.visits, "[visits]")}. A service report will be given after each visit.`,
    `Breakdown calls: ${or(v.response, "[response time]")}. Calls are taken by phone or WhatsApp${v.contact ? `; the customer's contact is ${v.contact}` : ""}.`,
    `Fee: ${money(v.fee)} plus GST for the period. ${or(v.payment, "")}`,
    `Not covered: ${or(v.excluded, "[exclusions]")}.`,
    "Either side may end the contract with 30 days' written notice. Fees for the unused period are refunded in proportion, less any parts already supplied free.",
    "Disputes will first be settled by talking, then under the courts of the service provider's city."
  ],
  closing: () => ["Signed by both parties on the date above."],
  signatory: { nameKey: "signName", titleKey: "signTitle" },
  acceptance: (v) => `Accepted for ${or(v.customer, "[Customer name]")}:`,
  fileName: (v) => `AMC contract ${v.ref ?? ""} ${v.customer ?? ""}`
};

export function OfferLetterGenerator() {
  return <LetterEngine config={offer} />;
}
export function AppointmentLetterGenerator() {
  return <LetterEngine config={appointment} />;
}
export function ExperienceLetterGenerator() {
  return <LetterEngine config={experience} />;
}
export function RelievingLetterGenerator() {
  return <LetterEngine config={relieving} />;
}
export function AmcContractGenerator() {
  return <LetterEngine config={amcContract} />;
}
