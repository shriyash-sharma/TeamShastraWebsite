"use client";

import { useState } from "react";
import { inr, num, rupeesInWords, wordsIndian, wordsInternational } from "@/lib/tools/format";
import { checkGstin, gstRates, gstSplit, legacyGstRates } from "@/lib/tools/gst";
import { BigNumber, CalcLayout, CopyButton, FieldGroup, NumberField, ResultRows, SelectField, TextField } from "../ui";

export function GstCalculator() {
  const [amount, setAmount] = useState("10000");
  const [rate, setRate] = useState("18");
  const [mode, setMode] = useState("add");
  const [supply, setSupply] = useState("intra");

  const split = gstSplit(num(amount), num(rate), mode === "remove");
  const rates = [...gstRates, ...legacyGstRates].sort((a, b) => a - b);

  return (
    <CalcLayout
      form={
        <FieldGroup title="Amount and rate">
          <NumberField label="Amount (₹)" value={amount} onChange={setAmount} />
          <div className="tool-segment" role="radiogroup" aria-label="Add or remove GST">
            {[
              { value: "add", label: "Add GST" },
              { value: "remove", label: "Remove GST" }
            ].map((option) => (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={mode === option.value}
                className={mode === option.value ? "is-active" : undefined}
                onClick={() => setMode(option.value)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <SelectField
            label="GST rate"
            value={rate}
            onChange={setRate}
            options={rates.map((r) => ({ value: String(r), label: `${r}%${(legacyGstRates as readonly number[]).includes(r) ? " (older slab)" : ""}` }))}
          />
          <SelectField
            label="Supply"
            value={supply}
            onChange={setSupply}
            options={[
              { value: "intra", label: "Within my state (CGST + SGST)" },
              { value: "inter", label: "To another state (IGST)" }
            ]}
          />
        </FieldGroup>
      }
      result={
        <>
          <BigNumber
            label={mode === "add" ? "Price with GST" : "Price before GST"}
            value={inr(mode === "add" ? split.total : split.base)}
            sub={`GST at ${num(rate)}% is ${inr(split.tax)}`}
          />
          <ResultRows
            caption="GST break-up"
            rows={[
              { label: "Taxable value", value: inr(split.base) },
              ...(supply === "intra"
                ? [
                    { label: `CGST ${num(rate) / 2}%`, value: inr(split.half) },
                    { label: `SGST ${num(rate) / 2}%`, value: inr(split.half) }
                  ]
                : [{ label: `IGST ${num(rate)}%`, value: inr(split.tax) }]),
              { label: "Total", value: inr(split.total), strong: true }
            ]}
          />
          <p className="tool-small">{rupeesInWords(split.total)}</p>
        </>
      }
    />
  );
}

export function AmountInWords() {
  const [amount, setAmount] = useState("125450.50");
  const value = num(amount);
  const indian = rupeesInWords(value);
  const lower = indian.charAt(0) + indian.slice(1).toLowerCase();
  const international = `${wordsInternational(Math.floor(value))}${Math.round((value % 1) * 100) ? ` and ${Math.round((value % 1) * 100)}/100` : ""}`;

  return (
    <CalcLayout
      form={
        <FieldGroup title="Amount">
          <NumberField label="Amount in ₹" value={amount} onChange={setAmount} hint="Paise after the decimal point are written too." />
          <p className="tool-small">{inr(value)}</p>
        </FieldGroup>
      }
      result={
        <>
          <div className="tool-words">
            <p className="tool-result-title">For cheques and bills</p>
            <p className="tool-words-text">{indian}</p>
            <CopyButton text={indian} tool="amount-in-words-converter" />
          </div>
          <div className="tool-words">
            <p className="tool-result-title">Sentence case</p>
            <p className="tool-words-text">{lower}</p>
            <CopyButton text={lower} tool="amount-in-words-converter" />
          </div>
          <div className="tool-words">
            <p className="tool-result-title">Number only, Indian system</p>
            <p className="tool-words-text">{wordsIndian(Math.floor(value))}</p>
          </div>
          <div className="tool-words">
            <p className="tool-result-title">International system (million)</p>
            <p className="tool-words-text">{international}</p>
          </div>
        </>
      }
    />
  );
}

export function GstinValidator() {
  const [input, setInput] = useState("27AAPFU0939F1ZV");
  const result = input.trim() ? checkGstin(input) : null;

  return (
    <CalcLayout
      form={
        <FieldGroup title="GSTIN">
          <TextField label="Enter a GSTIN" value={input} onChange={(v) => setInput(v.toUpperCase())} maxLength={20} placeholder="27AAPFU0939F1ZV" />
          <p className="tool-small">Checked in your browser. Nothing is sent anywhere.</p>
        </FieldGroup>
      }
      result={
        result ? (
          <>
            <BigNumber
              label="Format and check digit"
              value={result.valid ? "Looks correct" : "Has a problem"}
              sub={result.valid ? "Confirm it is active on the GST portal before you rely on it." : result.problems[0]}
            />
            {result.problems.length > 1 ? (
              <ul className="tool-problems">
                {result.problems.slice(1).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            ) : null}
            {result.gstin.length === 15 ? (
              <ResultRows
                caption="What the GSTIN tells you"
                rows={[
                  { label: "State", value: result.state ? `${result.gstin.slice(0, 2)} ${result.state}` : "Unknown code" },
                  { label: "PAN", value: result.pan ?? "" },
                  { label: "Type of business (from PAN)", value: result.entityType ?? "Unknown" },
                  { label: "Registration number under this PAN in the state", value: result.registrationNumber ?? "" },
                  { label: "Check digit", value: result.gstin[14] }
                ]}
              />
            ) : null}
            <a className="button secondary" href="https://services.gst.gov.in/services/searchtp" target="_blank" rel="noopener noreferrer">
              Check status on the GST portal
            </a>
          </>
        ) : (
          <p className="tool-small">Type a GSTIN to check it.</p>
        )
      }
    />
  );
}
