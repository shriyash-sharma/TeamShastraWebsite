/**
 * Regular statutory due dates for a small business, generated for the next 12 months.
 * These are the dates in the rules; the government often extends them by notification,
 * so the tool and its page tell people to confirm on the portal.
 */

export type GstFiling = "monthly" | "qrmp" | "none";

export type DueOptions = {
  gst: GstFiling;
  /** QRMP GSTR-3B is due on the 22nd or the 24th depending on the state. */
  qrmpDay: 22 | 24;
  tds: boolean;
  pf: boolean;
  esi: boolean;
  advanceTax: boolean;
  gstr9: boolean;
};

export type DueEvent = { date: string; title: string; detail: string; kind: "gst" | "tds" | "pf" | "esi" | "tax" };

const monthShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function iso(y: number, m: number, d: number): string {
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function prevMonth(y: number, m: number): [number, number] {
  return m === 1 ? [y - 1, 12] : [y, m - 1];
}

/** "Apr–Jun 2026" for the quarter that ended before month m of year y. */
function quarterLabel(y: number, m: number): string {
  const [py, pm] = prevMonth(y, m);
  const start = pm - 2;
  return `${monthShort[start - 1]}–${monthShort[pm - 1]} ${py}`;
}

/** Financial year label (e.g. 2025-26) for a date in year y, month m. */
function fyOf(y: number, m: number): string {
  const start = m >= 4 ? y : y - 1;
  return `${start}-${String((start + 1) % 100).padStart(2, "0")}`;
}

export function dueDates(options: DueOptions, from: Date, months = 12): DueEvent[] {
  const events: DueEvent[] = [];
  const startY = from.getFullYear();
  const startM = from.getMonth() + 1;
  const todayIso = iso(startY, startM, from.getDate());

  for (let offset = 0; offset <= months; offset++) {
    const total = startM - 1 + offset;
    const y = startY + Math.floor(total / 12);
    const m = (total % 12) + 1;
    const [py, pm] = prevMonth(y, m);
    const last = `${monthShort[pm - 1]} ${py}`;
    const quarterEnded = [1, 4, 7, 10].includes(m);

    if (options.gst === "monthly") {
      events.push({ date: iso(y, m, 11), title: "GSTR-1", detail: `Sales details for ${last}`, kind: "gst" });
      events.push({ date: iso(y, m, 20), title: "GSTR-3B and GST payment", detail: `Summary return and tax for ${last}`, kind: "gst" });
    }
    if (options.gst === "qrmp") {
      if (quarterEnded) {
        events.push({ date: iso(y, m, 13), title: "GSTR-1 (quarterly)", detail: `Sales details for ${quarterLabel(y, m)}`, kind: "gst" });
        events.push({ date: iso(y, m, options.qrmpDay), title: "GSTR-3B (quarterly)", detail: `Summary return for ${quarterLabel(y, m)}`, kind: "gst" });
      } else {
        events.push({ date: iso(y, m, 13), title: "IFF (optional)", detail: `B2B invoices for ${last}, if your buyers want credit early`, kind: "gst" });
        events.push({ date: iso(y, m, 25), title: "GST payment (PMT-06)", detail: `Tax for ${last}`, kind: "gst" });
      }
    }
    if (options.gst !== "none" && options.gstr9 && m === 12) {
      events.push({ date: iso(y, 12, 31), title: "GSTR-9 annual return", detail: `For FY ${fyOf(y - 1, 4)}`, kind: "gst" });
    }
    if (options.tds) {
      // Tax deducted in March is due by 30 April; every other month by the 7th.
      events.push(
        m === 4
          ? { date: iso(y, 4, 30), title: "TDS deposit", detail: "Tax deducted in March", kind: "tds" }
          : { date: iso(y, m, 7), title: "TDS deposit", detail: `Tax deducted in ${last}`, kind: "tds" }
      );
      const returnMonths: Record<number, string> = { 7: "Q1 (Apr–Jun)", 10: "Q2 (Jul–Sep)", 1: "Q3 (Oct–Dec)", 5: "Q4 (Jan–Mar)" };
      if (returnMonths[m]) {
        events.push({
          date: iso(y, m, 31),
          title: "TDS return (26Q / 24Q)",
          detail: `${returnMonths[m]} of FY ${fyOf(y, m === 5 ? 3 : m)}`,
          kind: "tds"
        });
      }
    }
    if (options.pf) events.push({ date: iso(y, m, 15), title: "PF payment and ECR", detail: `Contributions for ${last} wages`, kind: "pf" });
    if (options.esi) events.push({ date: iso(y, m, 15), title: "ESI payment", detail: `Contributions for ${last} wages`, kind: "esi" });
    if (options.advanceTax && [6, 9, 12, 3].includes(m)) {
      const share: Record<number, string> = { 6: "15%", 9: "45%", 12: "75%", 3: "100%" };
      events.push({ date: iso(y, m, 15), title: "Advance tax instalment", detail: `Up to ${share[m]} of the year's tax`, kind: "tax" });
    }
  }

  const end = new Date(from);
  end.setMonth(end.getMonth() + months);
  const endIso = iso(end.getFullYear(), end.getMonth() + 1, end.getDate());
  return events.filter((e) => e.date >= todayIso && e.date <= endIso).sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title));
}

/** States whose QRMP GSTR-3B is due on the 22nd; the rest file by the 24th. */
export const qrmp22States = new Set(["22", "23", "24", "26", "27", "29", "30", "31", "32", "33", "34", "35", "36", "37"]);

function icsDate(isoDate: string): string {
  return isoDate.replace(/-/g, "");
}

function nextDay(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + 1));
  return date.toISOString().slice(0, 10);
}

function icsEscape(text: string): string {
  return text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
}

/** An .ics calendar with an all-day event and a reminder two days before each due date. */
export function buildIcs(events: DueEvent[]): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TeamShastra//Due date calendar//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH"];
  events.forEach((event, i) => {
    lines.push(
      "BEGIN:VEVENT",
      `UID:${icsDate(event.date)}-${i}-${event.kind}@teamshastra.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${icsDate(event.date)}`,
      `DTEND;VALUE=DATE:${icsDate(nextDay(event.date))}`,
      `SUMMARY:${icsEscape(`${event.title} due`)}`,
      `DESCRIPTION:${icsEscape(`${event.detail}. Confirm the date on the official portal. Made with teamshastra.com/tools/gst-due-date-calendar`)}`,
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${icsEscape(`${event.title} due in 2 days`)}`,
      "TRIGGER:-P2D",
      "END:VALARM",
      "END:VEVENT"
    );
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}

export function googleCalendarLink(event: DueEvent): string {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} due`,
    dates: `${icsDate(event.date)}/${icsDate(nextDay(event.date))}`,
    details: `${event.detail}. Confirm the date on the official portal.`
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
