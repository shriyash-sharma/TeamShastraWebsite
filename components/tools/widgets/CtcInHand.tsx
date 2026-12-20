"use client";

import { useState } from "react";
import { inr, inrWhole, num } from "@/lib/tools/format";
import { codeWages, esiContribution, newRegimeSlabs, newRegimeTax, NEW_REGIME_STANDARD_DEDUCTION, pfContribution } from "@/lib/tools/payroll";
import { BigNumber, CalcLayout, CheckField, FieldGroup, MoreOptions, NumberField, ResultRows, SelectField } from "../ui";

export function CtcInHandCalculator() {
  const [ctc, setCtc] = useState("600000");
  const [basicPct, setBasicPct] = useState("50");
  const [pfMode, setPfMode] = useState("capped");
  const [employerPfInCtc, setEmployerPfInCtc] = useState(true);
  const [gratuityInCtc, setGratuityInCtc] = useState(false);
  const [pt, setPt] = useState("200");
  const [withTax, setWithTax] = useState(true);

  const annualCtc = num(ctc);
  // Employer costs inside the CTC are taken out first to find the monthly gross.
  let monthlyGross = annualCtc / 12;
  let basic = 0;
  let employerPf = 0;
  let gratuityMonthly = 0;
  for (let i = 0; i < 6; i++) {
    basic = (monthlyGross * num(basicPct)) / 100;
    const wages = codeWages(basic, monthlyGross);
    const pf = pfMode === "none" ? null : pfContribution(wages, pfMode === "capped");
    employerPf = employerPfInCtc && pf ? pf.employee : 0;
    gratuityMonthly = gratuityInCtc ? (wages * 15) / 26 / 12 : 0;
    monthlyGross = annualCtc / 12 - employerPf - gratuityMonthly;
  }
  const wages = codeWages(basic, monthlyGross);
  const employeePf = pfMode === "none" ? 0 : pfContribution(wages, pfMode === "capped").employee;
  const esi = esiContribution(monthlyGross).employee;
  const ptMonthly = num(pt);
  const annualGross = monthlyGross * 12;
  const tax = withTax ? newRegimeTax(annualGross) : { taxable: 0, tax: 0 };
  const monthlyTax = tax.tax / 12;
  const inHand = monthlyGross - employeePf - esi - ptMonthly - monthlyTax;

  return (
    <CalcLayout
      form={
        <>
          <FieldGroup title="CTC">
            <NumberField label="Yearly CTC (₹)" value={ctc} onChange={setCtc} />
          </FieldGroup>
          <MoreOptions label="Basic %, PF, gratuity, professional tax, income tax">
            <NumberField
              label="Basic + DA as % of gross"
              value={basicPct}
              onChange={setBasicPct}
              suffix="%"
              hint="The Labour Codes treat at least 50% of pay as wages."
            />
            <SelectField
              label="PF"
              value={pfMode}
              onChange={setPfMode}
              options={[
                { value: "capped", label: "12% on wages up to ₹25,000" },
                { value: "full", label: "12% on full Basic + DA" },
                { value: "none", label: "No PF" }
              ]}
            />
            <CheckField label="Employer PF is part of the CTC" checked={employerPfInCtc} onChange={setEmployerPfInCtc} />
            <CheckField label="Gratuity is part of the CTC" checked={gratuityInCtc} onChange={setGratuityInCtc} />
            <NumberField label="Professional tax a month (₹)" value={pt} onChange={setPt} hint="Depends on your state; 0 if none." />
            <CheckField label="Take out income tax (new regime)" checked={withTax} onChange={setWithTax} />
          </MoreOptions>
        </>
      }
      result={
        <>
          <BigNumber label="In-hand salary a month" value={inrWhole(inHand)} sub={`${inrWhole(inHand * 12)} a year`} />
          <ResultRows
            caption="CTC break-up"
            rows={[
              { label: "Monthly CTC", value: inr(annualCtc / 12) },
              ...(employerPf ? [{ label: "Employer PF (inside CTC)", value: `-${inr(employerPf)}` }] : []),
              ...(gratuityMonthly ? [{ label: "Gratuity provision (inside CTC)", value: `-${inr(gratuityMonthly)}` }] : []),
              { label: "Gross salary", value: inr(monthlyGross), strong: true },
              { label: `Basic + DA (${num(basicPct)}%)`, value: inr(basic) },
              ...(employeePf ? [{ label: "Employee PF", value: `-${inr(employeePf)}` }] : []),
              ...(esi ? [{ label: "Employee ESI (0.75%)", value: `-${inr(esi)}` }] : []),
              ...(ptMonthly ? [{ label: "Professional tax", value: `-${inr(ptMonthly)}` }] : []),
              ...(withTax ? [{ label: "Income tax (monthly share)", value: `-${inr(monthlyTax)}` }] : []),
              { label: "In-hand salary", value: inr(inHand), strong: true }
            ]}
          />
          {withTax ? (
            <details className="tool-details">
              <summary>How the tax was worked out</summary>
              <p>
                Yearly gross {inrWhole(annualGross)} minus the {inrWhole(NEW_REGIME_STANDARD_DEDUCTION)} standard deduction gives taxable income of{" "}
                {inrWhole(tax.taxable)}. Tax after the rebate and 4% cess: {inrWhole(tax.tax)} a year. Slabs used:{" "}
                {newRegimeSlabs
                  .map((slab, i) => {
                    const from = i === 0 ? 0 : newRegimeSlabs[i - 1].upTo;
                    return slab.upTo === Infinity
                      ? `above ${inrWhole(from)} at ${slab.rate * 100}%`
                      : `${inrWhole(from)} to ${inrWhole(slab.upTo)} at ${slab.rate * 100}%`;
                  })
                  .join("; ")}
                . Surcharge on income above ₹50 lakh is not included.
              </p>
            </details>
          ) : null}
        </>
      }
    />
  );
}
