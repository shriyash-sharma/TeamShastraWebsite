import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const importDataArticle: HelpArticle = {
  slug: "import-data-from-vyapar",
  lang: "en",
  title: "Import your data from Vyapar into TeamShastra: step-by-step guide",
  metaDescription:
    "How to move your items, parties, sales, purchases and expenses from Vyapar to TeamShastra with Excel or CSV import, the right order, and the preview before saving.",
  h1: "Import your data from Vyapar",
  summary:
    "Export your data from Vyapar as Excel or CSV, upload it in TeamShastra, check the preview, and save. Import in the order in this guide so that items and parties exist before the bills that use them.",
  whoCanUse: "Owners only.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["quotations-invoices-and-catalog", "customer-portal-and-parties", "getting-started-with-teamshastra"],
  sections: [
    {
      id: "before-you-start",
      heading: "Before you start",
      list: [
        "Export your files from Vyapar as .xlsx (Excel) or .csv. Old .xls files are not supported, so export them again as .xlsx.",
        "Set up your company in TeamShastra first, including GST if you use it."
      ]
    },
    {
      id: "order",
      heading: "Import in this order",
      ordered: true,
      list: [
        "Items (catalog): the item list from Vyapar.",
        "Stock: the stock summary, to update quantities. Optional.",
        "Parties: the party report. Customers and suppliers are created from it.",
        "Expenses: the expense report.",
        "Sales invoices: the sale report.",
        "Purchases: the purchase report.",
        "Credit notes and debit notes, if you have them.",
        "Estimates: converted into quotations."
      ]
    },
    {
      id: "upload",
      heading: "Upload and check the preview",
      ordered: true,
      list: [
        "Open Settings, then Data Import.",
        "Choose the import type and upload the file.",
        "Check the preview. It shows the rows that will be saved and the rows with issues, with the reason for each.",
        "Fix the issues in your file and upload again, or continue. Rows with issues are skipped."
      ]
    },
    {
      id: "safe-reimport",
      heading: "Importing again is safe",
      paragraphs: [
        "If you import the same file again, duplicate invoices, expenses and purchase bills are skipped, so you will not get double entries. Stock is adjusted only where the quantity has changed."
      ]
    },
    {
      id: "tips",
      heading: "Tips",
      list: [
        "Check a few items, parties and invoices after the import.",
        "Use the same item names in Vyapar and TeamShastra, so stock matches correctly.",
        "Make sure the party balances are right. A party that is owed money is saved as a customer, and a party you owe is saved as a supplier.",
        "Import one month of sales first as a test. If the preview looks right, import the rest of the year.",
        "Keep your Vyapar files after the import, in case you need to check an old bill."
      ]
    }
  ]
};
