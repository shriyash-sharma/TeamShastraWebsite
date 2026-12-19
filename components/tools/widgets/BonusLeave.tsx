"use client";

import { useState } from "react";
import { inr, num, round2 } from "@/lib/tools/format";
import { BONUS_CALCULATION_CEILING, BONUS_ELIGIBLE_WAGE } from "@/lib/tools/payroll";
import { BigNumber, CalcLayout, FieldGroup, NumberField, ResultRows, SelectField } from "../ui";

export function BonusCalculator() {
  const [wage, setWage] = useState("15000");
  const [months, setMonths] = useState("12");
  const [percent, setPercent] = useState("8.33");
  const [ceiling, setCeiling] = useState(String(BONUS_CALCULATION_CEILING));

  const monthly = num(wage);
  const eligible = monthly > 0 && monthly <= BONUS_ELIGIBLE_WAGE;
  const base = Math.min(monthly, Math.max(num(ceiling), BONUS_CALCULATION_CEILING));
  const pct = Math.min(Math.max(num(percent), 8.33), 20);
  const bonus = eligible ? round2((base * Math.min(12, num(months)) * pct) / 100) : 0;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Wages and year">
          <NumberField label="Monthly wages: Basic + DA (₹)" value={wage} onChange={setWage} />
          <NumberField label="Months worked in the year" value={months} onChange={setMonths} />
          <SelectField
            label="Bonus rate"
            value={percent}
            onChange={setPercent}
            options={["8.33", "10", "12", "15", "20"].map((v) => ({ value: v, label: `${v}%${v === "8.33" ? " (minimum)" : v === "20" ? " (maximum)" : ""}` }))}
          />
          <NumberField
            label="Calculation ceiling (₹ a month)"
            value={ceiling}
            onChange={setCeiling}
            hint="₹7,000 or your state's minimum wage for the job, whichever is higher."
          />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Bonus for the year" value={inr(bonus)} sub={eligible ? `${pct}% of ${inr(base)} × ${Math.min(12, num(months))} months` : `Wages above ${inr(BONUS_ELIGIBLE_WAGE)} a month are outside the statutory bonus`} />
          <ResultRows
            caption="Bonus working"
            rows={[
              { label: "Monthly wages", value: inr(monthly) },
              { label: "Wages used for bonus", value: inr(base) },
              { label: "Bonus rate", value: `${pct}%` },
              { label: "Bonus", value: inr(bonus), strong: true }
            ]}
          />
        </>
      }
    />
  );
}

export function LeaveEncashmentCalculator() {
  const [basic, setBasic] = useState("20000");
  const [days, setDays] = useState("15");
  const [divisor, setDivisor] = useState("30");

  const perDay = num(basic) / (num(divisor) || 30);
  const amount = round2(perDay * num(days));

  return (
    <CalcLayout
      form={
        <FieldGroup title="Leave and pay">
          <NumberField label="Monthly Basic + DA (₹)" value={basic} onChange={setBasic} hint="Use gross pay if your policy says so." />
          <NumberField label="Unused paid leave days" value={days} onChange={setDays} />
          <SelectField
            label="Days in a month for this policy"
            value={divisor}
            onChange={setDivisor}
            options={[
              { value: "30", label: "30 days" },
              { value: "26", label: "26 days" }
            ]}
          />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Leave encashment" value={inr(amount)} sub={`${num(days)} days at ${inr(perDay)} a day`} />
          <ResultRows
            caption="Leave encashment working"
            rows={[
              { label: "Monthly pay used", value: inr(num(basic)) },
              { label: `Per-day pay (÷ ${divisor})`, value: inr(perDay) },
              { label: "Days encashed", value: String(num(days)) },
              { label: "Amount", value: inr(amount), strong: true }
            ]}
          />
        </>
      }
    />
  );
}
