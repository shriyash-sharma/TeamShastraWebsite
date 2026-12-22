"use client";

import { useEffect, useState } from "react";
import { formatMonth, inr, monthNames, num, rupeesInWords, thisMonthIso } from "@/lib/tools/format";
import { CheckField, FieldGroup, LeadFields, MoreOptions, NumberField, PrintBar, SelectField, TextArea, TextField, ToolLayout, useStoredState } from "../ui";

const TOOL = "rent-receipt-generator";

function monthsBetween(from: string, to: string): string[] {
  if (!from || !to) return [];
  let [y, m] = from.split("-").map(Number);
  const [ty, tm] = to.split("-").map(Number);
  const result: string[] = [];
  while ((y < ty || (y === ty && m <= tm)) && result.length < 24) {
    result.push(`${y}-${String(m).padStart(2, "0")}`);
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
  }
  return result;
}

export function RentReceiptGenerator() {
  const [tenant, setTenant] = useStoredState("ts_tools_rent_v1", {
    tenant: "",
    landlord: "",
    landlordPan: "",
    address: "",
    rent: "15000",
    mode: "Bank transfer"
  });
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [day, setDay] = useState("5");
  const [revenueStamp, setRevenueStamp] = useState(true);

  useEffect(() => {
    const now = thisMonthIso();
    const [y, m] = now.split("-").map(Number);
    // Default to the current financial year so far: April to this month.
    const fyStart = m >= 4 ? `${y}-04` : `${y - 1}-04`;
    setFrom(fyStart);
    setTo(now);
  }, []);

  const months = monthsBetween(from, to);
  const rent = num(tenant.rent);
  const yearly = rent * 12;
  const set = (key: keyof typeof tenant) => (value: string) => setTenant({ ...tenant, [key]: value });

  const form = (
    <>
      <LeadFields />
      <FieldGroup title="Rent receipts">
        <div className="tool-row">
          <TextField label="Tenant name (you)" value={tenant.tenant} onChange={set("tenant")} />
          <TextField label="Landlord name" value={tenant.landlord} onChange={set("landlord")} />
        </div>
        <NumberField label="Monthly rent (₹)" value={tenant.rent} onChange={set("rent")} />
        <TextArea label="Rented property address" value={tenant.address} onChange={set("address")} rows={2} />
        <MoreOptions label="Months, landlord PAN, payment mode">
          <div className="tool-row">
            <TextField label="From month" type="month" value={from} onChange={setFrom} />
            <TextField label="To month" type="month" value={to} onChange={setTo} />
          </div>
          <TextField
            label="Landlord PAN"
            value={tenant.landlordPan}
            onChange={(v) => set("landlordPan")(v.toUpperCase())}
            maxLength={10}
            hint={yearly > 100000 ? "Needed: your rent is above ₹1 lakh a year." : "Needed only when rent is above ₹1 lakh a year."}
          />
          <div className="tool-row">
            <SelectField
              label="Paid by"
              value={tenant.mode}
              onChange={set("mode")}
              options={["Bank transfer", "UPI", "Cash", "Cheque"].map((value) => ({ value, label: value }))}
            />
            <NumberField label="Rent paid on day" value={day} onChange={setDay} min={1} />
          </div>
          <CheckField label="Show a box for a revenue stamp (cash rent above ₹5,000)" checked={revenueStamp} onChange={setRevenueStamp} />
        </MoreOptions>
      </FieldGroup>
    </>
  );

  const preview = (
    <div className="doc-receipts">
      <p className="doc-small doc-screen-only">
        {months.length} receipt{months.length === 1 ? "" : "s"} · {inr(rent * months.length)} in total. Each prints on its own part of the page.
      </p>
      {months.map((month) => {
        const [y, m] = month.split("-").map(Number);
        const paidDay = Math.min(Math.max(1, Math.round(num(day)) || 1), 28);
        return (
          <div className="doc-receipt" key={month}>
            <div className="doc-receipt-head">
              <p className="doc-title">Rent Receipt</p>
              <p className="doc-small">{formatMonth(month)}</p>
            </div>
            <p>
              Received a sum of <strong>{inr(rent)}</strong> ({rupeesInWords(rent)}) from <strong>{tenant.tenant || "[Tenant name]"}</strong> towards
              rent for the period {monthNames[m - 1]} {y}, for the property at {tenant.address || "[address]"}.
            </p>
            <p className="doc-small">
              Paid by {tenant.mode.toLowerCase()} on {paidDay} {monthNames[m - 1]} {y}.
            </p>
            <div className="doc-receipt-sign">
              <div>
                <p className="doc-strong">{tenant.landlord || "[Landlord name]"}</p>
                {tenant.landlordPan ? <p className="doc-small">PAN {tenant.landlordPan}</p> : null}
                <p className="doc-small">Landlord signature</p>
              </div>
              {revenueStamp && tenant.mode === "Cash" && rent > 5000 ? <div className="doc-stamp">Revenue stamp</div> : null}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <ToolLayout
      form={form}
      preview={preview}
      actions={<PrintBar tool={TOOL} fileName={`Rent receipts ${tenant.tenant} ${from} to ${to}`.trim()} />}
    />
  );
}
