"use client";

import { useState } from "react";
import { inr, num, round2 } from "@/lib/tools/format";
import { BigNumber, CalcLayout, FieldGroup, MoreOptions, NumberField, ResultRows, SelectField } from "../ui";

export function OvertimeCalculator() {
  const [payType, setPayType] = useState("monthly");
  const [pay, setPay] = useState("15600");
  const [divisor, setDivisor] = useState("26");
  const [hours, setHours] = useState("8");
  const [otHours, setOtHours] = useState("6");
  const [multiplier, setMultiplier] = useState("2");

  const amount = num(pay);
  const dailyHours = num(hours) || 8;
  const daily = payType === "monthly" ? amount / (num(divisor) || 26) : payType === "daily" ? amount : amount * dailyHours;
  const hourly = payType === "hourly" ? amount : daily / dailyHours;
  const otRate = hourly * (num(multiplier) || 2);
  const otPay = round2(otRate * num(otHours));

  return (
    <CalcLayout
      form={
        <FieldGroup title="Pay and hours">
          <SelectField
            label="Paid"
            value={payType}
            onChange={setPayType}
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "daily", label: "Per day" },
              { value: "hourly", label: "Per hour" }
            ]}
          />
          <NumberField
            label={payType === "monthly" ? "Monthly salary (₹)" : payType === "daily" ? "Daily wage (₹)" : "Hourly rate (₹)"}
            value={pay}
            onChange={setPay}
          />
          <NumberField label="Overtime hours" value={otHours} onChange={setOtHours} />
          <MoreOptions label="Normal hours, days in a month, overtime rate">
            <NumberField label="Normal hours a day" value={hours} onChange={setHours} />
            {payType === "monthly" ? (
              <SelectField
                label="Days in a salary month"
                value={divisor}
                onChange={setDivisor}
                options={[
                  { value: "26", label: "26 days" },
                  { value: "30", label: "30 days" }
                ]}
                hint="Use the same number you use to cut pay for leave."
              />
            ) : null}
            <SelectField
              label="Overtime rate"
              value={multiplier}
              onChange={setMultiplier}
              options={[
                { value: "2", label: "2× normal rate (legal minimum)" },
                { value: "2.5", label: "2.5× normal rate" },
                { value: "3", label: "3× normal rate" }
              ]}
            />
          </MoreOptions>
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Overtime pay" value={inr(otPay)} sub={`${num(otHours)} hours at ${inr(otRate)} an hour`} />
          <ResultRows
            caption="Overtime working"
            rows={[
              { label: "Normal pay per day", value: inr(daily) },
              { label: "Normal pay per hour", value: inr(hourly) },
              { label: `Overtime rate (${num(multiplier) || 2}×)`, value: inr(otRate) },
              { label: "Overtime pay", value: inr(otPay), strong: true }
            ]}
          />
        </>
      }
    />
  );
}
