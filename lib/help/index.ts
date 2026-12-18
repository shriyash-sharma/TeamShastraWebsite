import { sendInvoiceQuotationArticle } from "./articles/send-invoice-quotation";
import type { HelpArticle, HelpLang } from "./types";

export type { HelpArticle, HelpBlock, HelpLang, HelpSection, HelpTable } from "./types";

/** English help articles. Hindi articles will live in the same list with lang "hi". */
export const helpArticles: HelpArticle[] = [sendInvoiceQuotationArticle];

export function helpArticlesFor(lang: HelpLang): HelpArticle[] {
  return helpArticles.filter((article) => article.lang === lang);
}

export function getHelpArticle(slug: string, lang: HelpLang = "en"): HelpArticle | undefined {
  return helpArticles.find((article) => article.slug === slug && article.lang === lang);
}

export function helpPath(slug: string, lang: HelpLang = "en"): string {
  return lang === "en" ? `/help/${slug}` : `/hi/help/${slug}`;
}
