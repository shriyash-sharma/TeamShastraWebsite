"use client";

import { useState } from "react";
import { inr, num } from "@/lib/tools/format";
import { codeWages, esiContribution, pfContribution } from "@/lib/tools/payroll";
import { BigNumber, CalcLayout, CheckField, FieldGroup, NumberField, ResultRows } from "../ui";

export function PfEsiCalculator() {
  const [basic, setBasic] = useState("15000");
  const [gross, setGross] = useState("20000");
  const [staff, setStaff] = useState("1");
  const [cap, setCap] = useState(true);
  const [codeRule, setCodeRule] = useState(true);
  const [disabled, setDisabled] = useState(false);

  const g = num(gross);
  const wages = codeRule ? codeWages(num(basic), g) : num(basic);
  const pf = pfContribution(wages, cap);
  const esi = esiContribution(g, disabled);
  const people = Math.max(1, Math.round(num(staff)));
  const employeeTotal = pf.employee + esi.employee;
  const employerTotal = pf.employerTotal + esi.employer;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Monthly pay of one employee">
          <NumberField label="Basic + DA (₹)" value={basic} onChange={setBasic} />
          <NumberField label="Gross monthly wages (₹)" value={gross} onChange={setGross} hint="All earnings for the month, used for ESI." />
          <NumberField label="Number of staff on this pay" value={staff} onChange={setStaff} />
          <CheckField label="Count allowances above 50% of pay as wages (Labour Codes)" checked={codeRule} onChange={setCodeRule} />
          <CheckField label="Limit PF to wages of ₹25,000" checked={cap} onChange={setCap} />
          <CheckField label="Employee has a disability (ESI limit ₹25,000)" checked={disabled} onChange={setDisabled} />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber label="Your cost on top of salary" value={inr(employerTotal)} sub={`${inr(employeeTotal)} is cut from the employee's pay`} />
          <ResultRows
            caption="PF contribution"
            rows={[
              { label: "PF wages", value: inr(pf.pfWages) },
              { label: "Employee PF (12%)", value: inr(pf.employee) },
              { label: "Employer EPF (3.67% when capped)", value: inr(pf.employerEpf) },
              { label: "Employer pension EPS (8.33%)", value: inr(pf.employerEps) },
              { label: "EDLI (0.50%)", value: inr(pf.edli) },
              { label: "PF admin charges (0.50%)", value: inr(pf.admin) }
            ]}
          />
          <p className="tool-result-title">ESI</p>
          <ResultRows
            caption="ESI contribution"
            rows={
              esi.covered
                ? [
                    { label: "Employee ESI (0.75%)", value: inr(esi.employee) },
                    { label: "Employer ESI (3.25%)", value: inr(esi.employer) }
                  ]
                : [{ label: "ESI", value: `Not covered: gross is above ${inr(esi.limit)}` }]
            }
          />
          {people > 1 ? (
            <ResultRows
              caption="Totals for all staff"
              rows={[
                { label: `Cut from pay, ${people} staff`, value: inr(employeeTotal * people) },
                { label: `Your cost, ${people} staff`, value: inr(employerTotal * people), strong: true },
                { label: "Deposit every month", value: inr((employeeTotal + employerTotal) * people), strong: true }
              ]}
            />
          ) : null}
        </>
      }
    />
  );
}
