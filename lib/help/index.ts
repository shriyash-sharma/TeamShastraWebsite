import { amcContractsArticle } from "./articles/amc-contracts";
import { purchasesArticle } from "./articles/purchases-and-suppliers";
import { settingsArticle } from "./articles/settings-and-company-profile";
import { offlineArticle } from "./articles/offline-and-web-app";
import { attendanceArticle } from "./articles/attendance";
import { customerPortalArticle } from "./articles/customer-portal-and-parties";
import { expensesCashBankArticle } from "./articles/expenses-cash-and-bank-accounts";
import { gettingStartedArticle } from "./articles/getting-started";
import { gstTdsArticle } from "./articles/gst-and-tds";
import { importDataArticle } from "./articles/import-data-from-vyapar";
import { manageJobsArticle } from "./articles/manage-jobs";
import { payrollArticle } from "./articles/payroll";
import { quotationsInvoicesArticle } from "./articles/quotations-invoices-and-catalog";
import { reportsArticle } from "./articles/reports-and-dashboard";
import { sendInvoiceQuotationArticle } from "./articles/send-invoice-quotation";
import { teamAndRolesArticle } from "./articles/team-and-roles";
import type { HelpArticle, HelpLang } from "./types";

export type { HelpArticle, HelpBlock, HelpLang, HelpSection, HelpTable } from "./types";

/** English help articles, in the order they appear on /help. Hindi articles will be added with lang "hi". */
export const helpArticles: HelpArticle[] = [
  gettingStartedArticle,
  manageJobsArticle,
  attendanceArticle,
  quotationsInvoicesArticle,
  sendInvoiceQuotationArticle,
  gstTdsArticle,
  payrollArticle,
  expensesCashBankArticle,
  teamAndRolesArticle,
  customerPortalArticle,
  importDataArticle,
  reportsArticle,
  amcContractsArticle,
  purchasesArticle,
  settingsArticle,
  offlineArticle
];

export function helpArticlesFor(lang: HelpLang): HelpArticle[] {
  return helpArticles.filter((article) => article.lang === lang);
}

export function getHelpArticle(slug: string, lang: HelpLang = "en"): HelpArticle | undefined {
  return helpArticles.find((article) => article.slug === slug && article.lang === lang);
}

export function helpPath(slug: string, lang: HelpLang = "en"): string {
  return lang === "en" ? `/help/${slug}` : `/hi/help/${slug}`;
}
