import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const reportsArticle: HelpArticle = {
  slug: "reports-and-dashboard",
  lang: "en",
  title: "Reports and dashboard in TeamShastra: sales, GST, bank and cash, payroll, expenses and jobs",
  metaDescription:
    "Guide to the TeamShastra Home dashboard and Reports: sales and GST, bank and cash, employees and payroll, expenses, jobs and AMC, with drill-down and export.",
  h1: "Reports and dashboard",
  summary:
    "The Home dashboard shows today's numbers. The Reports hub breaks your business down into sales and GST, bank and cash, employees and payroll, expenses, and jobs and AMC. Each figure opens the rows behind it.",
  whoCanUse: "Managers and owners see the full Reports hub. Technicians see their own performance.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["gst-and-tds-on-bills", "expenses-cash-and-bank-accounts", "payroll-salary-and-payslips"],
  sections: [
    {
      id: "dashboard",
      heading: "The Home dashboard",
      paragraphs: [
        "Managers and owners see today's numbers and a business snapshot. The snapshot shows collections and approved expenses for this month so far compared with the same days last month, customer and supplier dues by age, and salary due (owner only).",
        "Each card opens its filtered list. Technicians see their own jobs on Home."
      ]
    },
    {
      id: "reports-hub",
      heading: "Reports hub",
      table: {
        caption: "What each report section shows",
        head: ["Section", "What it shows"],
        rows: [
          ["Overview", "Collections, expenses, jobs, and a category chart. You can export it."],
          ["Sales and GST", "Sales, purchases, tax summary and GST returns summaries."],
          ["Bank and Cash", "Total funds held, and money in and out for a period."],
          ["Employees and payroll", "Salary and payments by person."],
          ["Expenses", "Expenses by person and category."],
          ["Jobs and AMC", "Jobs by status and AMC visits."]
        ]
      }
    },
    {
      id: "drill-down",
      heading: "Drill down to the rows",
      paragraphs: [
        "Tap any figure to see the rows that make it up. Use the date range presets, or choose your own date range, to change the period."
      ]
    },
    {
      id: "team-performance",
      heading: "Team performance",
      paragraphs: [
        "Managers and owners can see a team scorecard. It shows on-time check-ins, missed check-outs, jobs completed and a reliability score. Technicians can open My performance, which shows only their own figures."
      ]
    },
    {
      id: "export",
      heading: "Export a report",
      paragraphs: [
        "Reports can be exported as Excel or PDF. GST reports are prepared in a form your accountant can use."
      ]
    },
    {
      id: "month-end",
      heading: "A quick month-end routine",
      ordered: true,
      list: [
        "Set the date range to last month.",
        "Open Sales and GST, and tap any total that looks wrong to see the bills behind it.",
        "Open Bank and Cash and check that money in matches your bank statement.",
        "Export the GST reports and send them to your accountant."
      ]
    }
  ]
};
