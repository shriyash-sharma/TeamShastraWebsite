import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const payrollArticle: HelpArticle = {
  slug: "payroll-salary-and-payslips",
  lang: "en",
  title: "Payroll in TeamShastra: set wages, pay salary, advances and payslips",
  metaDescription:
    "How to set up staff wages in TeamShastra (monthly, per day or hourly), pay salary month by month, handle advances and part payments, and share payslips.",
  h1: "Payroll: wages, salary and payslips",
  summary:
    "Set each person's wage, let TeamShastra work out salary from attendance, then pay month by month and share payslips. Payroll is for the owner only.",
  whoCanUse: "Owner only. Each staff member can open their own paid payslips.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["attendance-check-in-check-out", "expenses-cash-and-bank-accounts", "add-team-and-manage-roles"],
  sections: [
    {
      id: "set-wages",
      heading: "Set wages for each person",
      ordered: true,
      list: [
        "Open Payroll. You see every staff member, including owners.",
        "Open a person and tap Set wages.",
        "Choose the wage type: Monthly, Per day or Hourly.",
        "For Per day or Hourly, set hours per day and the weekly-off days. Choose whether weekly off is paid or unpaid.",
        "Set the start date, the end date or Still going, and the pay cycle.",
        "Enter an opening advance if the person already owes you an advance. Save."
      ]
    },
    {
      id: "how-salary-is-worked-out",
      heading: "How salary is worked out",
      paragraphs: [
        "Salary is worked out from attendance, paid leave and holidays. Monthly salary uses calendar days. Weekly off on a per-day wage is unpaid, and is already included in a monthly salary. Company holidays can be paid or unpaid."
      ]
    },
    {
      id: "pay-month",
      heading: "Pay a month",
      ordered: true,
      list: [
        "Choose the month in the payroll list.",
        "Check the amount for each person. Advances are cut from the amount automatically.",
        "Choose the account or cash you paid from, and the mode of payment.",
        "Save the payment. The month is marked Paid."
      ]
    },
    {
      id: "part-payments",
      heading: "Part payments and pay remaining",
      paragraphs: [
        "If you pay less than the full amount, the month is marked part paid. Use Pay remaining later to pay the balance. If you edit a payment to zero, the payment is undone."
      ]
    },
    {
      id: "advances",
      heading: "Advances",
      paragraphs: [
        "An advance is recorded against the person and is shown with the amount left. It is cut from the salary when you pay the month."
      ]
    },
    {
      id: "payslips",
      heading: "Payslips and payment slips",
      list: [
        "Share a payslip PDF with the person.",
        "Staff open their paid payslips in My payslips.",
        "Daily-wage staff can receive a Daily Wage Payment Slip."
      ]
    }
  ]
};
