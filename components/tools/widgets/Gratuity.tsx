"use client";

import { useState } from "react";
import { inr, num } from "@/lib/tools/format";
import { GRATUITY_TAX_FREE_LIMIT, gratuity } from "@/lib/tools/payroll";
import { BigNumber, CalcLayout, FieldGroup, NumberField, ResultRows, SelectField } from "../ui";

export function GratuityCalculator() {
  const [wages, setWages] = useState("25000");
  const [years, setYears] = useState("7");
  const [months, setMonths] = useState("8");
  const [type, setType] = useState("permanent");

  const y = Math.floor(num(years));
  const m = Math.floor(num(months));
  const result = gratuity(num(wages), y, m);
  const totalMonths = y * 12 + m;
  const eligible = type === "fixed" ? totalMonths >= 12 : totalMonths >= 60;
  const amount = eligible ? result.amount : 0;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Service and wages">
          <NumberField label="Last monthly Basic + DA (₹)" value={wages} onChange={setWages} />
          <div className="tool-row">
            <NumberField label="Years of service" value={years} onChange={setYears} />
            <NumberField label="Extra months" value={months} onChange={setMonths} />
          </div>
          <SelectField
            label="Employment type"
            value={type}
            onChange={setType}
            options={[
              { value: "permanent", label: "Permanent (5 years needed)" },
              { value: "fixed", label: "Fixed-term (1 year needed)" }
            ]}
          />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber
            label="Gratuity payable"
            value={inr(amount)}
            sub={eligible ? `${result.serviceYears} years counted` : type === "fixed" ? "Less than 1 year of service" : "Less than 5 years of service"}
          />
          <ResultRows
            caption="Gratuity working"
            rows={[
              { label: "Last monthly wages", value: inr(num(wages)) },
              { label: "Years counted (part year over 6 months = 1)", value: String(result.serviceYears) },
              { label: "Formula", value: "wages × 15 × years ÷ 26" },
              { label: "Gratuity", value: inr(amount), strong: true },
              ...(amount > GRATUITY_TAX_FREE_LIMIT ? [{ label: "Above the ₹20 lakh tax-free limit by", value: inr(amount - GRATUITY_TAX_FREE_LIMIT) }] : [])
            ]}
          />
        </>
      }
    />
  );
}
