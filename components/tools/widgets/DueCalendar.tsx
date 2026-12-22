"use client";

import { useEffect, useState } from "react";
import { buildIcs, dueDates, googleCalendarLink, qrmp22States, type DueOptions } from "@/lib/tools/calendar";
import { formatDate, todayIso as localToday } from "@/lib/tools/format";
import { gstStates } from "@/lib/tools/gst";
import {
  CheckField,
  FieldGroup,
  GatedButton,
  LeadFields,
  markToolComplete,
  SelectField,
  ToolOutputFooter,
  trackTool,
  useLeadExtra,
  useStoredState
} from "../ui";

const TOOL = "gst-due-date-calendar";

export function DueDateCalendar() {
  const [settings, setSettings] = useStoredState("ts_tools_duedates_v1", {
    gst: "monthly" as DueOptions["gst"],
    state: "27",
    tds: true,
    pf: false,
    esi: false,
    advanceTax: false,
    gstr9: false
  });
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const options: DueOptions = { ...settings, qrmpDay: qrmp22States.has(settings.state) ? 22 : 24 };
  const events = today ? dueDates(options, today, 12) : [];
  const todayIso = today ? localToday() : "";
  const daysLeft = (date: string) => Math.round((new Date(`${date}T00:00:00`).getTime() - new Date(`${todayIso}T00:00:00`).getTime()) / 86400000);

  const groups = new Map<string, typeof events>();
  events.forEach((event) => {
    const key = event.date.slice(0, 7);
    groups.set(key, [...(groups.get(key) ?? []), event]);
  });

  useLeadExtra({ state: settings.gst === "qrmp" ? gstStates.find((s) => s.code === settings.state)?.name ?? "" : "" });

  const download = () => {
    const blob = new Blob([buildIcs(events)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "teamshastra-due-dates.ics";
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    trackTool("tool_download", TOOL);
    markToolComplete(TOOL, "download");
  };

  return (
    <div className="tool-layout tool-layout-calc">
      <div className="tool-form">
        <LeadFields />
        <FieldGroup title="What applies to you">
          <SelectField
            label="GST returns"
            value={settings.gst}
            onChange={(gst) => setSettings({ ...settings, gst: gst as DueOptions["gst"] })}
            options={[
              { value: "monthly", label: "Monthly (GSTR-1 and GSTR-3B)" },
              { value: "qrmp", label: "Quarterly (QRMP scheme)" },
              { value: "none", label: "Not registered for GST" }
            ]}
          />
          {settings.gst === "qrmp" ? (
            <SelectField
              label="Your state"
              value={settings.state}
              onChange={(state) => setSettings({ ...settings, state })}
              options={gstStates.map((s) => ({ value: s.code, label: s.name }))}
              hint={`Quarterly GSTR-3B is due on the ${qrmp22States.has(settings.state) ? "22nd" : "24th"} for this state.`}
            />
          ) : null}
          {settings.gst !== "none" ? (
            <CheckField label="Turnover above ₹2 crore (GSTR-9 annual return)" checked={settings.gstr9} onChange={(gstr9) => setSettings({ ...settings, gstr9 })} />
          ) : null}
          <CheckField label="I deduct TDS (contractors, rent, professionals)" checked={settings.tds} onChange={(tds) => setSettings({ ...settings, tds })} />
          <CheckField label="I pay PF for staff" checked={settings.pf} onChange={(pf) => setSettings({ ...settings, pf })} />
          <CheckField label="I pay ESI for staff" checked={settings.esi} onChange={(esi) => setSettings({ ...settings, esi })} />
          <CheckField label="I pay advance tax" checked={settings.advanceTax} onChange={(advanceTax) => setSettings({ ...settings, advanceTax })} />
        </FieldGroup>
        <div className="tool-actions">
          {events.length === 0 ? (
            <button type="button" className="button primary" disabled>
              Add all to my calendar (.ics)
            </button>
          ) : (
            <GatedButton className="button primary" onClick={download}>
              Add all to my calendar (.ics)
            </GatedButton>
          )}
                    <p className="tool-note">Works with Google Calendar, iPhone and Outlook. Each date comes with a reminder two days before.</p>
        </div>
      </div>
      <div className="tool-result">
        {events[0] ? (
          <div className="tool-big">
            <p className="tool-big-label">Next due</p>
            <p className="tool-big-value">{events[0].title}</p>
            <p className="tool-big-sub">
              {formatDate(events[0].date)} · {daysLeft(events[0].date) === 0 ? "today" : `in ${daysLeft(events[0].date)} days`}
            </p>
          </div>
        ) : (
          <p className="tool-small">{today ? "Tick what applies to you to see your dates." : "Loading your dates…"}</p>
        )}
        <div className="tool-calendar">
          {[...groups.entries()].map(([month, list]) => (
            <section key={month} aria-label={formatDate(`${month}-01`).slice(3)}>
              <p className="tool-result-title">{formatDate(`${month}-01`).slice(3)}</p>
              <ul>
                {list.map((event) => (
                  <li key={`${event.date}-${event.title}`} className={`is-${event.kind}`}>
                    <span className="tool-cal-day">{Number(event.date.slice(8))}</span>
                    <span className="tool-cal-text">
                      <strong>{event.title}</strong>
                      <span>{event.detail}</span>
                    </span>
                    <a href={googleCalendarLink(event)} target="_blank" rel="noopener noreferrer" aria-label={`Add ${event.title} on ${formatDate(event.date)} to Google Calendar`}>
                      + Google
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <ToolOutputFooter />
      </div>
    </div>
  );
}
