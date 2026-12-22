"use client";

import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { isToolLeadSlug } from "@/lib/tool-lead";
import { ToolLeadProvider } from "./ui";

/**
 * One lazy import per tool. This has to live in a client component: next/dynamic only splits
 * chunks there, so a tool page downloads its own widget and not the other 39.
 * The widget is still rendered on the server, so the page HTML has the full form.
 */
const toolWidgets: Record<string, ComponentType> = {
  "salary-slip-generator": dynamic(() => import("./widgets/SalarySlip").then((m) => m.SalarySlipGenerator)),
  "gst-invoice-generator": dynamic(() => import("./widgets/invoices").then((m) => m.GstInvoiceGenerator)),
  "bill-generator": dynamic(() => import("./widgets/invoices").then((m) => m.BillGenerator)),
  "quotation-generator": dynamic(() => import("./widgets/invoices").then((m) => m.QuotationGenerator)),
  "delivery-challan-generator": dynamic(() => import("./widgets/invoices").then((m) => m.DeliveryChallanGenerator)),
  "purchase-order-generator": dynamic(() => import("./widgets/invoices").then((m) => m.PurchaseOrderGenerator)),
  "payment-receipt-generator": dynamic(() => import("./widgets/formdocs").then((m) => m.PaymentReceiptGenerator)),
  "rent-receipt-generator": dynamic(() => import("./widgets/RentReceipt").then((m) => m.RentReceiptGenerator)),
  "job-card-generator": dynamic(() => import("./widgets/formdocs").then((m) => m.JobCardGenerator)),
  "service-report-generator": dynamic(() => import("./widgets/formdocs").then((m) => m.ServiceReportGenerator)),
  "warranty-card-generator": dynamic(() => import("./widgets/formdocs").then((m) => m.WarrantyCardGenerator)),
  "amc-contract-generator": dynamic(() => import("./widgets/letters").then((m) => m.AmcContractGenerator)),
  "offer-letter-generator": dynamic(() => import("./widgets/letters").then((m) => m.OfferLetterGenerator)),
  "appointment-letter-generator": dynamic(() => import("./widgets/letters").then((m) => m.AppointmentLetterGenerator)),
  "experience-letter-generator": dynamic(() => import("./widgets/letters").then((m) => m.ExperienceLetterGenerator)),
  "relieving-letter-generator": dynamic(() => import("./widgets/letters").then((m) => m.RelievingLetterGenerator)),
  "attendance-sheet-generator": dynamic(() => import("./widgets/AttendanceSheet").then((m) => m.AttendanceSheetGenerator)),
  "visiting-card-generator": dynamic(() => import("./widgets/Branding").then((m) => m.VisitingCardGenerator)),
  "letterhead-generator": dynamic(() => import("./widgets/Branding").then((m) => m.LetterheadGenerator)),
  "salary-calculator-per-day": dynamic(() => import("./widgets/PerDaySalary").then((m) => m.PerDaySalaryCalculator)),
  "overtime-calculator": dynamic(() => import("./widgets/Overtime").then((m) => m.OvertimeCalculator)),
  "ctc-to-in-hand-salary-calculator": dynamic(() => import("./widgets/CtcInHand").then((m) => m.CtcInHandCalculator)),
  "pf-esi-calculator": dynamic(() => import("./widgets/PfEsi").then((m) => m.PfEsiCalculator)),
  "gratuity-calculator": dynamic(() => import("./widgets/Gratuity").then((m) => m.GratuityCalculator)),
  "bonus-calculator": dynamic(() => import("./widgets/BonusLeave").then((m) => m.BonusCalculator)),
  "leave-encashment-calculator": dynamic(() => import("./widgets/BonusLeave").then((m) => m.LeaveEncashmentCalculator)),
  "gst-calculator": dynamic(() => import("./widgets/GstTools").then((m) => m.GstCalculator)),
  "amount-in-words-converter": dynamic(() => import("./widgets/GstTools").then((m) => m.AmountInWords)),
  "gstin-validator": dynamic(() => import("./widgets/GstTools").then((m) => m.GstinValidator)),
  "gst-due-date-calendar": dynamic(() => import("./widgets/DueCalendar").then((m) => m.DueDateCalendar)),
  "profit-margin-calculator": dynamic(() => import("./widgets/MoneyCalcs").then((m) => m.ProfitMarginCalculator)),
  "break-even-calculator": dynamic(() => import("./widgets/MoneyCalcs").then((m) => m.BreakEvenCalculator)),
  "business-loan-emi-calculator": dynamic(() => import("./widgets/MoneyCalcs").then((m) => m.LoanEmiCalculator)),
  "amc-price-calculator": dynamic(() => import("./widgets/MoneyCalcs").then((m) => m.AmcPriceCalculator)),
  "service-charge-calculator": dynamic(() => import("./widgets/MoneyCalcs").then((m) => m.ServiceChargeCalculator)),
  "upi-qr-code-generator": dynamic(() => import("./widgets/QrTools").then((m) => m.UpiQrGenerator)),
  "google-review-qr-code-generator": dynamic(() => import("./widgets/QrTools").then((m) => m.GoogleReviewQrGenerator)),
  "whatsapp-link-generator": dynamic(() => import("./widgets/MessageTools").then((m) => m.WhatsappLinkGenerator)),
  "payment-reminder-message-templates": dynamic(() => import("./widgets/MessageTools").then((m) => m.PaymentReminderTemplates)),
  "business-name-generator": dynamic(() => import("./widgets/MessageTools").then((m) => m.BusinessNameGenerator))
};

export function ToolWidget({ slug }: { slug: string }) {
  const Widget = toolWidgets[slug];
  if (!Widget) return null;
  // Free tools that ask for the visitor's business name + phone (gstin-validator and
  // business-name-generator do not).
  return isToolLeadSlug(slug) ? (
    <ToolLeadProvider slug={slug}>
      <Widget />
    </ToolLeadProvider>
  ) : (
    <Widget />
  );
}
