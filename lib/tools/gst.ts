/** GST helpers for the free tools: state codes, GSTIN checks and tax splits. */

export const gstStates: Array<{ code: string; name: string }> = [
  { code: "01", name: "Jammu and Kashmir" },
  { code: "02", name: "Himachal Pradesh" },
  { code: "03", name: "Punjab" },
  { code: "04", name: "Chandigarh" },
  { code: "05", name: "Uttarakhand" },
  { code: "06", name: "Haryana" },
  { code: "07", name: "Delhi" },
  { code: "08", name: "Rajasthan" },
  { code: "09", name: "Uttar Pradesh" },
  { code: "10", name: "Bihar" },
  { code: "11", name: "Sikkim" },
  { code: "12", name: "Arunachal Pradesh" },
  { code: "13", name: "Nagaland" },
  { code: "14", name: "Manipur" },
  { code: "15", name: "Mizoram" },
  { code: "16", name: "Tripura" },
  { code: "17", name: "Meghalaya" },
  { code: "18", name: "Assam" },
  { code: "19", name: "West Bengal" },
  { code: "20", name: "Jharkhand" },
  { code: "21", name: "Odisha" },
  { code: "22", name: "Chhattisgarh" },
  { code: "23", name: "Madhya Pradesh" },
  { code: "24", name: "Gujarat" },
  { code: "26", name: "Dadra and Nagar Haveli and Daman and Diu" },
  { code: "27", name: "Maharashtra" },
  { code: "29", name: "Karnataka" },
  { code: "30", name: "Goa" },
  { code: "31", name: "Lakshadweep" },
  { code: "32", name: "Kerala" },
  { code: "33", name: "Tamil Nadu" },
  { code: "34", name: "Puducherry" },
  { code: "35", name: "Andaman and Nicobar Islands" },
  { code: "36", name: "Telangana" },
  { code: "37", name: "Andhra Pradesh" },
  { code: "38", name: "Ladakh" },
  { code: "97", name: "Other Territory" }
];

/** Codes a GSTIN can start with but that are not in the place-of-supply list above. */
const legacyStateCodes: Record<string, string> = {
  "25": "Daman and Diu (old code)",
  "28": "Andhra Pradesh (old code)",
  "99": "Centre Jurisdiction"
};

export function stateName(code: string): string | undefined {
  return gstStates.find((state) => state.code === code)?.name ?? legacyStateCodes[code];
}

const panEntityTypes: Record<string, string> = {
  P: "Individual (proprietor)",
  C: "Company",
  H: "Hindu Undivided Family",
  F: "Firm or LLP",
  A: "Association of Persons",
  T: "Trust",
  B: "Body of Individuals",
  L: "Local authority",
  J: "Artificial juridical person",
  G: "Government"
};

const GSTIN_CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/** The 15th character of a GSTIN, from the first 14 (the published mod-36 checksum). */
export function gstinCheckChar(first14: string): string {
  let sum = 0;
  for (let i = 0; i < 14; i++) {
    const value = GSTIN_CHARS.indexOf(first14[i]);
    const product = value * (i % 2 === 0 ? 1 : 2);
    sum += Math.floor(product / 36) + (product % 36);
  }
  return GSTIN_CHARS[(36 - (sum % 36)) % 36];
}

export type GstinCheck = {
  gstin: string;
  valid: boolean;
  problems: string[];
  state?: string;
  pan?: string;
  entityType?: string;
  registrationNumber?: string;
};

/** Checks format and checksum offline. It cannot tell whether the GSTIN is active: only the GST portal can. */
export function checkGstin(input: string): GstinCheck {
  const gstin = input.replace(/\s+/g, "").toUpperCase();
  const problems: string[] = [];
  if (gstin.length !== 15) {
    problems.push(`A GSTIN has 15 characters. This one has ${gstin.length}.`);
    return { gstin, valid: false, problems };
  }
  if (/[^0-9A-Z]/.test(gstin)) problems.push("Only capital letters and digits are allowed.");
  const code = gstin.slice(0, 2);
  const state = stateName(code);
  if (!/^\d{2}$/.test(code) || !state) problems.push(`The first two digits (${code}) are not a GST state code.`);
  const pan = gstin.slice(2, 12);
  if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan)) problems.push(`Characters 3 to 12 (${pan}) should be a PAN: five letters, four digits, one letter.`);
  if (!/^[1-9A-Z]$/.test(gstin[12])) problems.push("The 13th character should be 1 to 9 or a letter.");
  if (gstin[13] !== "Z") problems.push("The 14th character is normally Z.");
  if (problems.length === 0 || problems.every((p) => p.startsWith("The 14th"))) {
    const expected = gstinCheckChar(gstin.slice(0, 14));
    if (expected !== gstin[14]) problems.push(`The last character (check digit) should be ${expected}, not ${gstin[14]}. There may be a typing mistake.`);
  }
  return {
    gstin,
    valid: problems.length === 0,
    problems,
    state,
    pan,
    entityType: panEntityTypes[pan[3]],
    registrationNumber: gstin[12]
  };
}

/** Current GST rates (0.25% and 3% are for a few goods such as rough diamonds and gold). */
export const gstRates = [0, 0.25, 3, 5, 18, 40] as const;
/** Slabs removed in the September 2025 rate change; kept selectable for older bills and credit notes. */
export const legacyGstRates = [12, 28] as const;

/** Adds GST to a price, or takes it out of a GST-inclusive price. */
export function gstSplit(amount: number, rate: number, inclusive: boolean) {
  const base = inclusive ? amount / (1 + rate / 100) : amount;
  const tax = (base * rate) / 100;
  return { base, tax, total: base + tax, half: tax / 2 };
}
