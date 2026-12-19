/** Number helpers shared by the free tools. Pure functions, safe on the server and in the browser. */

const inrFormatter = new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inrWholeFormatter = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** ₹1,23,456.78 */
export function inr(value: number): string {
  return `₹${inrFormatter.format(Number.isFinite(value) ? value : 0)}`;
}

/** ₹1,23,457 */
export function inrWhole(value: number): string {
  return `₹${inrWholeFormatter.format(Number.isFinite(value) ? Math.round(value) : 0)}`;
}

/** Rounds to paise. */
export function round2(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/** Reads a number from a form field; blank or invalid input counts as 0. */
export function num(value: string | number | undefined): number {
  if (typeof value === "number") return Number.isFinite(value) ? value : 0;
  if (!value) return 0;
  const parsed = Number(String(value).replace(/,/g, "").trim());
  return Number.isFinite(parsed) ? parsed : 0;
}

const ones = [
  "", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen",
  "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"
];
const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function belowHundred(n: number): string {
  if (n < 20) return ones[n];
  return `${tens[Math.floor(n / 10)]}${n % 10 ? ` ${ones[n % 10]}` : ""}`;
}

function belowThousand(n: number): string {
  const hundred = Math.floor(n / 100);
  const rest = n % 100;
  return [hundred ? `${ones[hundred]} Hundred` : "", rest ? belowHundred(rest) : ""].filter(Boolean).join(" ");
}

/** Whole number in the Indian system: crore, lakh, thousand. Works up to 99,99,99,99,99,999. */
export function wordsIndian(value: number): string {
  let n = Math.floor(Math.abs(value));
  if (n === 0) return "Zero";
  const parts: string[] = [];
  const crore = Math.floor(n / 1_00_00_000);
  n %= 1_00_00_000;
  const lakh = Math.floor(n / 1_00_000);
  n %= 1_00_000;
  const thousand = Math.floor(n / 1000);
  n %= 1000;
  if (crore) parts.push(`${crore >= 1000 ? wordsIndian(crore) : belowThousand(crore)} Crore`);
  if (lakh) parts.push(`${belowHundred(lakh)} Lakh`);
  if (thousand) parts.push(`${belowHundred(thousand)} Thousand`);
  if (n) parts.push(belowThousand(n));
  return parts.join(" ");
}

/** "Rupees One Thousand Two Hundred and Paise Fifty Only" style, as printed on Indian bills. */
export function rupeesInWords(value: number): string {
  const safe = Math.abs(round2(num(value)));
  const rupees = Math.floor(safe);
  const paise = Math.round((safe - rupees) * 100);
  const rupeeText = `Rupees ${wordsIndian(rupees)}`;
  return paise ? `${rupeeText} and ${belowHundred(paise)} Paise Only` : `${rupeeText} Only`;
}

/** Whole number in the international system (million, billion), for the converter's second line. */
export function wordsInternational(value: number): string {
  let n = Math.floor(Math.abs(value));
  if (n === 0) return "Zero";
  const scales = ["", "Thousand", "Million", "Billion", "Trillion"];
  const parts: string[] = [];
  let scale = 0;
  while (n > 0 && scale < scales.length) {
    const chunk = n % 1000;
    if (chunk) parts.unshift([belowThousand(chunk), scales[scale]].filter(Boolean).join(" "));
    n = Math.floor(n / 1000);
    scale += 1;
  }
  return parts.join(" ");
}

/** dd Mmm yyyy from an ISO date (yyyy-mm-dd); empty input gives an empty string. */
export function formatDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${String(d).padStart(2, "0")} ${months[m - 1]} ${y}`;
}

export const monthNames = [
  "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"
];

/** "2026-11" → "November 2026" */
export function formatMonth(value: string): string {
  const [y, m] = value.split("-").map(Number);
  if (!y || !m) return value;
  return `${monthNames[m - 1]} ${y}`;
}

export function daysInMonth(year: number, month1to12: number): number {
  return new Date(year, month1to12, 0).getDate();
}

/** Today in yyyy-mm-dd, local time. */
export function todayIso(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

export function thisMonthIso(): string {
  return todayIso().slice(0, 7);
}
