"use client";

import { useEffect, useState } from "react";
import { daysInMonth, formatMonth, inr, num, round2, thisMonthIso } from "@/lib/tools/format";
import { perDayRate, type DivisorMethod } from "@/lib/tools/payroll";
import { BigNumber, CalcLayout, FieldGroup, NumberField, ResultRows, SelectField, TextField } from "../ui";

export function PerDaySalaryCalculator() {
  const [monthly, setMonthly] = useState("18000");
  const [method, setMethod] = useState<DivisorMethod>("26");
  const [month, setMonth] = useState("");
  const [unpaid, setUnpaid] = useState("2");
  const [halfDays, setHalfDays] = useState("0");

  useEffect(() => setMonth(thisMonthIso()), []);

  const [y, m] = (month || "2026-01").split("-").map(Number);
  const calendar = daysInMonth(y, m);
  const salary = num(monthly);
  const rate = perDayRate(salary, method, calendar);
  const cutDays = num(unpaid) + num(halfDays) * 0.5;
  const cut = round2(rate * cutDays);
  const pay = round2(Math.max(0, salary - cut));
  const compare = (["26", "30", "calendar"] as DivisorMethod[]).map((option) => {
    const r = perDayRate(salary, option, calendar);
    return {
      label: option === "calendar" ? `Actual days (${calendar})` : `${option} days`,
      value: `${inr(r)} a day · pay ${inr(Math.max(0, salary - r * cutDays))}`
    };
  });

  return (
    <CalcLayout
      form={
        <FieldGroup title="Salary and days">
          <NumberField label="Monthly salary (₹)" value={monthly} onChange={setMonthly} />
          <SelectField
            label="Divide by"
            value={method}
            onChange={(v) => setMethod(v as DivisorMethod)}
            options={[
              { value: "26", label: "26 days (Sundays already paid)" },
              { value: "30", label: "30 days" },
              { value: "calendar", label: "Actual days in the month" }
            ]}
          />
          <TextField label="Month" type="month" value={month} onChange={setMonth} hint={`${calendar} days in ${month ? formatMonth(month) : "this month"}`} />
          <div className="tool-row">
            <NumberField label="Unpaid days" value={unpaid} onChange={setUnpaid} />
            <NumberField label="Half days" value={halfDays} onChange={setHalfDays} />
          </div>
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Salary for the month" value={inr(pay)} sub={`One day's pay is ${inr(rate)}`} />
          <ResultRows
            caption="Per-day salary working"
            rows={[
              { label: "Monthly salary", value: inr(salary) },
              { label: `Per-day pay (÷ ${method === "calendar" ? calendar : method})`, value: inr(rate) },
              { label: `Days cut (${num(unpaid)} unpaid + ${num(halfDays)} half)`, value: `${cutDays}` },
              { label: "Amount cut", value: `-${inr(cut)}` },
              { label: "Pay this month", value: inr(pay), strong: true }
            ]}
          />
          <p className="tool-result-title">Same month with each method</p>
          <ResultRows caption="Comparison of divisors" rows={compare} />
        </>
      }
    />
  );
}
