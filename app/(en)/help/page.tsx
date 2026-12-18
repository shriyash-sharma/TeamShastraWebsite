import type { Metadata } from "next";
import Link from "next/link";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { helpArticlesFor, helpPath } from "@/lib/help";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/help",
  "Help guides | TeamShastra",
  "Step-by-step guides for using TeamShastra: sending invoices and quotations, catalog items and barcodes, bank accounts, GST on documents, and more."
);

export default function HelpIndexPage() {
  const articles = helpArticlesFor("en");
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="page-hero">
        <div className="section-inner">
          <PageBreadcrumbs label="Help" path="/help" />
          <span className="eyebrow">Help</span>
          <h1>How to use TeamShastra</h1>
          <p className="page-lead">Step-by-step guides for the features you use every day, written for the people who run the app.</p>
        </div>
      </section>
      <section className="section">
        <div className="section-inner">
          <ul>
            {articles.map((article) => (
              <li key={article.slug}>
                <Link href={helpPath(article.slug, "en")}>{article.h1}</Link>
                <p>{article.summary}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
