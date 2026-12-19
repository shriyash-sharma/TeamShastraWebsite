/**
 * Salary maths for the free tools. Rates match the guides under /blog (PF and ESI from
 * /blog/pf-esi-rules-for-small-business, overtime from /blog/overtime-calculation-for-staff).
 */

import { round2 } from "./format";

/** EPFO statutory wage ceiling from 17 September 2026. */
export const PF_WAGE_CEILING = 25000;
export const PF_EMPLOYEE_RATE = 0.12;
export const EPS_RATE = 0.0833;
export const EDLI_RATE = 0.005;
export const PF_ADMIN_RATE = 0.005;
/** ESIC coverage limit (₹25,000 for persons with disability). */
export const ESI_WAGE_LIMIT = 21000;
export const ESI_WAGE_LIMIT_DISABLED = 25000;
export const ESI_EMPLOYEE_RATE = 0.0075;
export const ESI_EMPLOYER_RATE = 0.0325;

export type PfResult = {
  pfWages: number;
  employee: number;
  employerEpf: number;
  employerEps: number;
  edli: number;
  admin: number;
  employerTotal: number;
};

/** PF on Basic + DA. With `capAtCeiling`, contributions use wages up to the ceiling (the usual choice). */
export function pfContribution(basicDa: number, capAtCeiling = true): PfResult {
  const pfWages = capAtCeiling ? Math.min(basicDa, PF_WAGE_CEILING) : basicDa;
  const employee = Math.round(pfWages * PF_EMPLOYEE_RATE);
  // Pension is always on wages up to the ceiling; the rest of the employer's 12% goes to EPF.
  const employerEps = Math.round(Math.min(pfWages, PF_WAGE_CEILING) * EPS_RATE);
  const employerEpf = employee - employerEps;
  const edli = Math.round(Math.min(pfWages, PF_WAGE_CEILING) * EDLI_RATE);
  const admin = Math.round(pfWages * PF_ADMIN_RATE);
  return { pfWages, employee, employerEpf, employerEps, edli, admin, employerTotal: employerEpf + employerEps + edli + admin };
}

export type EsiResult = { covered: boolean; limit: number; employee: number; employer: number };

/** ESI on gross monthly wages. ESIC rounds contributions up to the next rupee. */
export function esiContribution(grossWages: number, disabled = false): EsiResult {
  const limit = disabled ? ESI_WAGE_LIMIT_DISABLED : ESI_WAGE_LIMIT;
  const covered = grossWages > 0 && grossWages <= limit;
  if (!covered) return { covered, limit, employee: 0, employer: 0 };
  return {
    covered,
    limit,
    employee: Math.ceil(round2(grossWages * ESI_EMPLOYEE_RATE)),
    employer: Math.ceil(round2(grossWages * ESI_EMPLOYER_RATE))
  };
}

/**
 * The Labour Codes count allowances above half of total pay as wages. Returns the amount treated as wages.
 * `basicDa` is Basic + DA (+ retaining allowance); `total` is the full monthly pay.
 */
export function codeWages(basicDa: number, total: number): number {
  if (total <= 0) return basicDa;
  const excluded = total - basicDa;
  const half = total / 2;
  return excluded > half ? basicDa + (excluded - half) : basicDa;
}

export type DivisorMethod = "26" | "30" | "calendar";

export function perDayRate(monthly: number, method: DivisorMethod, calendarDays: number): number {
  const divisor = method === "26" ? 26 : method === "30" ? 30 : calendarDays;
  return divisor > 0 ? monthly / divisor : 0;
}

/** Income tax under the new regime, using the slabs and rebate shown on the CTC calculator page. */
export const newRegimeSlabs: Array<{ upTo: number; rate: number }> = [
  { upTo: 400000, rate: 0 },
  { upTo: 800000, rate: 0.05 },
  { upTo: 1200000, rate: 0.1 },
  { upTo: 1600000, rate: 0.15 },
  { upTo: 2000000, rate: 0.2 },
  { upTo: 2400000, rate: 0.25 },
  { upTo: Infinity, rate: 0.3 }
];
export const NEW_REGIME_STANDARD_DEDUCTION = 75000;
export const NEW_REGIME_REBATE_LIMIT = 1200000;
export const HEALTH_EDUCATION_CESS = 0.04;

function slabTax(taxable: number): number {
  let tax = 0;
  let lower = 0;
  for (const slab of newRegimeSlabs) {
    if (taxable <= lower) break;
    tax += (Math.min(taxable, slab.upTo) - lower) * slab.rate;
    lower = slab.upTo;
  }
  return tax;
}

/** Yearly tax with rebate and marginal relief near the rebate limit, plus 4% cess. Surcharge (income above ₹50 lakh) is not included. */
export function newRegimeTax(annualSalary: number): { taxable: number; tax: number } {
  const taxable = Math.max(0, annualSalary - NEW_REGIME_STANDARD_DEDUCTION);
  let tax = slabTax(taxable);
  if (taxable <= NEW_REGIME_REBATE_LIMIT) tax = 0;
  else tax = Math.min(tax, taxable - NEW_REGIME_REBATE_LIMIT);
  return { taxable, tax: Math.round(tax * (1 + HEALTH_EDUCATION_CESS)) };
}

/** Gratuity: 15 days' wages per year of service, a month taken as 26 days. Part years over six months round up. */
export function gratuity(lastMonthlyWages: number, years: number, months: number): { serviceYears: number; amount: number } {
  const serviceYears = years + (months > 6 ? 1 : 0);
  return { serviceYears, amount: Math.round((lastMonthlyWages * 15 * serviceYears) / 26) };
}

export const GRATUITY_TAX_FREE_LIMIT = 2000000;
export const BONUS_ELIGIBLE_WAGE = 21000;
export const BONUS_CALCULATION_CEILING = 7000;
