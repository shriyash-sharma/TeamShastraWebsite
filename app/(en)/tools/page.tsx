import type { Metadata } from "next";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { AppPromo } from "@/components/tools/AppPromo";
import { ToolsDirectory } from "@/components/tools/ToolsDirectory";
import { marketingUrl, organizationSchema, pageMetadata } from "@/lib/site";
import { toolPath, tools, toolsHubPath } from "@/lib/tools";

export const metadata: Metadata = pageMetadata(
  toolsHubPath,
  "Free Business Tools: Bills, Payslips, GST | TeamShastra",
  "40 free tools for Indian service businesses: salary slip, GST invoice, quotation, rent receipt, PF and ESI, GST calculator, UPI QR and more. No sign-up."
);

const hubFaqs = [
  {
    question: "Are these tools really free?",
    answer: "Yes. Every tool is free to use with no sign-up, no watermark and no limit on how many documents you make."
  },
  {
    question: "Is my data safe?",
    answer:
      "Documents and calculations are made in your browser. Employee, customer, salary and invoice details you type are not sent to TeamShastra. Each tool asks for your business name and phone, and we keep those (plus any email, GSTIN, address or state you add) with the tool you used and whether you downloaded, so our team can tell you about the TeamShastra app. Your business details are also saved in this browser so the next document is quicker."
  },
  {
    question: "How do I download a PDF?",
    answer: "Press Download PDF. In the print window that opens, choose Save as PDF as the printer. On Android, pick Save as PDF from the printer list; on iPhone, use Share and then Save to Files."
  },
  {
    question: "Do the tools work on a phone?",
    answer: "Yes. Every tool works in a phone browser. Forms come first and the document or result appears below them."
  },
  {
    question: "Why does TeamShastra give these away?",
    answer: "We make TeamShastra, an app that does these jobs automatically for service businesses: salary from attendance, invoices from jobs, AMC visits on time. The free tools help owners who are not ready for an app yet."
  }
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    {
      "@type": "CollectionPage",
      "@id": `${marketingUrl}${toolsHubPath}#page`,
      name: "Free business tools",
      url: `${marketingUrl}${toolsHubPath}`,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${marketingUrl}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: tools.length,
        itemListElement: tools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: `${marketingUrl}${toolPath(tool.slug)}`
        }))
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${marketingUrl}/` },
        { "@type": "ListItem", position: 2, name: "Free tools", item: `${marketingUrl}${toolsHubPath}` }
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: hubFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }))
    }
  ]
};

export default function ToolsHub() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="page-hero tool-hero">
        <div className="section-inner">
          <SeoBreadcrumbs items={[{ label: "Home", href: "/" }, { label: "Free tools" }]} />
          <span className="eyebrow">{tools.length} free tools · No sign-up</span>
          <h1>Free tools for Indian service businesses</h1>
          <p className="page-lead">
            Make a salary slip, GST invoice, quotation or rent receipt as a PDF. Work out per-day salary, PF and ESI, GST and AMC prices. Make a UPI QR or a Google review poster. Documents are made in your browser, and every tool is free.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="section-inner">
          <ToolsDirectory variant="cards" headingLevel="h2" />
        </div>
      </section>
      <AppPromo
        title="When the paperwork repeats every month, use the app"
        text="The tools above make one document at a time. TeamShastra does the same jobs for your whole team, every day: technicians punch in and close jobs on their phones, salary comes from attendance, and invoices, quotations and service reports go out on WhatsApp from the job."
      />
      <SeoFaq items={hubFaqs} title="About the free tools" id="faq" intro="What people ask before they use the tools." />
    </main>
  );
}
