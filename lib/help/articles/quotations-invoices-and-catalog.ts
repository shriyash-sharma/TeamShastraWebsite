import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const quotationsInvoicesArticle: HelpArticle = {
  slug: "quotations-invoices-and-catalog",
  lang: "en",
  title: "Catalog, quotations and invoices in TeamShastra: how to create, convert and record payments",
  metaDescription:
    "How to set up your catalog of products and services, create quotations and invoices, convert a quotation into a job or invoice, and record payments in TeamShastra.",
  h1: "Catalog, quotations and invoices",
  summary:
    "Save the products and services you sell in the catalog, create quotations for customers, turn them into invoices or jobs, and record the payments you receive.",
  whoCanUse: "Managers and owners, when the Sales module is turned on for the company.",
  datePublished: published,
  dateModified: published,
  relatedArticles: [
    "send-invoice-quotation-to-customer",
    "gst-and-tds-on-bills",
    "expenses-cash-and-bank-accounts"
  ],
  sections: [
    {
      id: "catalog",
      heading: "Set up your catalog",
      paragraphs: [
        "The catalog is the list of things you sell or do. For each item, save the name, whether it is a service or a product, the default price, the unit (for example job or piece), a description, and whether it is active.",
        "You can also add an item code and a barcode. Search finds items by name, code or barcode. Deactivate an item you no longer sell. You cannot delete an item that is already used on a document."
      ]
    },
    {
      id: "quotation",
      heading: "Create a quotation",
      ordered: true,
      list: [
        "Open Sales, then Quotations, and tap New quotation.",
        "Choose the customer.",
        "Add items from the catalog, or type a line. Set the quantity, rate, and discount for each line.",
        "Choose whether GST applies to this document. GST is switched on per document.",
        "Save. You can then share the PDF with the customer."
      ]
    },
    {
      id: "convert",
      heading: "Turn a quotation into a job or an invoice",
      paragraphs: [
        "When the customer accepts, convert the quotation into a job or an invoice. The quotation stays locked after conversion. The invoice stays editable, so you can adjust it if needed."
      ]
    },
    {
      id: "invoice",
      heading: "Create an invoice",
      ordered: true,
      list: [
        "Open Sales, then Invoices, and tap New invoice. You can also create one from a completed job.",
        "Choose the customer and add items.",
        "Check the tax. CGST and SGST are used for a sale within your state, and IGST for a sale to another state.",
        "Save, then share the PDF with the customer."
      ]
    },
    {
      id: "payments",
      heading: "Record a payment",
      paragraphs: [
        "Open the invoice and record the payment. You can record a partial or full payment, and choose the bank account or cash it was received in. The invoice updates to show the amount still due.",
        "Pending collections are shown in the Revenue view, so you can follow up on unpaid bills."
      ]
    },
    {
      id: "document-types",
      heading: "Document types",
      list: [
        "Quotation: an estimate for the customer to accept.",
        "Invoice: a tax invoice or bill of supply.",
        "Proforma: a document labelled as a proforma invoice.",
        "Credit note and debit note: for adjustments to an invoice.",
        "Delivery challan and purchase order: for goods movement and buying from suppliers."
      ]
    },
    {
      id: "stock",
      heading: "Stock moves automatically",
      paragraphs: [
        "Stock levels change when you sell, buy, return or adjust items. A movement ledger lists every change, so you can see where stock went."
      ]
    }
  ]
};
