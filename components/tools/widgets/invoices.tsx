"use client";

import { InvoiceEngine, type InvoiceVariant } from "./InvoiceEngine";

const gstInvoice: InvoiceVariant = {
  tool: "gst-invoice-generator",
  docTitle: "Invoice",
  numberLabel: "Invoice no.",
  numberPrefix: "INV",
  partyLabel: "Bill to",
  secondDateLabel: "Due date",
  secondDateDays: 15,
  gst: true,
  gstDefault: true,
  defaultNotes: "Thank you for your business.",
  defaultTerms: "Payment due within 15 days.\nGoods once sold or services once rendered are not returnable.",
  showBank: true,
  signatureLabel: "Authorised signatory"
};

const bill: InvoiceVariant = {
  ...gstInvoice,
  tool: "bill-generator",
  docTitle: "Bill",
  numberLabel: "Bill no.",
  numberPrefix: "BILL",
  secondDateLabel: undefined,
  gstDefault: false,
  defaultTerms: "Please pay on receipt of this bill."
};

const quotation: InvoiceVariant = {
  tool: "quotation-generator",
  docTitle: "Quotation",
  numberLabel: "Quotation no.",
  numberPrefix: "QT",
  partyLabel: "Quotation for",
  secondDateLabel: "Valid until",
  secondDateDays: 15,
  gst: true,
  gstDefault: true,
  defaultNotes: "Prices include material and labour listed above. Anything not listed is extra.",
  defaultTerms: "50% advance to start work, balance on completion.\nWarranty as per manufacturer.\nThis quotation is valid until the date shown.",
  showBank: true,
  signatureLabel: "Authorised signatory",
  extraField: { label: "Subject", placeholder: "CCTV installation at shop" }
};

const deliveryChallan: InvoiceVariant = {
  tool: "delivery-challan-generator",
  docTitle: "Delivery Challan",
  numberLabel: "Challan no.",
  numberPrefix: "DC",
  partyLabel: "Deliver to",
  gst: true,
  gstDefault: false,
  pricesOptional: true,
  defaultNotes: "Goods sent for installation. Not for sale.",
  defaultTerms: "Please check the goods and sign on receipt.",
  showBank: false,
  showSupplyFields: true,
  signatureLabel: "Sent by",
  extraField: { label: "Vehicle / sent with", placeholder: "MH12 AB 1234 or technician name" }
};

const purchaseOrder: InvoiceVariant = {
  tool: "purchase-order-generator",
  docTitle: "Purchase Order",
  numberLabel: "PO no.",
  numberPrefix: "PO",
  partyLabel: "Supplier",
  secondDateLabel: "Deliver by",
  secondDateDays: 7,
  gst: true,
  gstDefault: true,
  defaultNotes: "Please mention this PO number on your bill.",
  defaultTerms: "Deliver to the address above.\nPayment within 30 days of a correct bill.\nWrong or damaged items will be returned.",
  showBank: false,
  signatureLabel: "Approved by"
};

export function GstInvoiceGenerator() {
  return <InvoiceEngine variant={gstInvoice} />;
}
export function BillGenerator() {
  return <InvoiceEngine variant={bill} />;
}
export function QuotationGenerator() {
  return <InvoiceEngine variant={quotation} />;
}
export function DeliveryChallanGenerator() {
  return <InvoiceEngine variant={deliveryChallan} />;
}
export function PurchaseOrderGenerator() {
  return <InvoiceEngine variant={purchaseOrder} />;
}
