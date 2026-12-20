"use client";

import { useEffect, useState } from "react";
import { daysInMonth, formatMonth, thisMonthIso } from "@/lib/tools/format";
import { BusinessFields, FieldGroup, MoreOptions, PrintBar, SelectField, TextArea, ToolLayout, useBusiness, useStoredState } from "../ui";

const TOOL = "attendance-sheet-generator";
const weekdayShort = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export function AttendanceSheetGenerator() {
  const [business, setBusiness] = useBusiness();
  const [staff, setStaff] = useStoredState("ts_tools_staff_v1", {
    names: "Ravi Kumar\nSuresh Patil\nAmit Singh\nPooja Sharma"
  });
  const [month, setMonth] = useState("");
  const [weeklyOff, setWeeklyOff] = useState("0");

  useEffect(() => setMonth(thisMonthIso()), []);

  const [y, m] = (month || "2026-01").split("-").map(Number);
  const days = daysInMonth(y, m);
  const names = staff.names
    .split("\n")
    .map((name) => name.trim())
    .filter(Boolean)
    .slice(0, 40);
  const dayList = Array.from({ length: days }, (_, i) => {
    const weekday = new Date(y, m - 1, i + 1).getDay();
    return {
      day: i + 1,
      weekday,
      off: weeklyOff !== "none" && weekday === Number(weeklyOff)
    };
  });

  const form = (
    <>
      <BusinessFields business={business} setBusiness={setBusiness} showGstin={false} title="Company" />
      <FieldGroup title="Sheet">
        <div className="tool-field">
          <label htmlFor="att-month">Month</label>
          <input id="att-month" type="month" value={month} onChange={(event) => setMonth(event.target.value)} />
        </div>
        <TextArea label="Staff names (one per line)" value={staff.names} onChange={(names) => setStaff({ names })} rows={6} hint="Up to 40 names" />
        <MoreOptions label="Weekly off day">
          <SelectField
            label="Weekly off"
            value={weeklyOff}
            onChange={setWeeklyOff}
            options={[
              { value: "0", label: "Sunday" },
              { value: "1", label: "Monday" },
              { value: "2", label: "Tuesday" },
              { value: "3", label: "Wednesday" },
              { value: "4", label: "Thursday" },
              { value: "5", label: "Friday" },
              { value: "6", label: "Saturday" },
              { value: "none", label: "No fixed weekly off" }
            ]}
          />
        </MoreOptions>
      </FieldGroup>
    </>
  );

  const preview = (
    <div className="doc-attendance">
      <style>{"@media print{@page{size:A4 landscape;margin:10mm}}"}</style>
      <div className="doc-receipt-head">
        <p className="doc-title">
          {business.name || "Your business name"}: Attendance {month ? formatMonth(month) : ""}
        </p>
        <p className="doc-small">P present · A absent · H half day · L leave · WO weekly off · PH holiday</p>
      </div>
      <div className="doc-attendance-scroll">
        <table className="doc-attendance-table">
          <thead>
            <tr>
              <th scope="col">Name</th>
              {dayList.map((d) => (
                <th scope="col" key={d.day} className={d.off ? "is-off" : undefined}>
                  {d.day}
                  <span>{weekdayShort[d.weekday]}</span>
                </th>
              ))}
              <th scope="col">P</th>
              <th scope="col">A</th>
              <th scope="col">L</th>
            </tr>
          </thead>
          <tbody>
            {(names.length ? names : ["", "", "", ""]).map((name, index) => (
              <tr key={`${name}-${index}`}>
                <th scope="row">{name}</th>
                {dayList.map((d) => (
                  <td key={d.day} className={d.off ? "is-off" : undefined}>
                    {d.off ? "WO" : ""}
                  </td>
                ))}
                <td />
                <td />
                <td />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="doc-signatures">
        <div>
          <span>Checked by</span>
        </div>
        <div>
          <span>Approved by</span>
        </div>
      </div>
    </div>
  );

  return (
    <ToolLayout
      form={form}
      preview={preview}
      actions={<PrintBar tool={TOOL} fileName={`Attendance sheet ${month ? formatMonth(month) : ""}`} label="Download PDF (landscape)" />}
    />
  );
}
