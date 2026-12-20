"use client";

import { useEffect, useState } from "react";
import { formatDate, inr, num, rupeesInWords, todayIso } from "@/lib/tools/format";
import {
  BusinessFields,
  CheckField,
  DocHeader,
  FieldGroup,
  MoreOptions,
  NumberField,
  PrintBar,
  SelectField,
  TextArea,
  TextField,
  ToolLayout,
  useBusiness,
  useStoredState
} from "../ui";

export type FormField = {
  key: string;
  label: string;
  type?: "text" | "textarea" | "date" | "time" | "number" | "select" | "checklist" | "tel";
  value?: string;
  options?: string[];
  placeholder?: string;
  hint?: string;
  /** Pre-fill with today's date after mount. */
  today?: boolean;
  /** Fields that share a row in the form. */
  half?: boolean;
};

export type FormBlock =
  | { kind: "grid"; title?: string; keys: string[] }
  | { kind: "text"; key: string; label: string }
  | { kind: "checklist"; key: string; label: string }
  | { kind: "amount"; key: string; label: string }
  | { kind: "note"; text: string }
  | { kind: "signatures"; labels: string[] };

export type FormDocConfig = {
  tool: string;
  docTitle: string;
  numberPrefix?: string;
  groups: Array<{ title: string; fields: FormField[] }>;
  blocks: FormBlock[];
  fileName: (values: Record<string, string>) => string;
  showGstin?: boolean;
  /** The few boxes shown up front, in this order; every other field folds under "More options". */
  quick: string[];
  quickTitle: string;
};

/** Checklist values are stored as "label|1" lines (1 = ticked). */
function parseChecklist(value: string): Array<{ label: string; done: boolean }> {
  return value
    .split("\n")
    .filter(Boolean)
    .map((line) => {
      const [label, flag] = line.split("|");
      return { label, done: flag === "1" };
    });
}

function serializeChecklist(items: Array<{ label: string; done: boolean }>): string {
  return items.map((item) => `${item.label}|${item.done ? "1" : "0"}`).join("\n");
}

export function FormDocEngine({ config }: { config: FormDocConfig }) {
  const [business, setBusiness] = useBusiness();
  const allFields = config.groups.flatMap((group) => group.fields);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(allFields.map((field) => [field.key, field.value ?? (field.type === "select" ? field.options?.[0] ?? "" : "")]))
  );
  const [counter, setCounter] = useStoredState(`ts_tools_counter_${config.tool}`, { next: 1 });

  useEffect(() => {
    const today = todayIso();
    setValues((prev) => {
      const next = { ...prev };
      allFields.forEach((field) => {
        if (field.today && !next[field.key]) next[field.key] = today;
      });
      return next;
    });
    // run once after mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!config.numberPrefix) return;
    setValues((prev) => ({ ...prev, number: `${config.numberPrefix}-${String(counter.next).padStart(3, "0")}` }));
  }, [counter.next, config.numberPrefix]);

  const set = (key: string) => (value: string) => setValues((prev) => ({ ...prev, [key]: value }));
  const fieldByKey = new Map(allFields.map((field) => [field.key, field]));

  const renderField = (field: FormField) => {
    const value = values[field.key] ?? "";
    switch (field.type) {
      case "textarea":
        return <TextArea key={field.key} label={field.label} value={value} onChange={set(field.key)} placeholder={field.placeholder} hint={field.hint} />;
      case "number":
        return <NumberField key={field.key} label={field.label} value={value} onChange={set(field.key)} hint={field.hint} />;
      case "select":
        return (
          <SelectField
            key={field.key}
            label={field.label}
            value={value}
            onChange={set(field.key)}
            options={(field.options ?? []).map((option) => ({ value: option, label: option }))}
            hint={field.hint}
          />
        );
      case "checklist": {
        const items = parseChecklist(value);
        return (
          <fieldset className="tool-checklist" key={field.key}>
            <legend>{field.label}</legend>
            {items.map((item, index) => (
              <CheckField
                key={`${item.label}-${index}`}
                label={item.label}
                checked={item.done}
                onChange={(done) => set(field.key)(serializeChecklist(items.map((it, i) => (i === index ? { ...it, done } : it))))}
              />
            ))}
          </fieldset>
        );
      }
      default:
        return (
          <TextField
            key={field.key}
            label={field.label}
            type={field.type === "date" || field.type === "time" || field.type === "tel" ? field.type : "text"}
            value={value}
            onChange={set(field.key)}
            placeholder={field.placeholder}
            hint={field.hint}
          />
        );
    }
  };

  const toRows = (fields: FormField[]) => {
    const rows: FormField[][] = [];
    fields.forEach((field) => {
      const last = rows[rows.length - 1];
      if (field.half && last && last.length === 1 && last[0].half) last.push(field);
      else rows.push([field]);
    });
    return rows.map((row, index) =>
      row.length > 1 ? (
        <div className="tool-row" key={index}>
          {row.map(renderField)}
        </div>
      ) : (
        renderField(row[0])
      )
    );
  };
  const quickFields = config.quick.map((key) => fieldByKey.get(key)).filter((field): field is FormField => Boolean(field));
  const quickSet = new Set(config.quick);

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} showGstin={config.showGstin ?? false} />
      <FieldGroup title={config.quickTitle}>
        {toRows(quickFields)}
        {config.groups.map((group) => {
          const rest = group.fields.filter((field) => !quickSet.has(field.key));
          if (rest.length === 0) return null;
          return (
            <MoreOptions key={group.title} label={group.title}>
              {toRows(rest)}
            </MoreOptions>
          );
        })}
      </FieldGroup>
    </>
  );

  const display = (key: string) => {
    const field = fieldByKey.get(key);
    const value = values[key] ?? "";
    if (!value) return "";
    if (field?.type === "date") return formatDate(value);
    if (field?.type === "number" && /amount|₹/i.test(field.label)) return inr(num(value));
    return value;
  };

  const preview = (
    <>
      <DocHeader
        business={business}
        title={config.docTitle}
        meta={
          values.number ? (
            <p className="doc-small">
              No. {values.number}
              {values.date ? ` · ${formatDate(values.date)}` : ""}
            </p>
          ) : null
        }
      />
      {config.blocks.map((block, index) => {
        switch (block.kind) {
          case "grid": {
            const rows = block.keys.filter((key) => display(key));
            if (rows.length === 0) return null;
            return (
              <div className="doc-block" key={index}>
                {block.title ? <p className="doc-label">{block.title}</p> : null}
                <dl className="doc-grid">
                  {rows.map((key) => (
                    <div key={key}>
                      <dt>{fieldByKey.get(key)?.label}</dt>
                      <dd className="doc-pre">{display(key)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          }
          case "text":
            return values[block.key] ? (
              <div className="doc-block" key={index}>
                <p className="doc-label">{block.label}</p>
                <p className="doc-pre">{values[block.key]}</p>
              </div>
            ) : null;
          case "checklist": {
            const items = parseChecklist(values[block.key] ?? "");
            return (
              <div className="doc-block" key={index}>
                <p className="doc-label">{block.label}</p>
                <ul className="doc-checklist">
                  {items.map((item, i) => (
                    <li key={i} className={item.done ? "is-done" : undefined}>
                      <span aria-hidden="true">{item.done ? "☑" : "☐"}</span> {item.label}
                    </li>
                  ))}
                </ul>
              </div>
            );
          }
          case "amount": {
            const amount = num(values[block.key]);
            return (
              <div key={index}>
                <div className="doc-net">
                  <span>{block.label}</span>
                  <strong>{inr(amount)}</strong>
                </div>
                <p className="doc-small doc-words">{rupeesInWords(amount)}</p>
              </div>
            );
          }
          case "note":
            return (
              <p className="doc-small" key={index}>
                {block.text}
              </p>
            );
          case "signatures":
            return (
              <div className="doc-signatures" key={index}>
                {block.labels.map((label) => (
                  <div key={label}>
                    <span>{label.replace("{business}", business.name || "the business")}</span>
                  </div>
                ))}
              </div>
            );
          default:
            return null;
        }
      })}
    </>
  );

  return (
    <ToolLayout
      form={form}
      preview={preview}
      actions={
        <PrintBar tool={config.tool} fileName={config.fileName(values)}>
          {config.numberPrefix ? (
            <button
              type="button"
              className="button ghost"
              onClick={() => {
                setCounter({ next: counter.next + 1 });
                setValues(
                  Object.fromEntries(
                    allFields.map((field) => [
                      field.key,
                      field.today ? todayIso() : field.value ?? (field.type === "select" ? field.options?.[0] ?? "" : "")
                    ])
                  )
                );
              }}
            >
              Start a new one
            </button>
          ) : null}
        </PrintBar>
      }
    />
  );
}
