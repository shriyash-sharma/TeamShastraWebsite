import type { Metadata } from "next";
import Link from "next/link";
import { AppProofSection, AppScreenshotGallery, HeroAppPreview } from "@/components/AppScreenshots";
import { SeoFaq } from "@/components/seo/SeoFaq";
import {
  appUrl,
  betaStatus,
  homeFaqs,
  loginUrl,
  organizationSchema,
  pageMetadata,
  playStoreUrl,
  pricingSummary,
  productFeatureList,
  signupUrl,
  youtubeUrl
} from "@/lib/site";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { ToolsDirectory } from "@/components/tools/ToolsDirectory";
import { tools } from "@/lib/tools";

export const metadata: Metadata = pageMetadata(
  "/",
  "TeamShastra: Field Service App for Jobs, Attendance & GST",
  "Assign jobs, mark attendance at punch-in, send GST invoices on WhatsApp and pay staff salary. TeamShastra is a field service app for Android and the web."
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    organizationSchema,
    {
      "@type": "WebSite",
      "@id": "https://teamshastra.com/#website",
      name: "TeamShastra",
      url: "https://teamshastra.com/",
      inLanguage: "en-IN",
      publisher: { "@id": "https://teamshastra.com/#organization" }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://app.teamshastra.com/#application",
      name: "TeamShastra",
      url: "https://app.teamshastra.com/",
      description:
        "Field service management software for Indian companies: jobs, attendance, GST invoices, staff salary, purchases, expenses, and reports.",
      applicationCategory: "BusinessApplication",
      applicationSubCategory: "Field Service Management",
      operatingSystem: "Android, Web",
      featureList: productFeatureList,
      downloadUrl: playStoreUrl,
      installUrl: playStoreUrl,
      sameAs: [playStoreUrl, appUrl, youtubeUrl],
      offers: [
        { "@type": "Offer", name: "Starter", url: playStoreUrl, price: "0", priceCurrency: "INR" },
        {
          "@type": "Offer",
          name: "Growth",
          url: "https://teamshastra.com/pricing",
          price: String(pricingSummary.paidPriceInr),
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: String(pricingSummary.paidPriceInr),
            priceCurrency: "INR",
            unitText: "per user per month",
            valueAddedTaxIncluded: false
          }
        }
      ]
    },
    {
      "@type": "MobileApplication",
      name: "TeamShastra",
      url: playStoreUrl,
      description:
        "Android field service app for jobs, GST invoices, attendance, staff salary, purchases, and expenses.",
      applicationCategory: "BusinessApplication",
      operatingSystem: "ANDROID",
      featureList: productFeatureList,
      downloadUrl: playStoreUrl,
      installUrl: playStoreUrl,
      offers: { "@type": "Offer", url: playStoreUrl, price: "0", priceCurrency: "INR" }
    },
    {
      "@type": "FAQPage",
      mainEntity: homeFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ]
};

const popularFeatures = [
  { label: "GPS attendance with selfie", href: "/features/gps-attendance-app" },
  { label: "Staff salary and payroll", href: "/features/staff-salary-payroll" },
  { label: "GST billing and invoices", href: "/features/gst-billing-invoice" },
  { label: "Jobs and work orders", href: "/features/job-work-order-management" },
  { label: "AMC contracts", href: "/features/amc-contract-management" },
  { label: "All features", href: "/features" }
];

const popularIndustries = [
  { label: "CCTV installers", href: "/industries/cctv-installer-software" },
  { label: "AC and HVAC service", href: "/hvac-service-management" },
  { label: "Electricians", href: "/electrician-workforce-management" },
  { label: "All industries", href: "/industries" }
];

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="hero">
        <div className="section-inner hero-grid">
          <div>
            <LanguageSwitch englishPath="/" />
            <span className="eyebrow">Made in India for field service teams</span>
            <h1>
              TeamShastra{" "}
              <span className="hero-h1-sub">Field service software for jobs, GST invoices &amp; attendance</span>
            </h1>
            <p className="hero-tagline">
              <span>From Job to Payment,</span>
              <span>All in One Place.</span>
            </p>
            <ul className="hero-flow" aria-label="What TeamShastra covers">
              {["Jobs", "Attendance", "GST invoices", "Salary", "Purchases", "Expenses", "Reports"].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="hero-actions" aria-label="Primary calls to action">
              <a className="button primary" href={playStoreUrl}>Install Free App on Google Play</a>
            </div>
            <p className="hero-web-links">
              Use the web: <a href={loginUrl}>Login</a>
              {" · "}
              <a href={signupUrl}>Create company</a>
            </p>
            <p className="beta-note">{betaStatus}</p>
            <div className="trust-row" aria-label="TeamShastra product surfaces">
              <span>Android app on Google Play</span>
              <span>GST invoices, purchases, and expenses</span>
              <span>Hindi, Gujarati, Marathi, and Bengali</span>
            </div>
          </div>
          <HeroAppPreview />
        </div>
      </section>
      <AppProofSection />
      <section className="section" id="features">
        <div className="section-inner">
          <div className="section-head">
            <h2>Jobs, attendance, GST billing, salary, and field money in one workspace.</h2>
            <p className="section-copy">
              TeamShastra is built for Indian field service companies — CCTV installers, electricians, maintenance teams — so office and technicians share the same jobs, invoices, salary, and expenses.
            </p>
          </div>
          <div className="card-grid">
            <article className="card"><div className="icon-box">01</div><h3>Work orders</h3><p>Assign jobs, track today&apos;s board, add before/after photos, and share a service report or progress report PDF.</p></article>
            <article className="card"><div className="icon-box">02</div><h3>Attendance &amp; leave</h3><p>Check in and out offline, see who is on duty, and mark leave or a half day. Location only at punch time — GPS, an office radius, or a selfie if you require it. No background GPS.</p></article>
            <article className="card"><div className="icon-box">03</div><h3>GST invoices</h3><p>Quotations, proforma invoices, tax invoices, payments, WhatsApp PDFs, and CA-ready GST exports.</p></article>
            <article className="card"><div className="icon-box">04</div><h3>Staff salary</h3><p>Set Monthly, Per day, or Hourly wages for a calendar month and see who is still to pay. Weekly off, holidays, and advances with the amount left, then freeze and pay. Share a payslip.</p></article>
            <article className="card"><div className="icon-box">05</div><h3>Purchases &amp; expenses</h3><p>Purchase bills, supplier balances, field expenses, staff cash, and bank.</p></article>
            <article className="card"><div className="icon-box">06</div><h3>Customers &amp; AMC</h3><p>Directory, due visits, an optional portal for the jobs you share, and job history on every site.</p></article>
            <article className="card"><div className="icon-box">07</div><h3>Team map</h3><p>See who is on duty from check-in, job-start, and job-photo pins. Ask for a work-status update. Not all-day tracking.</p></article>
            <article className="card"><div className="icon-box">08</div><h3>Reports</h3><p>Jobs, technician performance, revenue, money in and out, expenses, and attendance.</p></article>
          </div>
          <div className="seo-index-group home-guides">
            <h3>Read the guides</h3>
            <nav className="seo-internal-links" aria-label="Popular feature guides">
              {popularFeatures.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </nav>
            <nav className="seo-internal-links" aria-label="Guides by industry">
              {popularIndustries.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
            </nav>
          </div>
        </div>
      </section>
      <AppScreenshotGallery />
      <section className="section alt" id="free-tools">
        <div className="section-inner">
          <div className="section-head">
            <h2>{tools.length} free tools for service businesses</h2>
            <p className="section-copy">
              Make a salary slip, GST invoice or quotation PDF, work out per-day salary, PF and GST, or print a UPI QR. Free and no sign-up: just add your business name and phone.
            </p>
          </div>
          <ToolsDirectory prefetch={false} />
          <p className="seo-internal-links">
            <Link href="/tools" prefetch={false}>
              See all free tools
            </Link>
          </p>
        </div>
      </section>
      <SeoFaq items={homeFaqs} title="TeamShastra FAQs" />
      <section className="section alt">
        <div className="section-inner banner">
          <div>
            <h2>Get started with TeamShastra.</h2>
            <p>Download the Android app on Google Play, or create a workspace on the web at app.teamshastra.com.</p>
          </div>
          <div className="hero-actions">
            <a className="button primary" href={playStoreUrl}>Download the Android app</a>
            <a className="button secondary" href={signupUrl}>Create a free workspace</a>
          </div>
        </div>
      </section>
    </main>
  );
}
