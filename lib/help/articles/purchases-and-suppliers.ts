import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const purchasesArticle: HelpArticle = {
  slug: "purchases-and-suppliers",
  lang: "en",
  title: "Purchases and suppliers in TeamShastra: purchase bills, purchase orders and supplier payments",
  metaDescription:
    "How to record purchase bills and purchase orders from suppliers in TeamShastra, pay suppliers from a bank account or cash, and keep stock in step with what you buy.",
  h1: "Purchases and suppliers",
  summary:
    "Record what you buy from suppliers as purchase bills and purchase orders, pay them from a bank account or cash, and let stock levels update automatically.",
  whoCanUse: "Managers and owners, when the Sales module is turned on for the company.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["quotations-invoices-and-catalog", "expenses-cash-and-bank-accounts", "gst-and-tds-on-bills"],
  sections: [
    {
      id: "suppliers",
      heading: "Add a supplier",
      paragraphs: [
        "Suppliers are saved in Parties, the same list as your customers. A party can be a customer, a supplier, or both. Open Parties, tap New, and fill in the details, including the GSTIN for GST purchases."
      ]
    },
    {
      id: "purchase-bill",
      heading: "Record a purchase bill",
      ordered: true,
      list: [
        "Open Purchases and tap New purchase bill.",
        "Choose the supplier and add the items you bought, with quantity and rate.",
        "Turn GST on for this bill if it applies. The tax split is worked out from the supplier's state.",
        "Save the bill."
      ]
    },
    {
      id: "purchase-order",
      heading: "Purchase orders",
      paragraphs: [
        "Use a purchase order when you have asked a supplier for goods but the bill is not yet received. Convert it to a purchase bill when the goods arrive."
      ]
    },
    {
      id: "pay-supplier",
      heading: "Pay a supplier",
      paragraphs: [
        "Open the purchase bill and record the payment. Choose the bank account or cash it was paid from. Part payments are allowed. The bill shows the amount still due."
      ]
    },
    {
      id: "stock",
      heading: "Stock moves automatically",
      paragraphs: [
        "Stock goes up when you record a purchase, and goes down when you sell. Returns and manual adjustments are also recorded, with a movement ledger that lists every change."
      ]
    },
    {
      id: "supplier-bill-mistakes",
      heading: "Mistakes to avoid with supplier bills",
      list: [
        "Match the supplier's GST bill. Use their bill date as the bill date and type their bill number in Notes, so your CA can match it with GSTR-2B. If the bill has items at two GST rates, add each item at its own rate. Check the supplier's state in Parties, or CGST and SGST will show where the supplier charged IGST.",
        "Keep stock counted once. Convert the purchase order when goods arrive instead of making a second bill. A second bill adds the same stock twice, so 10 dome cameras show as +20 in the movement ledger.",
        "Fix returns the right way. Record goods sent back on a debit note, which takes them out of stock, rather than editing the bill. Only the owner can delete or cancel a purchase bill, debit note or purchase order."
      ]
    }
  ]
};
