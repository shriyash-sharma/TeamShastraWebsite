"use client";

import { useState } from "react";
import { inr, inrWhole, num, round2 } from "@/lib/tools/format";
import { BigNumber, CalcLayout, FieldGroup, MoreOptions, NumberField, ResultRows, SelectField } from "../ui";

export function ProfitMarginCalculator() {
  const [cost, setCost] = useState("1000");
  const [mode, setMode] = useState("price");
  const [price, setPrice] = useState("1400");
  const [target, setTarget] = useState("30");

  const c = num(cost);
  const sell = mode === "price" ? num(price) : mode === "margin" ? c / (1 - Math.min(num(target), 99.9) / 100) : c * (1 + num(target) / 100);
  const profit = sell - c;
  const margin = sell > 0 ? (profit / sell) * 100 : 0;
  const markup = c > 0 ? (profit / c) * 100 : 0;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Cost and price">
          <NumberField label="Your cost (₹)" value={cost} onChange={setCost} hint="Parts + labour + travel for the job or item." />
          <SelectField
            label="I know the"
            value={mode}
            onChange={setMode}
            options={[
              { value: "price", label: "Selling price" },
              { value: "margin", label: "Margin I want" },
              { value: "markup", label: "Markup I want" }
            ]}
          />
          {mode === "price" ? (
            <NumberField label="Selling price (₹)" value={price} onChange={setPrice} />
          ) : (
            <NumberField label={mode === "margin" ? "Margin (%)" : "Markup (%)"} value={target} onChange={setTarget} suffix="%" />
          )}
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Profit margin" value={`${round2(margin)}%`} sub={`Profit ${inr(profit)} on a price of ${inr(sell)}`} />
          <ResultRows
            caption="Margin and markup"
            rows={[
              { label: "Cost", value: inr(c) },
              { label: "Selling price", value: inr(sell), strong: true },
              { label: "Profit", value: inr(profit) },
              { label: "Margin (profit ÷ price)", value: `${round2(margin)}%` },
              { label: "Markup (profit ÷ cost)", value: `${round2(markup)}%` }
            ]}
          />
        </>
      }
    />
  );
}

export function BreakEvenCalculator() {
  const [fixed, setFixed] = useState("120000");
  const [price, setPrice] = useState("1200");
  const [variable, setVariable] = useState("500");
  const [days, setDays] = useState("26");

  const contribution = num(price) - num(variable);
  const units = contribution > 0 ? Math.ceil(num(fixed) / contribution) : 0;
  const revenue = units * num(price);
  const perDay = num(days) > 0 ? units / num(days) : 0;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Your month">
          <NumberField label="Fixed costs a month (₹)" value={fixed} onChange={setFixed} hint="Rent, salaries, EMIs, phone, software." />
          <NumberField label="Average charge per job (₹)" value={price} onChange={setPrice} />
          <NumberField label="Direct cost per job (₹)" value={variable} onChange={setVariable} hint="Parts, fuel and incentive for one job." />
          <NumberField label="Working days a month" value={days} onChange={setDays} />
        </FieldGroup>
      }
      result={
        contribution > 0 ? (
          <>
            <BigNumber label="Jobs needed to break even" value={`${units} a month`} sub={`About ${Math.ceil(perDay * 10) / 10} jobs a working day`} />
            <ResultRows
              caption="Break-even working"
              rows={[
                { label: "Each job leaves you (contribution)", value: inr(contribution) },
                { label: "Fixed costs", value: inr(num(fixed)) },
                { label: "Break-even jobs", value: String(units), strong: true },
                { label: "Break-even sales", value: inrWhole(revenue), strong: true },
                { label: "Profit on every job after that", value: inr(contribution) }
              ]}
            />
          </>
        ) : (
          <p className="tool-small">The charge per job has to be more than the direct cost per job.</p>
        )
      }
    />
  );
}

export function LoanEmiCalculator() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("12");
  const [years, setYears] = useState("3");

  const p = num(amount);
  const r = num(rate) / 12 / 100;
  const n = Math.round(num(years) * 12);
  const emi = n > 0 ? (r > 0 ? (p * r * (1 + r) ** n) / ((1 + r) ** n - 1) : p / n) : 0;
  const total = emi * n;
  const interest = total - p;

  const schedule: Array<{ year: number; principal: number; interest: number; balance: number }> = [];
  let balance = p;
  for (let year = 1; year <= Math.ceil(n / 12); year++) {
    let yp = 0;
    let yi = 0;
    for (let mth = 0; mth < 12 && (year - 1) * 12 + mth < n; mth++) {
      const i = balance * r;
      const pr = emi - i;
      yi += i;
      yp += pr;
      balance -= pr;
    }
    schedule.push({ year, principal: yp, interest: yi, balance: Math.max(0, balance) });
  }

  return (
    <CalcLayout
      form={
        <FieldGroup title="Loan">
          <NumberField label="Loan amount (₹)" value={amount} onChange={setAmount} />
          <NumberField label="Interest rate (% a year)" value={rate} onChange={setRate} suffix="%" />
          <NumberField label="Tenure (years)" value={years} onChange={setYears} />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Monthly EMI" value={inrWhole(emi)} sub={`${n} payments`} />
          <ResultRows
            caption="Loan totals"
            rows={[
              { label: "Loan amount", value: inrWhole(p) },
              { label: "Total interest", value: inrWhole(interest) },
              { label: "Total you pay", value: inrWhole(total), strong: true }
            ]}
          />
          <div className="table-scroll" role="region" aria-label="Year by year schedule" tabIndex={0}>
            <table className="tool-schedule">
              <caption className="visually-hidden">Year by year repayment</caption>
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Principal</th>
                  <th scope="col">Interest</th>
                  <th scope="col">Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.slice(0, 30).map((row) => (
                  <tr key={row.year}>
                    <th scope="row">{row.year}</th>
                    <td>{inrWhole(row.principal)}</td>
                    <td>{inrWhole(row.interest)}</td>
                    <td>{inrWhole(row.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      }
    />
  );
}

export function AmcPriceCalculator() {
  const [units, setUnits] = useState("3");
  const [visits, setVisits] = useState("4");
  const [minutes, setMinutes] = useState("60");
  const [labourHour, setLabourHour] = useState("250");
  const [travel, setTravel] = useState("150");
  const [consumables, setConsumables] = useState("200");
  const [breakdowns, setBreakdowns] = useState("1");
  const [partsRisk, setPartsRisk] = useState("0");
  const [margin, setMargin] = useState("30");

  const u = num(units);
  const visitCount = num(visits);
  const labour = (u * visitCount * num(minutes) * num(labourHour)) / 60;
  const travelCost = (visitCount + num(breakdowns)) * num(travel);
  const consumableCost = u * visitCount * num(consumables);
  const breakdownLabour = num(breakdowns) * num(labourHour) * 1.5;
  const parts = u * num(partsRisk);
  const cost = labour + travelCost + consumableCost + breakdownLabour + parts;
  const m = Math.min(num(margin), 90);
  const price = cost / (1 - m / 100);
  const rounded = Math.ceil(price / 100) * 100;

  return (
    <CalcLayout
      form={
        <>
          <FieldGroup title="Contract">
            <div className="tool-row">
              <NumberField label="Units covered" value={units} onChange={setUnits} />
              <NumberField label="Visits a year" value={visits} onChange={setVisits} />
            </div>
            <NumberField label="Margin you want (%)" value={margin} onChange={setMargin} suffix="%" />
          </FieldGroup>
          <MoreOptions label="Time, travel, consumables, parts risk">
            <NumberField label="Minutes per unit per visit" value={minutes} onChange={setMinutes} />
            <NumberField label="Expected breakdown calls a year" value={breakdowns} onChange={setBreakdowns} />
            <NumberField
              label="Technician cost per hour (₹)"
              value={labourHour}
              onChange={setLabourHour}
              hint="Monthly salary ÷ working hours, plus a share of overheads."
            />
            <NumberField label="Travel per visit (₹)" value={travel} onChange={setTravel} />
            <NumberField label="Consumables per unit per visit (₹)" value={consumables} onChange={setConsumables} />
            <NumberField
              label="Parts risk per unit a year (₹)"
              value={partsRisk}
              onChange={setPartsRisk}
              hint="Only for comprehensive AMCs; 0 if parts are charged extra."
            />
          </MoreOptions>
        </>
      }
      result={
        <>
          <BigNumber label="Quote this AMC at" value={`${inrWhole(rounded)} a year`} sub={`${inrWhole(rounded / Math.max(1, u))} per unit, before GST`} />
          <ResultRows
            caption="AMC cost working"
            rows={[
              { label: "Labour for preventive visits", value: inrWhole(labour) },
              { label: "Travel", value: inrWhole(travelCost) },
              { label: "Consumables", value: inrWhole(consumableCost) },
              { label: "Breakdown calls (1.5 hours each)", value: inrWhole(breakdownLabour) },
              ...(parts ? [{ label: "Parts risk", value: inrWhole(parts) }] : []),
              { label: "Your cost", value: inrWhole(cost), strong: true },
              { label: `Price at ${m}% margin`, value: inrWhole(price) },
              { label: "Rounded quote", value: inrWhole(rounded), strong: true }
            ]}
          />
        </>
      }
    />
  );
}

export function ServiceChargeCalculator() {
  const [hours, setHours] = useState("2");
  const [people, setPeople] = useState("1");
  const [hourCost, setHourCost] = useState("200");
  const [parts, setParts] = useState("800");
  const [partsMarkup, setPartsMarkup] = useState("15");
  const [travel, setTravel] = useState("150");
  const [overhead, setOverhead] = useState("15");
  const [margin, setMargin] = useState("25");
  const [gst, setGst] = useState("18");

  const labour = num(hours) * num(people) * num(hourCost);
  const partsPrice = num(parts) * (1 + num(partsMarkup) / 100);
  const direct = labour + num(travel);
  const withOverhead = direct * (1 + num(overhead) / 100);
  const servicePrice = withOverhead / (1 - Math.min(num(margin), 90) / 100);
  const beforeTax = servicePrice + partsPrice;
  const tax = (beforeTax * num(gst)) / 100;
  const total = beforeTax + tax;
  const profit = servicePrice - withOverhead + (partsPrice - num(parts));

  return (
    <CalcLayout
      form={
        <>
          <FieldGroup title="The job">
            <div className="tool-row">
              <NumberField label="Hours on site" value={hours} onChange={setHours} />
              <NumberField label="Technicians" value={people} onChange={setPeople} />
            </div>
            <NumberField label="Parts at your cost (₹)" value={parts} onChange={setParts} />
          </FieldGroup>
          <MoreOptions label="Technician cost, travel, markup, margin, GST">
            <NumberField label="Cost of one technician per hour (₹)" value={hourCost} onChange={setHourCost} />
            <NumberField label="Travel cost (₹)" value={travel} onChange={setTravel} />
            <NumberField label="Markup on parts (%)" value={partsMarkup} onChange={setPartsMarkup} suffix="%" />
            <NumberField
              label="Overheads on labour (%)"
              value={overhead}
              onChange={setOverhead}
              suffix="%"
              hint="Office rent, phone, vehicle upkeep, software."
            />
            <NumberField label="Margin on service (%)" value={margin} onChange={setMargin} suffix="%" />
            <SelectField
              label="GST"
              value={gst}
              onChange={setGst}
              options={[
                { value: "18", label: "18%" },
                { value: "5", label: "5%" },
                { value: "0", label: "Not registered / no GST" }
              ]}
            />
          </MoreOptions>
        </>
      }
      result={
        <>
          <BigNumber label="Charge the customer" value={inrWhole(total)} sub={`${inrWhole(beforeTax)} + GST ${inrWhole(tax)}`} />
          <ResultRows
            caption="Job price working"
            rows={[
              { label: "Labour cost", value: inrWhole(labour) },
              { label: "Travel", value: inrWhole(num(travel)) },
              { label: "With overheads", value: inrWhole(withOverhead) },
              { label: "Service charge (with margin)", value: inrWhole(servicePrice), strong: true },
              { label: "Parts (with markup)", value: inrWhole(partsPrice) },
              { label: "GST", value: inrWhole(tax) },
              { label: "Total", value: inrWhole(total), strong: true },
              { label: "Your profit on this job", value: inr(profit) }
            ]}
          />
        </>
      }
    />
  );
}
