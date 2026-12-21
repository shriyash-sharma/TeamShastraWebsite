import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const gstTdsArticle: HelpArticle = {
  slug: "gst-and-tds-on-bills",
  lang: "en",
  title: "GST and TDS in TeamShastra: set up GST, tax split, composition scheme and GST reports",
  metaDescription:
    "How to set up GST and TDS in TeamShastra: GSTIN, per-document GST, CGST, SGST and IGST, composition scheme, GSTR-1, GSTR-3B, HSN reports and Form 26Q.",
  h1: "GST and TDS on bills",
  summary:
    "Turn on GST for your company, apply it to the bills you choose, and export GST reports for your accountant. TeamShastra does not file returns on the government portal.",
  whoCanUse: "Owners set up GST and TDS. Managers create GST documents. Accountants can use the exported reports.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["quotations-invoices-and-catalog", "getting-started-with-teamshastra", "reports-and-dashboard"],
  sections: [
    {
      id: "set-up-gst",
      heading: "Set up GST for your company",
      ordered: true,
      list: [
        "Open Settings and go to GST settings.",
        "Turn GST on and enter your GSTIN and registration type.",
        "Set the number prefix for each type of document, if you want different series.",
        "Save. GST is now available on quotations, invoices and purchase bills."
      ]
    },
    {
      id: "per-document",
      heading: "GST is applied per document",
      paragraphs: [
        "Having a GSTIN on your company or on a customer does not add GST to every bill. You choose GST on each document. This lets you decide bill by bill."
      ]
    },
    {
      id: "tax-split",
      heading: "How the tax split is worked out",
      list: [
        "Sale within your state: CGST and SGST.",
        "Sale to another state: IGST.",
        "The split is worked out from your company's state and the customer's or supplier's state. It is shown read-only.",
        "On invoices only, there is a manual override for the rare case where you need a different split."
      ]
    },
    {
      id: "composition",
      heading: "Composition scheme",
      paragraphs: [
        "If your company is under the composition scheme, GST is never shown on your bills, even when GST is switched on for a document."
      ]
    },
    {
      id: "reports",
      heading: "GST reports you can export",
      list: [
        "Sales and purchase reports, with credit notes and debit notes.",
        "Tax summary.",
        "GSTR-1, GSTR-3B and GSTR-9 summaries.",
        "HSN-wise summary.",
        "Expenses."
      ],
      paragraphs: [
        "Each report is based on your actual bills. Export it as a CA-ready Excel file or as a PDF, and give it to your accountant. TeamShastra does not file the return for you."
      ]
    },
    {
      id: "tds",
      heading: "TDS",
      paragraphs: [
        "TDS is turned on separately in settings. Set your TDS rates, then prepare TDS reports and Form 26Q data for your CA. TeamShastra does not file TDS returns."
      ]
    }
  ]
};
