import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const expensesCashBankArticle: HelpArticle = {
  slug: "expenses-cash-and-bank-accounts",
  lang: "en",
  title: "Expenses, staff cash and bank accounts in TeamShastra: log, approve and track money",
  metaDescription:
    "How to log field expenses with receipts, approve them, track cash given to staff, add bank accounts, and see total funds with Bank and Cash in TeamShastra.",
  h1: "Expenses, staff cash and bank accounts",
  summary:
    "Staff log field expenses with receipts. The owner approves them. You can track the cash given to each person, keep bank accounts, and see all the money your company holds.",
  whoCanUse: "Staff log expenses. Owners approve them and manage bank accounts. Managers can see the money views.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["quotations-invoices-and-catalog", "payroll-salary-and-payslips", "reports-and-dashboard"],
  sections: [
    {
      id: "log-expense",
      heading: "Log an expense",
      ordered: true,
      list: [
        "Open Expenses and tap New expense.",
        "Choose the category: fuel, parts, travel, tools, office, misc, or a custom category your company has added.",
        "Enter the amount and date.",
        "Choose how it was paid: from cash given to you, or from a bank account.",
        "Attach a photo or file of the receipt, and save."
      ]
    },
    {
      id: "approve-expense",
      heading: "Owner approval",
      paragraphs: [
        "The owner approves or rejects each expense. A rejected expense reverses the amount, so it no longer counts as spent."
      ]
    },
    {
      id: "staff-cash",
      heading: "Cash given to staff",
      paragraphs: [
        "Give cash to a field staff member as a float. Add more to top up their balance. When they settle the expenses, the balance goes down. You can see how much cash each person is holding."
      ]
    },
    {
      id: "bank-accounts",
      heading: "Bank accounts",
      list: [
        "Owners and managers add the company's bank accounts.",
        "A built-in Cash account always exists. It cannot be turned off.",
        "Customer payments and supplier payments can be recorded into a specific account.",
        "You can adjust an account's balance by hand, with a note explaining why.",
        "A bank account cannot go below zero. The app blocks a change that would make it negative.",
        "Only one account can be the primary account for the company."
      ]
    },
    {
      id: "bank-and-cash",
      heading: "Bank and Cash view",
      paragraphs: [
        "Bank and Cash, in the menu or in Reports, shows the total funds you hold: bank accounts, office cash and cash held by staff. Each amount is counted once.",
        "It also shows money in and money out for a period you choose. Money in is customer payments and cash collected on jobs. Money out is expenses, supplier payments, salary and advances. Transfers between your own accounts, and manual corrections, are listed separately and are not counted as money in or out."
      ]
    }
  ]
};
