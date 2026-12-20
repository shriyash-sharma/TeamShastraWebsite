"use client";

import { useEffect, useState } from "react";
import { daysInMonth, formatDate, formatMonth, inr, num, round2, rupeesInWords, thisMonthIso } from "@/lib/tools/format";
import { esiContribution, pfContribution } from "@/lib/tools/payroll";
import {
  BusinessFields,
  CheckField,
  DocHeader,
  FieldGroup,
  MoreOptions,
  NumberField,
  PrintBar,
  SelectField,
  TextField,
  ToolLayout,
  useBusiness
} from "../ui";

type Row = { label: string; amount: string };

const TOOL = "salary-slip-generator";

export function SalarySlipGenerator() {
  const [business, setBusiness] = useBusiness();
  const [month, setMonth] = useState("");
  const [employee, setEmployee] = useState({ name: "", code: "", designation: "Technician", joining: "", uan: "", bank: "", pan: "" });
  const [divisor, setDivisor] = useState("26");
  const [workingDays, setWorkingDays] = useState("26");
  const [paidDays, setPaidDays] = useState("26");
  const [prorate, setProrate] = useState(true);
  const [earnings, setEarnings] = useState<Row[]>([{ label: "Basic salary", amount: "15000" }]);
  const [extras, setExtras] = useState<Row[]>([
    { label: "Overtime", amount: "" },
    { label: "Bonus / incentive", amount: "" }
  ]);
  const [autoPf, setAutoPf] = useState(false);
  const [autoEsi, setAutoEsi] = useState(false);
  const [deductions, setDeductions] = useState<Row[]>([
    { label: "Professional tax", amount: "" },
    { label: "Salary advance recovery", amount: "" },
    { label: "TDS", amount: "" }
  ]);
  const [payment, setPayment] = useState({ mode: "Bank transfer", date: "" });

  useEffect(() => setMonth(thisMonthIso()), []);

  // Working days follow the divisor: 26 or 30 fixed, or the actual days in the chosen month.
  useEffect(() => {
    if (divisor === "calendar" && month) {
      const [y, m] = month.split("-").map(Number);
      setWorkingDays(String(daysInMonth(y, m)));
    } else if (divisor !== "custom") {
      setWorkingDays(divisor);
    }
  }, [divisor, month]);

  const working = num(workingDays);
  const paid = Math.min(num(paidDays), working || num(paidDays));
  const ratio = prorate && working > 0 ? paid / working : 1;

  const earned = earnings.map((row) => ({ label: row.label, full: num(row.amount), amount: round2(num(row.amount) * ratio) }));
  const extraRows = extras.filter((row) => num(row.amount) > 0).map((row) => ({ label: row.label, amount: num(row.amount) }));
  const gross = round2([...earned, ...extraRows].reduce((sum, row) => sum + row.amount, 0));
  const basicEarned = earned.find((row) => /basic/i.test(row.label))?.amount ?? 0;
  const daEarned = earned.find((row) => /^da$|dearness/i.test(row.label))?.amount ?? 0;
  const pf = autoPf ? pfContribution(basicEarned + daEarned).employee : 0;
  const esi = autoEsi ? esiContribution(gross).employee : 0;
  const statutory = [
    ...(pf > 0 ? [{ label: "Provident fund (12%)", amount: pf }] : []),
    ...(esi > 0 ? [{ label: "ESI (0.75%)", amount: esi }] : [])
  ];
  const otherDeductions = deductions.filter((row) => num(row.amount) > 0).map((row) => ({ label: row.label, amount: num(row.amount) }));
  const allDeductions = [...statutory, ...otherDeductions];
  const totalDeductions = round2(allDeductions.reduce((sum, row) => sum + row.amount, 0));
  const net = round2(gross - totalDeductions);

  const editRows = (rows: Row[], setRows: (rows: Row[]) => void, addLabel: string) => (
    <>
      {rows.map((row, index) => (
        <div className="tool-row" key={index}>
          <TextField label="Name" value={row.label} onChange={(label) => setRows(rows.map((r, i) => (i === index ? { ...r, label } : r)))} />
          <NumberField
            label="Amount (₹)"
            value={row.amount}
            onChange={(amount) => setRows(rows.map((r, i) => (i === index ? { ...r, amount } : r)))}
          />
        </div>
      ))}
      <button type="button" className="tool-link-button" onClick={() => setRows([...rows, { label: "", amount: "" }])}>
        {addLabel}
      </button>
    </>
  );

  const set = (key: keyof typeof employee) => (value: string) => setEmployee({ ...employee, [key]: value });

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} title="Company" />
      <FieldGroup title="Employee and salary">
        <div className="tool-row">
          <TextField label="Employee name" value={employee.name} onChange={set("name")} placeholder="Ravi Kumar" />
          <TextField label="Salary month" type="month" value={month} onChange={setMonth} />
        </div>
        <div className="tool-row">
          <NumberField
            label="Monthly salary (₹)"
            value={earnings[0]?.amount ?? ""}
            onChange={(amount) => setEarnings(earnings.map((row, i) => (i === 0 ? { ...row, amount } : row)))}
            hint={earnings.length > 1 ? "First line of the breakup below" : "Full month, before cuts"}
          />
          <NumberField label={`Days paid (out of ${workingDays || 26})`} value={paidDays} onChange={setPaidDays} hint="Present + paid leave + holidays" />
        </div>
        <MoreOptions label="Salary breakup (HRA, allowances)">
          {editRows(earnings, setEarnings, "Add an earning")}
        </MoreOptions>
        <MoreOptions label="Overtime, bonus, PF, ESI, deductions">
          <p className="tool-more-title">This month only</p>
          {editRows(extras, setExtras, "Add another")}
          <p className="tool-more-title">Deductions</p>
          <CheckField label="Work out PF at 12% of Basic + DA" checked={autoPf} onChange={setAutoPf} hint="Wages up to ₹25,000" />
          <CheckField label="Work out ESI at 0.75% if gross is ₹21,000 or less" checked={autoEsi} onChange={setAutoEsi} />
          {editRows(deductions, setDeductions, "Add a deduction")}
        </MoreOptions>
        <MoreOptions label="Employee ID, UAN, PAN, bank, payment">
          <div className="tool-row">
            <TextField label="Employee ID" value={employee.code} onChange={set("code")} />
            <TextField label="Designation" value={employee.designation} onChange={set("designation")} />
          </div>
          <div className="tool-row">
            <TextField label="Date of joining" type="date" value={employee.joining} onChange={set("joining")} />
            <TextField label="UAN (PF)" value={employee.uan} onChange={set("uan")} inputMode="numeric" />
          </div>
          <div className="tool-row">
            <TextField label="PAN" value={employee.pan} onChange={(v) => set("pan")(v.toUpperCase())} maxLength={10} />
            <TextField label="Bank account (last 4 digits)" value={employee.bank} onChange={set("bank")} />
          </div>
          <div className="tool-row">
            <SelectField
              label="Paid by"
              value={payment.mode}
              onChange={(mode) => setPayment({ ...payment, mode })}
              options={["Bank transfer", "UPI", "Cash", "Cheque"].map((value) => ({ value, label: value }))}
            />
            <TextField label="Payment date" type="date" value={payment.date} onChange={(date) => setPayment({ ...payment, date })} />
          </div>
        </MoreOptions>
        <MoreOptions label="Working days rule">
          <SelectField
            label="Days in a salary month"
            value={divisor}
            onChange={setDivisor}
            options={[
              { value: "26", label: "26 days (Sundays already paid)" },
              { value: "30", label: "30 days" },
              { value: "calendar", label: "Actual days in the month" },
              { value: "custom", label: "My own number" }
            ]}
          />
          <NumberField label="Working days" value={workingDays} onChange={(v) => { setDivisor("custom"); setWorkingDays(v); }} />
          <CheckField label="Cut fixed pay for unpaid days" checked={prorate} onChange={setProrate} />
        </MoreOptions>
      </FieldGroup>
    </>
  );

  const detailRows: Array<[string, string]> = [
    ["Employee", employee.name || "Employee name"],
    ["Employee ID", employee.code],
    ["Designation", employee.designation],
    ["Date of joining", formatDate(employee.joining)],
    ["UAN", employee.uan],
    ["PAN", employee.pan],
    ["Bank account", employee.bank],
    ["Days paid", `${paid} of ${working}`]
  ];
  const filledDetails = detailRows.filter(([, value]) => value);
  const lineCount = Math.max(earned.length + extraRows.length, allDeductions.length);
  const earningLines = [...earned.map((row) => ({ label: row.label, amount: row.amount })), ...extraRows];

  const preview = (
    <>
      <DocHeader business={business} title="Salary Slip" meta={<p className="doc-small">For {month ? formatMonth(month) : "the month"}</p>} />
      <dl className="doc-grid">
        {filledDetails.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <table className="doc-table doc-table-split">
        <thead>
          <tr>
            <th scope="col">Earnings</th>
            <th scope="col" className="num">Amount</th>
            <th scope="col">Deductions</th>
            <th scope="col" className="num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: lineCount }, (_, i) => (
            <tr key={i}>
              <td>{earningLines[i]?.label ?? ""}</td>
              <td className="num">{earningLines[i] ? inr(earningLines[i].amount) : ""}</td>
              <td>{allDeductions[i]?.label ?? ""}</td>
              <td className="num">{allDeductions[i] ? inr(allDeductions[i].amount) : ""}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Gross earnings</td>
            <td className="num">{inr(gross)}</td>
            <td>Total deductions</td>
            <td className="num">{inr(totalDeductions)}</td>
          </tr>
        </tfoot>
      </table>
      <div className="doc-net">
        <span>Net pay</span>
        <strong>{inr(net)}</strong>
      </div>
      <p className="doc-small doc-words">{rupeesInWords(net)}</p>
      <p className="doc-small">
        {prorate && paid < working ? `Fixed pay is for ${paid} of ${working} days (monthly amount ÷ ${working} × ${paid}). ` : ""}
        Paid by {payment.mode.toLowerCase()}
        {payment.date ? ` on ${formatDate(payment.date)}` : ""}.
      </p>
      <div className="doc-signatures">
        <div>
          <span>Employee signature</span>
        </div>
        <div>
          <span>For {business.name || "the company"}</span>
        </div>
      </div>
    </>
  );

  return (
    <ToolLayout
      form={form}
      preview={preview}
      actions={<PrintBar tool={TOOL} fileName={`Salary slip ${employee.name} ${month ? formatMonth(month) : ""}`.trim()} />}
    />
  );
}
