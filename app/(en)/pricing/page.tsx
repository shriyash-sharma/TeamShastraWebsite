import type { Metadata } from "next";
import Link from "next/link";
import { SeoFaq } from "@/components/seo/SeoFaq";
import {
  betaStatus,
  loginUrl,
  pageMetadata,
  playStoreUrl,
  pricingFaqs,
  pricingSummary,
  signupUrl,
  supportEmail,
  supportPhoneDisplay
} from "@/lib/site";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";

export const metadata: Metadata = pageMetadata(
  "/pricing",
  "Pricing — Free Plan, Growth at ₹200/User/Month | TeamShastra",
  "TeamShastra pricing: Starter is free. Growth is ₹200 per user per month plus GST, with 30 days of Growth free for every new company. Enterprise on request."
);

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: pricingFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ]
};

const plans = [
  {
    name: "Starter",
    price: "Free",
    text: "For teams getting started with jobs, attendance, and a company workspace.",
    cta: "Start on the free plan",
    features: ["Company workspace", "Jobs and attendance", "Team invites"]
  },
  {
    name: "Growth",
    price: "₹200 / user / month",
    priceNote: "+ GST · 30 days free for new companies",
    text: "For growing field teams that need richer operational controls.",
    cta: "Try Growth free for 30 days",
    featured: true,
    features: ["Advanced dispatch", "Payroll", "Reporting", "Role management"]
  },
  {
    name: "Enterprise",
    price: "Contact us",
    text: "For multi-location teams that need onboarding and security review.",
    cta: "Contact us",
    features: ["Launch planning", "Security reviews", "Onboarding discussion"]
  }
];

export default function PricingPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <section className="page-hero">
        <div className="section-inner">
          <PageBreadcrumbs label="Pricing" path="/pricing" />
          <span className="eyebrow">Pricing</span>
          <h1>Start free. Plans start at just ₹200 per user, per month.</h1>
          <p className="page-lead">
            {betaStatus} Signup and login happen on app.teamshastra.com.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={playStoreUrl}>
              Get it on Google Play
            </a>
            <a className="button secondary" href={signupUrl}>
              Get started
            </a>
            <a className="button ghost" href={loginUrl}>
              Login
            </a>
          </div>
        </div>
      </section>
      <section className="section">
        <h2 className="visually-hidden">Plans and prices</h2>
        <div className="section-inner card-grid">
          {plans.map((plan) => (
            <article className={`price-card${plan.featured ? " featured" : ""}`} key={plan.name}>
              <h3>{plan.name}</h3>
              <div className="price">{plan.price}</div>
              {plan.priceNote ? <p>{plan.priceNote}</p> : null}
              <p>{plan.text}</p>
              <ul className="list">
                {plan.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a className="button primary" href={plan.cta === "Contact us" ? "/contact" : signupUrl}>
                {plan.cta}
              </a>
            </article>
          ))}
        </div>
      </section>
      <section className="section">
        <div className="section-inner">
          <h2>Billing details</h2>
          <ul className="list">
            <li>Growth plan: {pricingSummary.trial}.</li>
            <li>After the trial: {pricingSummary.paidPrice}, billed monthly.</li>
            <li>
              To upgrade to Growth, email {supportEmail} or call/WhatsApp {supportPhoneDisplay}. There is no in-app payment.
            </li>
            <li>Refunds: {pricingSummary.refundPolicy}.</li>
            <li>Cancellation: {pricingSummary.cancellationPolicy}.</li>
            <li>Enterprise plans are billed on separately agreed, written commercial terms.</li>
          </ul>
          <p>
            Already using a shop billing app? See <Link href="/vyapar-alternative">how TeamShastra compares to Vyapar</Link>{" "}
            and import your data.
          </p>
        </div>
      </section>
      <SeoFaq items={pricingFaqs} title="Pricing FAQs" />
    </main>
  );
}
