"use client";

import { useEffect, useState } from "react";
import { formatDate, inr, num, round2, rupeesInWords, todayIso } from "@/lib/tools/format";
import { gstRates, gstStates, legacyGstRates } from "@/lib/tools/gst";
import {
  BusinessFields,
  CheckField,
  DocHeader,
  FieldGroup,
  MoreOptions,
  PrintBar,
  SelectField,
  TextArea,
  TextField,
  ToolLayout,
  useBusiness,
  useLeadExtra,
  useStoredState
} from "../ui";

export type InvoiceVariant = {
  tool: string;
  /** Title printed on the document. */
  docTitle: string;
  numberLabel: string;
  numberPrefix: string;
  partyLabel: string;
  /** Second date on the document (due date, valid until, delivery date), or none. */
  secondDateLabel?: string;
  secondDateDays?: number;
  /** GST columns available; `gstDefault` decides whether they start switched on. */
  gst: boolean;
  gstDefault: boolean;
  /** Delivery challans can hide prices. */
  pricesOptional?: boolean;
  defaultNotes: string;
  defaultTerms: string;
  showBank: boolean;
  showSupplyFields?: boolean;
  signatureLabel: string;
  extraField?: { label: string; placeholder: string };
};

type Item = { description: string; hsn: string; qty: string; unit: string; rate: string; gst: string };

const blankItem: Item = { description: "", hsn: "", qty: "1", unit: "Nos", rate: "", gst: "18" };

const rateOptions = [
  ...gstRates.map((rate) => ({ value: String(rate), label: `${rate}%` })),
  ...legacyGstRates.map((rate) => ({ value: String(rate), label: `${rate}% (older slab)` }))
];

function addDays(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00`);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function InvoiceEngine({ variant }: { variant: InvoiceVariant }) {
  const [business, setBusiness] = useBusiness();
  const [bank, setBank] = useStoredState("ts_tools_bank_v1", { bankName: "", account: "", ifsc: "", upi: "" });
  const [sellerState, setSellerState] = useStoredState("ts_tools_state_v1", { code: "27" });
  const [counter, setCounter] = useStoredState(`ts_tools_counter_${variant.tool}`, { next: 1 });
  const [number, setNumber] = useState(`${variant.numberPrefix}-001`);
  const [date, setDate] = useState("");
  const [secondDate, setSecondDate] = useState("");
  const [party, setParty] = useState({ name: "", address: "", gstin: "", phone: "", state: "27" });
  const [extra, setExtra] = useState("");
  const [items, setItems] = useState<Item[]>([{ ...blankItem, description: "AC service and gas top-up", rate: "1500" }]);
  const [withGst, setWithGst] = useState(variant.gst && variant.gstDefault);
  const [showPrices, setShowPrices] = useState(true);
  const [discount, setDiscount] = useState("");
  const [roundOff, setRoundOff] = useState(true);
  const [detailedItems, setDetailedItems] = useState(false);
  const [notes, setNotes] = useState(variant.defaultNotes);
  const [terms, setTerms] = useState(variant.defaultTerms);

  // Dates and the running number are set after mount, so the server HTML has no stale "today".
  useEffect(() => {
    const today = todayIso();
    setDate(today);
    if (variant.secondDateLabel) setSecondDate(addDays(today, variant.secondDateDays ?? 15));
  }, [variant.secondDateLabel, variant.secondDateDays]);
  useEffect(() => {
    setNumber(`${variant.numberPrefix}-${String(counter.next).padStart(3, "0")}`);
  }, [counter.next, variant.numberPrefix]);

  const priced = !variant.pricesOptional || showPrices;
  const gstOn = variant.gst && withGst && priced;
  const interState = gstOn && party.state !== sellerState.code;

  const lines = items.map((item) => {
    const qty = num(item.qty);
    const rate = num(item.rate);
    const taxable = round2(qty * rate);
    const gstRate = gstOn ? num(item.gst) : 0;
    const tax = round2((taxable * gstRate) / 100);
    return { ...item, qtyN: qty, rateN: rate, taxable, gstRate, tax };
  });
  const subTotal = round2(lines.reduce((sum, line) => sum + line.taxable, 0));
  const discountN = Math.min(num(discount), subTotal);
  // Discount is spread over lines in proportion, so tax is charged on the discounted value.
  const factor = subTotal > 0 ? (subTotal - discountN) / subTotal : 1;
  const taxable = round2(subTotal - discountN);
  const taxTotal = round2(lines.reduce((sum, line) => sum + line.tax * factor, 0));
  const exact = round2(taxable + taxTotal);
  const grand = roundOff ? Math.round(exact) : exact;
  const roundDiff = round2(grand - exact);

  const rateGroups = new Map<number, { taxable: number; tax: number }>();
  lines.forEach((line) => {
    if (!gstOn) return;
    const group = rateGroups.get(line.gstRate) ?? { taxable: 0, tax: 0 };
    group.taxable += line.taxable * factor;
    group.tax += line.tax * factor;
    rateGroups.set(line.gstRate, group);
  });

  const setItem = (index: number, key: keyof Item, value: string) =>
    setItems((prev) => prev.map((item, i) => (i === index ? { ...item, [key]: value } : item)));

  const stateOptions = gstStates.map((state) => ({ value: state.code, label: `${state.code} ${state.name}` }));
  const stateLabel = (code: string) => gstStates.find((state) => state.code === code)?.name ?? code;
  // The seller's own state goes with the lead; the customer's never does.
  useLeadExtra({ state: gstOn ? stateLabel(sellerState.code) : "" });

  const itemFields = (item: Item, index: number) => (
    <div className="tool-item" key={index}>
      <TextField label={`Item ${index + 1}`} value={item.description} onChange={(v) => setItem(index, "description", v)} placeholder="Description" />
      <div className="tool-row tool-row-4">
        <TextField label="Qty" value={item.qty} onChange={(v) => setItem(index, "qty", v)} inputMode="decimal" />
        {priced ? <TextField label="Rate (₹)" value={item.rate} onChange={(v) => setItem(index, "rate", v)} inputMode="decimal" /> : null}
        {gstOn ? <SelectField label="GST" value={item.gst} onChange={(v) => setItem(index, "gst", v)} options={rateOptions} /> : null}
        {detailedItems && variant.gst ? <TextField label="HSN/SAC" value={item.hsn} onChange={(v) => setItem(index, "hsn", v)} inputMode="numeric" /> : null}
        {detailedItems ? <TextField label="Unit" value={item.unit} onChange={(v) => setItem(index, "unit", v)} /> : null}
      </div>
      {items.length > 1 ? (
        <button type="button" className="tool-link-button" onClick={() => setItems(items.filter((_, i) => i !== index))}>
          Remove item {index + 1}
        </button>
      ) : null}
    </div>
  );

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} showGstin={variant.gst} />
      <FieldGroup title={variant.partyLabel}>
        <TextField label={/supplier|vendor/i.test(variant.partyLabel) ? "Supplier name" : "Customer name"} value={party.name} onChange={(name) => setParty({ ...party, name })} />
        <MoreOptions label={variant.gst ? "Address, phone, GSTIN, state" : "Address, phone"}>
          <TextArea label="Address" value={party.address} onChange={(address) => setParty({ ...party, address })} rows={2} />
          <div className="tool-row">
            <TextField label="Phone" type="tel" value={party.phone} onChange={(phone) => setParty({ ...party, phone })} />
            {variant.gst ? (
              <TextField label="GSTIN (if any)" value={party.gstin} maxLength={15} onChange={(gstin) => setParty({ ...party, gstin: gstin.toUpperCase() })} />
            ) : null}
          </div>
          {gstOn || variant.showSupplyFields ? (
            <SelectField label="Place of supply (state)" value={party.state} onChange={(state) => setParty({ ...party, state })} options={stateOptions} />
          ) : null}
        </MoreOptions>
      </FieldGroup>
      <FieldGroup title="Items">
        {items.map(itemFields)}
        <button type="button" className="button secondary" onClick={() => setItems([...items, { ...blankItem }])}>
          Add item
        </button>
      </FieldGroup>
      <MoreOptions label={`${variant.numberLabel}, date${variant.gst ? ", GST" : ""}, discount, notes`}>
        <div className="tool-row">
          <TextField label={variant.numberLabel} value={number} onChange={setNumber} />
          <TextField label="Date" type="date" value={date} onChange={setDate} />
        </div>
        {variant.secondDateLabel ? (
          <TextField label={variant.secondDateLabel} type="date" value={secondDate} onChange={setSecondDate} />
        ) : null}
        {variant.extraField ? (
          <TextField label={variant.extraField.label} value={extra} onChange={setExtra} placeholder={variant.extraField.placeholder} />
        ) : null}
        {variant.pricesOptional ? <CheckField label="Show prices" checked={showPrices} onChange={setShowPrices} /> : null}
        {variant.gst ? (
          <>
            <CheckField label="Charge GST on this document" checked={withGst} onChange={setWithGst} />
            {withGst ? (
              <SelectField
                label="Your state"
                value={sellerState.code}
                onChange={(code) => setSellerState({ code })}
                options={stateOptions}
                hint="Same state as the customer: CGST + SGST. Different state: IGST."
              />
            ) : null}
          </>
        ) : null}
        <CheckField label={variant.gst ? "Add HSN/SAC and unit to items" : "Add a unit to items"} checked={detailedItems} onChange={setDetailedItems} />
        {priced ? (
          <div className="tool-row">
            <TextField label="Discount (₹)" value={discount} onChange={setDiscount} inputMode="decimal" />
            <CheckField label="Round off total" checked={roundOff} onChange={setRoundOff} />
          </div>
        ) : null}
        {variant.showBank && priced ? (
          <>
            <p className="tool-more-title">Payment details</p>
            <TextField label="Bank name" value={bank.bankName} onChange={(bankName) => setBank({ ...bank, bankName })} />
            <div className="tool-row">
              <TextField label="Account number" value={bank.account} onChange={(account) => setBank({ ...bank, account })} inputMode="numeric" />
              <TextField label="IFSC" value={bank.ifsc} onChange={(ifsc) => setBank({ ...bank, ifsc: ifsc.toUpperCase() })} />
            </div>
            <TextField label="UPI ID" value={bank.upi} onChange={(upi) => setBank({ ...bank, upi })} placeholder="yourshop@okaxis" />
          </>
        ) : null}
        <TextArea label="Notes" value={notes} onChange={setNotes} rows={2} />
        <TextArea label="Terms" value={terms} onChange={setTerms} rows={3} />
      </MoreOptions>
    </>
  );

  const colSpan = 3 + (variant.gst ? 1 : 0) + (priced ? 2 : 0) + (gstOn ? 1 : 0);

  const preview = (
    <>
      <DocHeader
        business={business}
        title={gstOn && variant.docTitle === "Invoice" ? "Tax Invoice" : variant.docTitle}
        meta={
          <dl className="doc-meta">
            <dt>{variant.numberLabel}</dt>
            <dd>{number}</dd>
            <dt>Date</dt>
            <dd>{formatDate(date)}</dd>
            {variant.secondDateLabel && secondDate ? (
              <>
                <dt>{variant.secondDateLabel}</dt>
                <dd>{formatDate(secondDate)}</dd>
              </>
            ) : null}
            {variant.extraField && extra ? (
              <>
                <dt>{variant.extraField.label}</dt>
                <dd>{extra}</dd>
              </>
            ) : null}
          </dl>
        }
      />
      <div className="doc-party">
        <p className="doc-label">{variant.partyLabel}</p>
        <p className="doc-strong">{party.name || "Name"}</p>
        {party.address ? <p className="doc-small doc-pre">{party.address}</p> : null}
        <p className="doc-small">
          {[party.phone, party.gstin ? `GSTIN ${party.gstin}` : ""].filter(Boolean).join(" · ")}
        </p>
        {gstOn || variant.showSupplyFields ? <p className="doc-small">Place of supply: {stateLabel(party.state)} ({party.state})</p> : null}
      </div>
      <table className="doc-table">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Description</th>
            {variant.gst ? <th scope="col">HSN/SAC</th> : null}
            <th scope="col" className="num">Qty</th>
            {priced ? <th scope="col" className="num">Rate</th> : null}
            {gstOn ? <th scope="col" className="num">GST</th> : null}
            {priced ? <th scope="col" className="num">Amount</th> : null}
          </tr>
        </thead>
        <tbody>
          {lines.map((line, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{line.description || "-"}</td>
              {variant.gst ? <td>{line.hsn}</td> : null}
              <td className="num">
                {line.qty} {line.unit}
              </td>
              {priced ? <td className="num">{inr(line.rateN)}</td> : null}
              {gstOn ? <td className="num">{line.gstRate}%</td> : null}
              {priced ? <td className="num">{inr(line.taxable)}</td> : null}
            </tr>
          ))}
        </tbody>
        {priced ? (
          <tfoot>
            <tr>
              <td colSpan={colSpan - 1}>Sub total</td>
              <td className="num">{inr(subTotal)}</td>
            </tr>
            {discountN > 0 ? (
              <tr>
                <td colSpan={colSpan - 1}>Discount</td>
                <td className="num">-{inr(discountN)}</td>
              </tr>
            ) : null}
            {gstOn
              ? [...rateGroups.entries()]
                  .filter(([rate]) => rate > 0)
                  .flatMap(([rate, group]) =>
                    interState
                      ? [
                          <tr key={`i${rate}`}>
                            <td colSpan={colSpan - 1}>IGST {rate}% on {inr(group.taxable)}</td>
                            <td className="num">{inr(group.tax)}</td>
                          </tr>
                        ]
                      : [
                          <tr key={`c${rate}`}>
                            <td colSpan={colSpan - 1}>CGST {rate / 2}% on {inr(group.taxable)}</td>
                            <td className="num">{inr(group.tax / 2)}</td>
                          </tr>,
                          <tr key={`s${rate}`}>
                            <td colSpan={colSpan - 1}>SGST {rate / 2}% on {inr(group.taxable)}</td>
                            <td className="num">{inr(group.tax / 2)}</td>
                          </tr>
                        ]
                  )
              : null}
            {roundOff && roundDiff !== 0 ? (
              <tr>
                <td colSpan={colSpan - 1}>Round off</td>
                <td className="num">{roundDiff > 0 ? "+" : "-"}{inr(Math.abs(roundDiff))}</td>
              </tr>
            ) : null}
            <tr className="doc-total">
              <td colSpan={colSpan - 1}>Total</td>
              <td className="num">{inr(grand)}</td>
            </tr>
          </tfoot>
        ) : null}
      </table>
      {priced ? <p className="doc-small doc-words">{rupeesInWords(grand)}</p> : null}
      {variant.showBank && priced && (bank.account || bank.upi) ? (
        <div className="doc-block">
          <p className="doc-label">Payment details</p>
          <p className="doc-small">
            {[bank.bankName, bank.account ? `A/c ${bank.account}` : "", bank.ifsc ? `IFSC ${bank.ifsc}` : "", bank.upi ? `UPI ${bank.upi}` : ""]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      ) : null}
      {notes ? (
        <div className="doc-block">
          <p className="doc-label">Notes</p>
          <p className="doc-small doc-pre">{notes}</p>
        </div>
      ) : null}
      {terms ? (
        <div className="doc-block">
          <p className="doc-label">Terms</p>
          <p className="doc-small doc-pre">{terms}</p>
        </div>
      ) : null}
      <div className="doc-signatures">
        <div>
          <span>Receiver&apos;s signature</span>
        </div>
        <div>
          <span>
            {variant.signatureLabel}
            {business.name ? ` for ${business.name}` : ""}
          </span>
        </div>
      </div>
    </>
  );

  return (
    <ToolLayout
      form={form}
      preview={preview}
      actions={
        <PrintBar tool={variant.tool} fileName={`${variant.docTitle} ${number} ${party.name}`.trim()}>
          <button
            type="button"
            className="button ghost"
            onClick={() => {
              setCounter({ next: counter.next + 1 });
              setParty({ name: "", address: "", gstin: "", phone: "", state: sellerState.code });
              setItems([{ ...blankItem }]);
              setDiscount("");
            }}
          >
            Start next {variant.docTitle.toLowerCase()}
          </button>
        </PrintBar>
      }
    />
  );
}
