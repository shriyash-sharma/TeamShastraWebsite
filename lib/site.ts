import type { Metadata } from "next";
import { locales, type TranslatedLocale } from "./i18n/locales";
import { hreflangFor } from "./i18n/paths";

export const marketingUrl = "https://teamshastra.com";
export const appUrl = "https://app.teamshastra.com";
export const loginUrl = `${appUrl}/login`;
export const signupUrl = `${appUrl}/signup`;
export const androidPackage = "com.teamshastra.mobile";
export const playStoreUrl = `https://play.google.com/store/apps/details?id=${androidPackage}`;
export const betaStatus =
  "TeamShastra is field service management software for owners, managers, and technicians.";
export const legalUpdatedAt = "December 23, 2026";
/** Bump when marketing copy changes; used as the sitemap lastModified date. */
export const siteContentUpdatedAt = "2026-12-21";

/** Product capabilities used in listing copy, schema, and AI crawlers. */
export const productFeatureList = [
  "Jobs and work orders with photos, today's board, and service or progress report PDFs",
  "Team attendance, leave, half day, and today's duty board",
  "Punch-time location only — a company can require GPS, an office radius, or a check-in selfie; no background GPS",
  "Team map pins from check-in, starting a job, or a job photo",
  "GST invoices, quotations, proforma invoices, credit notes, debit notes, and payments",
  "GST exports for your CA: GSTR-1, GSTR-3B, GSTR-9, and a full GST workbook (invoice lines can include HSN)",
  "TDS rates, TDS reports, and Form 26Q data for your CA (TeamShastra does not file TDS returns)",
  "Stock and inventory with a movement history",
  "Purchase bills, debit notes, and supplier balances",
  "Field expenses, staff cash, and bank balances",
  "Staff salary for a selected calendar month: Monthly, Per day, or Hourly wages, with a still-to-pay total",
  "Weekly off (unpaid on a per-day wage, included in a monthly salary), paid or unpaid holidays, and salary advances with the amount left",
  "Freeze a salary month, pay from bank or cash, and share a payslip; each person can open their own paid payslips",
  "Job, performance, revenue, money in/out, expense, and attendance reports",
  "Customers, AMC due visits, and optional customer portal",
  "Multi-company workspaces from one login",
  "In-app and website customer support chat",
  "English, Hindi, Gujarati, Marathi, and Bengali",
  "Android app, web app, and an installable home-screen app"
];

/** Plain-language pricing summary reused on the pricing page, Terms, and llms.txt. */
export const pricingSummary = {
  starterPrice: "Free",
  paidPrice: "₹200 per user, per month, plus applicable GST",
  /** Same Growth price as a number, for structured data. Keep in step with paidPrice. */
  paidPriceInr: 200,
  trial:
    "30-day free Growth trial (all features) for every new company, no charge until the trial ends; after 30 days the workspace moves to the free Starter plan unless you upgrade",
  refundPolicy:
    "Payments are non-refundable once a billing period starts, but you can cancel anytime to stop future billing",
  cancellationPolicy:
    "Paid access continues until the end of the current billing period, after which the workspace continues on the free Starter plan"
};

export const homeFaqs = [
  {
    question: "What is TeamShastra?",
    answer:
      "TeamShastra is field service management software for Indian companies. Owners, managers, and technicians run jobs, attendance, GST invoices, purchases, expenses, staff salary, and reports from one Android and web workspace."
  },
  {
    question: "Does TeamShastra support GST invoices?",
    answer:
      "Yes. Create quotations and GST tax invoices, record payments and pending collections, share PDFs on WhatsApp, and export CA-ready GST workbooks. TeamShastra does not file returns on the GST portal."
  },
  {
    question: "Can field teams log expenses and cash?",
    answer:
      "Yes. Log field expenses by person and category, track cash given to staff (float), and see bank balances next to sales and purchases."
  },
  {
    question: "Is TeamShastra available in Hindi and other Indian languages?",
    answer:
      "Yes. The app supports English, Hindi, Gujarati, Marathi, and Bengali."
  },
  {
    question: "How much does TeamShastra cost?",
    answer:
      "The Starter plan is free. The Growth plan starts at ₹200 per user, per month (plus applicable GST). Every new company gets 30 days of Growth free (all features), then continues on Starter unless it upgrades. Enterprise pricing is available on request. See teamshastra.com/pricing for details."
  },
  {
    question: "Does TeamShastra offer payroll?",
    answer:
      "Yes. Owners set Monthly, Per day, or Hourly wages and open staff salary for a chosen calendar month, including who is still to pay. Weekly off is unpaid on a per-day wage and already included in a monthly salary. Company holidays can be paid or unpaid. A salary advance keeps the amount left and is cut when you pay. Freeze the month, pay from bank or cash, and share a payslip. Each person can open their own paid payslips."
  },
  {
    question: "Does TeamShastra support TDS?",
    answer:
      "Yes. You can set TDS rates and prepare TDS reports and Form 26Q data for your CA. TeamShastra does not file TDS returns."
  },
  {
    question: "Does TeamShastra track stock and inventory?",
    answer:
      "Yes. A catalog with stock tracking and a movement ledger covers sales, purchases, returns, and adjustments."
  },
  {
    question: "Can I manage more than one company in TeamShastra?",
    answer:
      "Yes. Multi-company workspaces let one login switch between more than one company."
  },
  {
    question: "Can I import my data from Vyapar?",
    answer:
      "Yes. TeamShastra can import catalog, parties, sales, purchases, and expenses from Vyapar or a spreadsheet. You match columns and review valid rows and issues before they are saved."
  },
  {
    question: "Does TeamShastra track GPS all day?",
    answer:
      "No. Location is captured only at check-in and check-out, never in the background. A company can require GPS, an office radius, or a check-in selfie. The team map shows pins from check-in, starting a job, or a job photo."
  },
  {
    question: "Who is TeamShastra for?",
    answer:
      "B2B field service companies such as CCTV installers, electricians, maintenance teams, and similar businesses. A company admin creates the workspace or invites staff. It is not a consumer or children's app."
  }
];

/** FAQs specific to billing and plans, shown on /pricing and aggregated on /faq. */
export const pricingFaqs = [
  {
    question: "Is there a free plan?",
    answer: `Yes. The Starter plan is ${pricingSummary.starterPrice.toLowerCase()}, with a company workspace, jobs, attendance, and team invites.`
  },
  {
    question: "How much does the Growth plan cost?",
    answer: `${pricingSummary.paidPrice}, billed monthly. ${pricingSummary.trial}.`
  },
  {
    question: "Is there a yearly plan?",
    answer:
      "Not right now. Growth is billed monthly at ₹200 per user, per month, plus GST. If you'd like yearly billing, contact us and our team will call you back."
  },
  {
    question: "Can I get a refund after I'm billed?",
    answer: pricingSummary.refundPolicy + "."
  },
  {
    question: "What happens if I cancel?",
    answer: pricingSummary.cancellationPolicy + "."
  },
  {
    question: "Is there a setup fee?",
    answer: "No. There is no separate setup fee for the Starter or Growth plans."
  },
  {
    question: "How is Enterprise pricing decided?",
    answer: "Enterprise plans are billed on separately agreed, written commercial terms. Contact us to discuss your team size and requirements."
  }
];

/** Legal operator of the TeamShastra brand. */
export const legalOperator =
  "Shri CCTV And Home Automation Services, operating under the brand TeamShastra";
export const legalAdmin = "Jagrati Mukati";
/** Contributor credits on About only — not the legal operator. */
export const engineeringCredit = "Shriyash Sharma";
export const engineeringCreditUrl = "https://shriyashsharma.com";
export const qeCredit = "Jagrati Mukati";
export const legalJurisdiction = "India";
export const supportEmail = "care@teamshastra.com";
export const privacyEmail = "care@teamshastra.com";
/** Public support / operator phone (India). */
export const supportPhoneDisplay = "+91 76970 12040";
export const supportPhoneE164 = "+917697012040";
export const supportHours = "Mon–Sat, 10 AM–7 PM IST";
export const supportPhoneTel = `tel:${supportPhoneE164}`;
export const supportPhoneWhatsApp = `https://wa.me/${supportPhoneE164.replace("+", "")}`;
/** Pre-filled WhatsApp chat for the Hindi demo / Vyapar-Excel import lead magnet. */
export const supportWhatsAppDemoMessage =
  "Hi TeamShastra, please send me a 2-min Hindi demo. I can also use help importing from Vyapar or Excel.";
export const supportWhatsAppDemoUrl = `${supportPhoneWhatsApp}?text=${encodeURIComponent(supportWhatsAppDemoMessage)}`;
export const whatsAppDemoCta = "Get 2-Min Hindi Demo on WhatsApp";
/** Official TeamShastra YouTube channel (tutorials / public videos). */
export const youtubeUrl = "https://www.youtube.com/@teamshastra";
export const transactionalFromEmail = "noreply@mail.teamshastra.com";
export const googleAnalyticsId = "G-QJ5430L068";
/** localStorage key holding the visitor's cookie choice ("accepted" or "declined"). */
export const cookieConsentStorageKey = "ts_cookie_consent_v1";
/** Matches the live DNS TXT google-site-verification record. */
export const googleSiteVerification = "eEtcmo7R51YXMtRBAWsnqhK7yDAPGXuZBpxihQL4Fbk";

export const privacyUrl = `${marketingUrl}/privacy`;
export const termsUrl = `${marketingUrl}/terms`;
export const cookiesUrl = `${marketingUrl}/cookies`;
export const accountDeletionUrl = `${marketingUrl}/account-deletion`;

export const navItems = [
  { label: "Features", href: "/features" },
  { label: "Solutions", href: "/solutions" },
  { label: "Locations", href: "/locations" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" }
];

export const pages = [
  { path: "/", priority: 1, changeFrequency: "weekly" as const },
  { path: "/features", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/solutions", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/locations", priority: 0.88, changeFrequency: "weekly" as const },
  { path: "/industries", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/pricing", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.85, changeFrequency: "monthly" as const },
  { path: "/vyapar-alternative", priority: 0.75, changeFrequency: "monthly" as const },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/account-deletion", priority: 0.4, changeFrequency: "yearly" as const },
  { path: "/privacy-policy", priority: 0.35, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.35, changeFrequency: "yearly" as const },
  { path: "/cookies", priority: 0.35, changeFrequency: "yearly" as const }
];

/**
 * `ogImage` is the 1200×630 share card: the generic one from app/opengraph-image.tsx
 * unless a route has its own (e.g. /[slug]/opengraph-image).
 */
export function pageMetadata(path: string, title: string, description: string, ogImage = "/opengraph-image"): Metadata {
  const url = `${marketingUrl}${path === "/" ? "" : path}`;
  const image = { url: ogImage, width: 1200, height: 630, alt: title };
  const languages = hreflangFor(path, marketingUrl);

  return {
    title,
    description,
    metadataBase: new URL(marketingUrl),
    alternates: languages ? { canonical: url, languages } : { canonical: url },
    robots: { index: true, follow: true },
    verification: { google: googleSiteVerification },
    openGraph: {
      type: "website",
      siteName: "TeamShastra",
      locale: "en_IN",
      title,
      description,
      url,
      images: [image]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    }
  };
}

/**
 * Metadata for a translated page (e.g. under /hi): canonical is its own URL, og:locale is the
 * language's, hreflang lists every version, and the share image is the English page's card.
 */
export function localizedPageMetadata(
  locale: TranslatedLocale,
  path: string,
  title: string,
  description: string,
  ogImage: string
): Metadata {
  const url = `${marketingUrl}${path}`;
  const image = { url: ogImage, width: 1200, height: 630, alt: title };
  const languages = hreflangFor(path, marketingUrl);
  return {
    title,
    description,
    metadataBase: new URL(marketingUrl),
    alternates: languages ? { canonical: url, languages } : { canonical: url },
    robots: { index: true, follow: true },
    verification: { google: googleSiteVerification },
    openGraph: { type: "website", siteName: "TeamShastra", locale: locales[locale].ogLocale, title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] }
  };
}

/** Organization node shared by every page's JSON-LD. */
export const organizationSchema = {
  "@type": "Organization",
  "@id": `${marketingUrl}/#organization`,
  name: "TeamShastra",
  alternateName: "Team Shastra",
  legalName: legalOperator.split(",")[0],
  parentOrganization: {
    "@type": "Organization",
    name: legalOperator.split(",")[0],
    address: { "@type": "PostalAddress", addressLocality: "Barwaha", addressRegion: "Madhya Pradesh", postalCode: "451115", addressCountry: "IN" }
  },
  url: `${marketingUrl}/`,
  logo: `${marketingUrl}/favicon-512x512.png`,
  email: supportEmail,
  telephone: supportPhoneE164,
  areaServed: { "@type": "Country", name: "India" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    telephone: supportPhoneE164,
    email: supportEmail,
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Gujarati", "Marathi", "Bengali"],
    hoursAvailable: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00"
    }
  },
  sameAs: [playStoreUrl, youtubeUrl]
};

export type MarketingPage = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  cards: Array<{ title: string; text: string; marker?: string; href?: string }>;
  bannerTitle: string;
  bannerText: string;
  bannerCta: string;
};

export const marketingPages: Record<string, MarketingPage> = {
  features: {
    eyebrow: "Features",
    title: "Field service app features: jobs, attendance, GST invoices, and salary.",
    description: "Jobs, attendance, GST invoices, purchases, expenses, staff salary, reports, and a customer portal — what field teams can do in the app today.",
    cta: "Get started",
    cards: [
      { marker: "1", title: "Work orders", href: "/features/job-work-order-management", text: "Create a job, assign a team, move status (including on hold), add comments and before/after photos, see today's board, and share a service report or progress report PDF." },
      { marker: "2", title: "Team & attendance", href: "/features/gps-attendance-app", text: "Invite technicians and managers. Check in and out offline. Location is only at punch time — a company can require GPS, an office radius, or a live check-in selfie. Managers mark leave, half day, absent, or holiday. No background GPS." },
      { marker: "3", title: "Team map", href: "/features/team-location-map", text: "See who is on duty from check-in, job-start, and job-photo pins, and ask the team for a work-status update. This is not all-day tracking." },
      { marker: "4", title: "Customers & AMC", href: "/features/customer-management", text: "Customer directory with job history, AMC contracts, and customers due for a visit. An optional portal lets you share or hide each job; the customer can see photos and message your team." },
      { marker: "5", title: "GST invoices & quotations", href: "/features/gst-billing-invoice", text: "Catalog, quotations, proforma invoices, GST tax invoices, credit notes, debit notes, delivery challans, payments, and pending collections. Share PDFs on WhatsApp." },
      { marker: "6", title: "GST & TDS compliance", href: "/features/gst-reports-ca-export", text: "Export CA-ready GSTR-1, GSTR-3B, GSTR-9, and a full GST workbook (not GST portal filing). Invoice lines can include HSN. TDS rates, reports, and Form 26Q data for your CA. TeamShastra does not file TDS returns." },
      { marker: "7", title: "Stock & inventory", href: "/features/inventory-stock-management", text: "A catalog with stock tracking and a movement history across sales, purchases, and stock adjustments." },
      { marker: "8", title: "Purchases & suppliers", href: "/features/purchase-bills-supplier-management", text: "Record purchase bills and debit notes, track what you still owe suppliers, and keep sales and purchases in the same workspace." },
      { marker: "9", title: "Expenses, float & bank", href: "/features/field-expense-tracking", text: "Log field expenses by person and category. Track cash given to staff (staff cash) and bank balances next to collections." },
      { marker: "10", title: "Staff salary", href: "/features/staff-salary-payroll", text: "Owners open a calendar month, set Monthly, Per day, or Hourly wages, and see who is still to pay. Each person shows present, half day, leave, holiday, weekly off, and missed punches. Freeze the month, then pay from bank or cash." },
      { marker: "11", title: "Advances, off days & payslips", href: "/features/salary-advance-payslip", text: "A salary advance keeps the amount left (not cut yet, or partly cut) and is deducted when you pay. Weekly off is unpaid on a per-day wage and already included in a monthly salary. Holidays can be paid or unpaid, including a half holiday. Paid leave can be a yearly quota. Share a payslip PDF. Staff open their own paid payslips. Optional overtime, bonus, and indicative PF, ESI, PT, or TDS — not a tax filing and not Form 16." },
      { marker: "12", title: "Multi-company workspaces", href: "/features/multi-company-management", text: "One login can switch between more than one company, each with its own jobs, customers, and books." },
      { marker: "13", title: "Reports", href: "/features/business-reports-dashboard", text: "Job summary, technician performance, revenue, money in and out, expenses, staff cash, and team attendance." },
      { marker: "14", title: "Languages", href: "/features/hindi-multi-language-app", text: "English, Hindi, Gujarati, Marathi, and Bengali — built for Indian field teams." },
      { marker: "15", title: "Alerts", href: "/features/job-alerts-notifications", text: "Push notifications for jobs and comments, tapping straight through to the relevant screen." },
      { marker: "16", title: "Customer support", text: "Chat with TeamShastra from inside the app, or start a visitor chat on this site with your email and mobile number — a real person (or our support assistant) replies in the thread." },
      { marker: "17", title: "Switching from Vyapar", href: "/features/vyapar-data-import", text: "Import your catalog, parties, sales, purchases, and expenses from Vyapar or a spreadsheet. Match the columns, then review valid rows and any issues before they are saved." }
    ],
    bannerTitle: "Create your company workspace.",
    bannerText: "Download on Google Play or sign up on the web at app.teamshastra.com. Use this site for product information, privacy, and support.",
    bannerCta: "Get started"
  },
  industries: {
    eyebrow: "Industries",
    title: "Field service software for CCTV installers, electricians, and maintenance teams.",
    description: "TeamShastra is for Indian field service companies — CCTV installers, electricians, maintenance crews, and similar teams. Sign up on app.teamshastra.com or download on Google Play.",
    cta: "Get started",
    cards: [
      { title: "CCTV & security installers", href: "/industries/cctv-installer-software", text: "Assign installation and AMC jobs, capture site photos, and invoice with GST." },
      { title: "Electricians & electrical contractors", href: "/electrician-workforce-management", text: "Dispatch licensed electricians, track visits, and collect payment against invoices." },
      { title: "Facilities maintenance", href: "/facility-management-software", text: "Plan recurring work, emergency visits, attendance, and team assignments." },
      { title: "Equipment service", href: "/maintenance-management-software", text: "Track inspections, repairs, parts, purchase bills, and field updates." },
      { title: "Home services", href: "/industries/appliance-repair-service-software", text: "Manage visits, technician capacity, expenses, and customer follow-through." },
      { title: "Installation teams", href: "/industries/home-automation-installer-software", text: "Coordinate site readiness, crews, photos, quotations, and completion reports." }
    ],
    bannerTitle: "Ready for your field team.",
    bannerText: "Create a company workspace and start with jobs, attendance, GST invoices, and expenses.",
    bannerCta: "Get started"
  },
  blog: {
    eyebrow: "Guides",
    title: "Field service guides for Indian service businesses.",
    description:
      "Plain how-to guides for owners of CCTV, AC, RO and other service businesses in India: per-day salary, payslips, overtime, GST bills and returns, AMCs and attendance. Each one links to the official source for any rule it states.",
    cta: "Get started",
    cards: [],
    bannerTitle: "Put the guides to work in one app.",
    bannerText: "Run attendance, salary, GST bills and AMC visits from one place. Every new company gets a 30-day free Growth trial.",
    bannerCta: "Get started"
  }
};