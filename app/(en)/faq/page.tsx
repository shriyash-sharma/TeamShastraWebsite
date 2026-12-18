import type { Metadata } from "next";
import Link from "next/link";
import { FaqExplorer } from "@/components/faq/FaqExplorer";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { faqCategories, faqEntries } from "@/lib/faq/entries";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/faq",
  "TeamShastra FAQ: pricing, GST invoices, attendance, payroll, Vyapar import | TeamShastra",
  `${faqEntries.length} answers about TeamShastra: pricing and free trial, GST invoices and reports, jobs and photos, attendance and GPS, payroll, Vyapar import, customer portal, Android, iPhone, languages, privacy and support.`
);

// One FAQPage block covering every entry. Each answer is also visible on the page.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqEntries.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ]
};

export default function FaqPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="page-hero">
        <div className="section-inner">
          <PageBreadcrumbs label="FAQ" path="/faq" />
          <span className="eyebrow">FAQ</span>
          <h1>Frequently asked questions about TeamShastra</h1>
          <p className="page-lead">
            Search {faqEntries.length} answers about jobs, attendance, GST billing, payroll, pricing and support. For plan
            details see <Link href="/pricing">Pricing</Link>. To compare with a shop billing app, see{" "}
            <Link href="/vyapar-alternative">TeamShastra vs Vyapar</Link>.
          </p>
        </div>
      </section>

      <FaqExplorer entries={faqEntries} categories={faqCategories} />

      <section className="section">
        <div className="section-inner">
          <h2>Still have a question?</h2>
          <p>
            Email <a href="mailto:care@teamshastra.com">care@teamshastra.com</a> or call or WhatsApp +91 76970 12040
            (Monday to Saturday, 10 AM to 7 PM). Customers can also use the in-app chat.
          </p>
        </div>
      </section>
    </main>
  );
}
