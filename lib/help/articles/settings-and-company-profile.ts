import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const settingsArticle: HelpArticle = {
  slug: "settings-company-profile-and-branding",
  lang: "en",
  title: "TeamShastra settings: company profile, logo, invoice format, language, categories and storage",
  metaDescription:
    "Guide to TeamShastra settings: company name and logo, invoice and quotation format with bank details and UPI QR, language, office locations, categories, storage cleanup and data download.",
  h1: "Settings: company profile, branding and invoice format",
  summary:
    "Set your company name, logo and brand colour, the bank and UPI details on your bills, the language, office locations, categories, and storage. Settings are changed by the owner, except for your own account settings.",
  whoCanUse: "Owners change company settings. Every person can change their own account settings.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["getting-started-with-teamshastra", "gst-and-tds-on-bills", "import-data-from-vyapar"],
  sections: [
    {
      id: "company-profile",
      heading: "Company name, logo and branding",
      paragraphs: [
        "Open Settings and edit the company name and logo. The logo and brand colour appear on quotations, invoices and PDFs. Changes apply to new documents.",
        "Check the logo on one test invoice PDF before you send bills to customers. A wide logo with a lot of white space prints very small in the header, so crop it close first."
      ]
    },
    {
      id: "invoice-format",
      heading: "Invoice and quotation format",
      list: [
        "Brand colour for the document.",
        "Bank details, printed on invoices so customers know where to pay.",
        "UPI ID. When you save it, invoices and quotations show a UPI scan-to-pay QR code.",
        "Terms and conditions printed on the document."
      ]
    },
    {
      id: "language",
      heading: "Language",
      paragraphs: [
        "The app is available in English, Hindi, Gujarati, Marathi and Bengali. You can change the language in Settings. Each person can choose the language they use."
      ]
    },
    {
      id: "office-locations",
      heading: "Office locations",
      paragraphs: [
        "Add your office locations here. Attendance uses them to check that people check in near the office, when your company has turned that rule on. See the attendance guide."
      ]
    },
    {
      id: "categories",
      heading: "Work order and expense categories",
      paragraphs: [
        "Set the categories for jobs and expenses to match your business. Add a custom expense category for costs that are not in the default list."
      ]
    },
    {
      id: "storage",
      heading: "Photo and voice storage",
      paragraphs: [
        "Job photos and voice notes take up storage. Use the storage cleanup in Settings to remove old files you no longer need. Check the storage before you clean up, so you know what will be removed."
      ]
    },
    {
      id: "download",
      heading: "Download your company records",
      paragraphs: [
        "Owners can download company records as CSV files from Settings. Keep a copy as a backup, or give it to your accountant."
      ]
    }
  ]
};
