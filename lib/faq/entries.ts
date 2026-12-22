import { pricingSummary } from "@/lib/site";

/**
 * Website FAQ source. Answers come from the product docs in the fieldflow repo
 * (docs/SUPPORT_FAQ.md, docs/PRODUCT_OVERVIEW.md, docs/APP_FUNCTIONALITY.md).
 * Keep answers short, factual and customer-safe. `keywords` helps search find
 * the entry when people use other words (including Hinglish).
 */

export type FaqCategoryId =
  | "about"
  | "pricing"
  | "jobs"
  | "attendance"
  | "sales-gst"
  | "payroll"
  | "money"
  | "team"
  | "customers"
  | "data"
  | "app-access"
  | "privacy"
  | "support";

export type FaqEntry = {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  keywords?: string[];
};

export const faqCategories: Array<{ id: FaqCategoryId; label: string }> = [
  { id: "about", label: "About TeamShastra" },
  { id: "pricing", label: "Pricing & trial" },
  { id: "jobs", label: "Jobs & photos" },
  { id: "attendance", label: "Attendance & GPS" },
  { id: "sales-gst", label: "Quotations, invoices & GST" },
  { id: "payroll", label: "Payroll & salary" },
  { id: "money", label: "Expenses, cash & bank" },
  { id: "team", label: "Team & roles" },
  { id: "customers", label: "Customers & portal" },
  { id: "data", label: "Data, import & reports" },
  { id: "app-access", label: "Phone, web & languages" },
  { id: "privacy", label: "Privacy & account" },
  { id: "support", label: "Support & contact" }
];

export const faqEntries: FaqEntry[] = [
  // About
  {
    id: "what-is-teamshastra",
    category: "about",
    question: "What is TeamShastra?",
    answer:
      "TeamShastra is field service management software for Indian companies. Owners, managers and technicians run jobs, attendance, GST quotations and invoices, purchases, expenses, staff salary and reports from one workspace on Android and the web.",
    keywords: ["app", "software", "kya hai", "field service", "business app"]
  },
  {
    id: "who-is-it-for",
    category: "about",
    question: "Who is TeamShastra for?",
    answer:
      "TeamShastra is for B2B field service companies such as CCTV and security installers, electricians, maintenance teams, equipment service teams and installation businesses. It is not a consumer or children's app.",
    keywords: ["cctv", "electrician", "installer", "maintenance", "service business", "kiske liye"]
  },
  {
    id: "cctv-installation-business",
    category: "about",
    question: "We do CCTV installation work. Will TeamShastra work for us?",
    answer:
      "Yes. Create a job for each site visit and assign technicians, take before and after photos, record attendance with check-in and check-out, make GST quotations and invoices (you can convert a job into an invoice), track cameras and cable in the catalog, and schedule AMC service visits.",
    keywords: ["cctv", "camera", "installation", "ka kaam", "security"]
  },
  {
    id: "vyapar-alternative",
    category: "about",
    question: "Can I switch to TeamShastra from Vyapar?",
    answer:
      "Yes. TeamShastra can import your catalog, parties, sales, purchases, expenses, quotations and more from Vyapar Excel or CSV exports, or from a spreadsheet. You match the columns and review the valid rows and issues before anything is saved.",
    keywords: ["vyapar", "switch", "migrate", "import", "shift", "purana data"]
  },
  {
    id: "multiple-companies",
    category: "about",
    question: "Can I manage more than one company?",
    answer:
      "Yes. One login can belong to more than one company workspace, and you can switch between them in the app. Each company keeps its own jobs, team, money and settings.",
    keywords: ["multi company", "two companies", "switch company", "workspace"]
  },
  {
    id: "offline-work",
    category: "about",
    question: "Does TeamShastra work without internet?",
    answer:
      "Yes. TeamShastra is offline-first. Actions such as creating a job, checking in, or logging an expense are saved on the phone and synced automatically when the connection returns, so field staff are not blocked by weak network coverage.",
    keywords: ["offline", "internet", "network", "no signal", "sync", "bina internet"]
  },

  // Pricing
  {
    id: "is-there-a-free-plan",
    category: "pricing",
    question: "Is there a free plan?",
    answer: `Yes. The Starter plan is ${pricingSummary.starterPrice.toLowerCase()}, and includes a company workspace, jobs, attendance and team invites.`,
    keywords: ["free", "starter", "muft", "free plan"]
  },
  {
    id: "how-much-does-it-cost",
    category: "pricing",
    question: "How much does TeamShastra cost?",
    answer: `The Starter plan is free. The Growth plan is ${pricingSummary.paidPrice}, billed monthly, plus applicable GST. Enterprise pricing is available on request, and there is no setup fee.`,
    keywords: ["price", "cost", "kitna", "rate", "charges", "pricing", "kitne ka"]
  },
  {
    id: "price-for-my-team",
    category: "pricing",
    question: "I have a team of 8 technicians. How much will it cost?",
    answer:
      "Growth is charged per user: the number of users multiplied by ₹200 per month, plus GST. For example, 9 users (8 technicians and 1 owner) cost ₹1,800 per month plus GST, and 11 users cost ₹2,200 per month plus GST.",
    keywords: ["team", "technicians", "users", "per user", "kitna lagega", "logo"]
  },
  {
    id: "is-gst-extra",
    category: "pricing",
    question: "Does the price include GST?",
    answer: "No. GST is charged in addition to the ₹200 per user, per month price.",
    keywords: ["gst", "tax", "extra", "included"]
  },
  {
    id: "free-trial",
    category: "pricing",
    question: "Is there a free trial?",
    answer:
      "Yes. Every new company gets 30 days of the Growth plan with all features, free. It starts when you create the company, and nothing is charged during the trial. After 30 days the workspace moves to the free Starter plan unless you upgrade.",
    keywords: ["trial", "30 days", "free trial", "test", "demo"]
  },
  {
    id: "how-to-upgrade",
    category: "pricing",
    question: "How do I upgrade to Growth?",
    answer:
      "There is no payment inside the app. Email care@teamshastra.com or call or WhatsApp +91 76970 12040, and our team will set up billing with you.",
    keywords: ["upgrade", "payment", "pay", "billing", "subscribe", "plan badlna"]
  },
  {
    id: "yearly-plan",
    category: "pricing",
    question: "Is there a yearly plan?",
    answer:
      "Not right now. Growth is billed monthly. If you want yearly billing, contact us and our team will call you back.",
    keywords: ["yearly", "annual", "year", "saal"]
  },
  {
    id: "refund-policy",
    category: "pricing",
    question: "What is your refund policy?",
    answer: `${pricingSummary.refundPolicy}.`,
    keywords: ["refund", "money back", "paisa wapas"]
  },
  {
    id: "cancel-anytime",
    category: "pricing",
    question: "Can I cancel anytime? What happens if I cancel?",
    answer: `${pricingSummary.cancellationPolicy}.`,
    keywords: ["cancel", "stop", "band karna", "unsubscribe"]
  },
  {
    id: "enterprise-pricing",
    category: "pricing",
    question: "How is Enterprise pricing decided?",
    answer:
      "Enterprise plans are billed on separately agreed, written commercial terms. Contact us with your team size and requirements, and we will discuss the details.",
    keywords: ["enterprise", "large company", "custom", "big team"]
  },

  // Jobs
  {
    id: "what-is-a-job",
    category: "jobs",
    question: "What is a job in TeamShastra?",
    answer:
      "A job is one piece of work, such as a site visit, an installation or a repair. You create it, assign one or more people, and track it from start to finish, including photos, comments and a completion report.",
    keywords: ["work order", "job", "kaam", "task", "visit"]
  },
  {
    id: "job-statuses",
    category: "jobs",
    question: "What are the job statuses?",
    answer:
      "A job moves through: not assigned, assigned, in progress, on hold, completed and closed. You can reopen a job and send it back to in progress.",
    keywords: ["status", "stages", "in progress", "completed", "closed", "hold"]
  },
  {
    id: "job-photos",
    category: "jobs",
    question: "Can technicians add photos to a job?",
    answer:
      "Yes. Technicians can add before and after photos to a job, and comments. Your company can set a maximum number of photos for each job.",
    keywords: ["photo", "picture", "images", "before after", "photos limit", "photo kaise"]
  },
  {
    id: "job-completion-payment",
    category: "jobs",
    question: "How do I record payment when a job is completed?",
    answer:
      "When you complete a job, record the amount as Cash collected, UPI collected or Not collected. The amount is filled in from the job's open invoice balance or the attached quotation. Cash or UPI is applied to the job's open invoices, oldest first.",
    keywords: ["payment", "cash", "upi", "collect", "complete job", "paisa"]
  },
  {
    id: "amc-visits",
    category: "jobs",
    question: "Can TeamShastra schedule AMC or recurring service visits?",
    answer:
      "Yes. Record annual maintenance contracts with a visit interval you set. Each due visit can be converted into a job with one tap, and due or overdue customers are shown in the due visits list.",
    keywords: ["amc", "annual maintenance", "recurring", "service visit", "maintenance contract"]
  },
  {
    id: "today-board",
    category: "jobs",
    question: "How can I see who is free or busy today?",
    answer:
      "The today board shows which technicians are free or busy, so you can assign new jobs quickly. Each job also has a full activity timeline of what changed.",
    keywords: ["board", "today", "free technician", "busy", "assign"]
  },

  // Attendance
  {
    id: "gps-tracking",
    category: "attendance",
    question: "Does TeamShastra track my location all day?",
    answer:
      "No. Location is saved at certain moments: check-in, check-out, when you start a job or change its status, when you add a job photo, and when an owner or manager asks for it from the Team map. It is not tracked in the background during the day.",
    keywords: ["gps", "location", "tracking", "track", "all day", "background"]
  },
  {
    id: "check-in-check-out",
    category: "attendance",
    question: "How does check-in and check-out work?",
    answer:
      "Staff check in from the Home screen when the day starts, and check out when it ends. The app shows how long you have been in and asks you to confirm when you check out. If your company turns it on, the app also saves your GPS location and can require a selfie.",
    keywords: ["attendance", "punch", "check in", "checkout", "hazri", "present"]
  },
  {
    id: "office-geofence",
    category: "attendance",
    question: "Can attendance be limited to the office area?",
    answer:
      "Yes. Your company can add office locations and require check-ins within a set distance of the office, for example 200 metres.",
    keywords: ["geofence", "office radius", "distance", "location limit", "office location"]
  },
  {
    id: "attendance-offline",
    category: "attendance",
    question: "Can I check in when there is no internet?",
    answer:
      "Yes. The punch is saved on the phone and syncs when the network returns. You can see that it is waiting to sync.",
    keywords: ["offline attendance", "no internet", "sync", "check in offline"]
  },
  {
    id: "leave-and-holidays",
    category: "attendance",
    question: "How do I mark leave, absent or holiday?",
    answer:
      "Managers and owners can mark leave, absent or holiday for a person, for a full day or a half day (first or second half). Managers can also mark attendance for the whole team on one screen with Present, Absent, Half day, Leave or Holiday.",
    keywords: ["leave", "chutti", "absent", "holiday", "half day", "mark attendance"]
  },
  {
    id: "wrong-punch-fix",
    category: "attendance",
    question: "I forgot to check out. How is it fixed?",
    answer:
      "A manager can add a missed check-in or check-out for the person. Owners can correct a punch's time and notes. A reason is required for every manual change.",
    keywords: ["forgot checkout", "missed punch", "correct time", "galti"]
  },

  // Sales, GST
  {
    id: "gst-invoices",
    category: "sales-gst",
    question: "Does TeamShastra support GST invoices?",
    answer:
      "Yes. Create quotations and GST tax invoices, record payments and pending collections, share PDFs on WhatsApp, and export CA-ready GST workbooks. TeamShastra does not file returns on the GST portal.",
    keywords: ["gst invoice", "tax invoice", "bill", "gst bill", "invoice format"]
  },
  {
    id: "gst-per-document",
    category: "sales-gst",
    question: "Is GST added to every bill automatically?",
    answer:
      "No. GST is switched on for each document you choose. CGST and SGST are used for a sale within the same state, and IGST for a sale to another state. The split is worked out from the place of supply and is shown read-only.",
    keywords: ["cgst", "sgst", "igst", "gst on bill", "place of supply", "intrastate", "interstate"]
  },
  {
    id: "composition-scheme",
    category: "sales-gst",
    question: "Does TeamShastra work for businesses under the GST composition scheme?",
    answer:
      "Yes. Companies registered under the composition scheme never show GST on their bills, even if GST is switched on for a document.",
    keywords: ["composition", "gst composition", "small business gst"]
  },
  {
    id: "gst-reports",
    category: "sales-gst",
    question: "What GST reports can I export?",
    answer:
      "You can export sales, purchase and tax summary reports, GSTR-1, GSTR-3B, GSTR-9 and an HSN-wise summary, based on your actual bills. Export them as a CA-ready Excel file or PDF and share them with your accountant.",
    keywords: ["gstr", "gstr1", "gstr3b", "hsn", "gst report", "excel", "ca export"]
  },
  {
    id: "tds-support",
    category: "sales-gst",
    question: "Does TeamShastra support TDS?",
    answer:
      "Yes. You can set up TDS rates and prepare TDS reports and Form 26Q data for your CA. TeamShastra does not file TDS returns.",
    keywords: ["tds", "26q", "tax deducted", "tds certificate"]
  },
  {
    id: "catalog-and-stock",
    category: "sales-gst",
    question: "Does TeamShastra track stock and inventory?",
    answer:
      "Yes. The catalog tracks products and services with stock levels. Stock moves automatically with sales, purchases, returns and manual adjustments, and a movement ledger shows every change.",
    keywords: ["stock", "inventory", "catalog", "items", "quantity", "stock register"]
  },
  {
    id: "item-codes-barcodes",
    category: "sales-gst",
    question: "Can I add item codes and barcodes to my products?",
    answer:
      "Yes. Each catalog item can have an item code and a barcode. Search finds items by name, code or barcode, and the code and barcode print under the item name on quotations and invoices when they are set.",
    keywords: ["barcode", "item code", "sku", "product code", "code"]
  },
  {
    id: "send-invoice-to-customer",
    category: "sales-gst",
    question: "How do I send an invoice or quotation to my customer?",
    answer:
      "Open the document and tap Send to customer to send the PDF straight to the customer on WhatsApp, using the number saved in their record. Or tap Preview, check the PDF, and tap Share to send it through any app on your phone.",
    keywords: ["send invoice", "whatsapp invoice", "share pdf", "bill bhejna", "pdf share"]
  },
  {
    id: "upi-qr-on-invoice",
    category: "sales-gst",
    question: "Can invoices show a UPI QR code?",
    answer:
      "Yes. When you save your UPI ID in the invoice and quotation format, sales quotations, invoices and debit notes with an amount due print a UPI scan-to-pay QR code.",
    keywords: ["upi", "qr", "scan", "pay", "qr code", "payment qr"]
  },
  {
    id: "quotation-to-invoice",
    category: "sales-gst",
    question: "Can I turn a quotation into an invoice or a job?",
    answer:
      "Yes. A quotation can be converted into a job or into an invoice. The converted quotation stays locked, and the invoice remains editable.",
    keywords: ["quotation", "estimate", "convert", "estimate invoice", "quote to bill"]
  },
  {
    id: "proforma-invoice",
    category: "sales-gst",
    question: "Can I create a proforma invoice?",
    answer:
      "Yes. TeamShastra supports tax invoices, bills of supply and proforma invoices. A proforma is labelled as a proforma on the PDF.",
    keywords: ["proforma", "pro forma", "bill of supply"]
  },
  {
    id: "purchases-supported",
    category: "sales-gst",
    question: "Can I record purchases from suppliers?",
    answer:
      "Yes. You can record purchase bills and purchase orders, and record payments to suppliers. Purchases also move stock automatically.",
    keywords: ["purchase", "supplier", "vendor", "purchase bill", "kharid"]
  },

  // Payroll
  {
    id: "payroll-support",
    category: "payroll",
    question: "Does TeamShastra offer payroll?",
    answer:
      "Yes. Owners set each person's wage as monthly, per day or hourly. Salary is worked out from attendance, paid leave and holidays. You can pay month by month, apply advance cuts, record part payments, and share payslips.",
    keywords: ["payroll", "salary", "wages", "tankhwah", "payslip"]
  },
  {
    id: "payroll-who-sees",
    category: "payroll",
    question: "Who can see payroll?",
    answer:
      "Only the owner can see and manage payroll. Each staff member can open their own paid payslips under My payslips.",
    keywords: ["payroll access", "who sees salary", "owner only", "payslip"]
  },
  {
    id: "salary-advance",
    category: "payroll",
    question: "How are salary advances handled?",
    answer:
      "An advance is recorded when you set up the wage, or during the month. The remaining amount is shown, and it is cut when you pay the salary.",
    keywords: ["advance", "loan", "udhaar", "salary advance"]
  },
  {
    id: "daily-wage-slip",
    category: "payroll",
    question: "Can I give a payment slip to daily-wage workers?",
    answer:
      "Yes. TeamShastra has a Daily Wage Payment Slip for people paid per day.",
    keywords: ["daily wage", "per day", "slip", "dihadi", "majdoor"]
  },

  // Money
  {
    id: "expenses",
    category: "money",
    question: "Can field teams log expenses?",
    answer:
      "Yes. Staff log field expenses such as fuel, parts, travel, tools and office costs, and attach photos of receipts. The owner approves or rejects each expense. A rejected expense reverses the amount spent.",
    keywords: ["expense", "kharcha", "fuel", "receipt", "petrol", "travel"]
  },
  {
    id: "cash-given-to-staff",
    category: "money",
    question: "Can I track cash I give to staff?",
    answer:
      "Yes. Track the cash float you give to each field staff member, top it up, and settle it when it is used up.",
    keywords: ["float", "cash given", "petty cash", "staff cash", "advance cash"]
  },
  {
    id: "bank-accounts",
    category: "money",
    question: "Can I add my bank accounts?",
    answer:
      "Yes. Owners and managers can keep a list of bank accounts. A built-in Cash account always exists. Customer and supplier payments can be recorded into a specific account, and a bank account cannot go below zero.",
    keywords: ["bank", "account", "cash account", "balance", "passbook"]
  },
  {
    id: "bank-and-cash-report",
    category: "money",
    question: "How do I see total money held and money in and out?",
    answer:
      "The Bank & Cash view shows total funds held, which is bank, office cash and staff-held cash, with each amount counted once. It also shows money in and money out for a period you choose. Transfers and manual corrections are listed separately.",
    keywords: ["total funds", "cash flow", "money in out", "balance", "cash report"]
  },

  // Team
  {
    id: "roles",
    category: "team",
    question: "Who can see what: owner, manager or technician?",
    answer:
      "Owners see and manage everything: jobs, team, money, payroll, settings, reports, and data import and export. Managers handle day-to-day jobs, the team, attendance review, and sales and GST if that module is on, but not payroll or company settings. Technicians see and manage only their own jobs, attendance, expenses, comments and photos.",
    keywords: ["roles", "permissions", "owner", "manager", "technician", "access", "rights"]
  },
  {
    id: "add-team-members",
    category: "team",
    question: "How do I add technicians and managers?",
    answer:
      "Add each person with their mobile number, and optionally their designation and role. They receive an invite to join. You can deactivate, reactivate or remove a team member at any time.",
    keywords: ["add technician", "invite", "team member", "staff add", "employee add"]
  },
  {
    id: "team-location-map",
    category: "team",
    question: "Can managers see where the team is?",
    answer:
      "The team map shows pins from check-ins, when a job is started, and job photos. TeamShastra does not track people continuously in the background.",
    keywords: ["map", "location", "where is team", "live location", "team location"]
  },
  {
    id: "notifications",
    category: "team",
    question: "Do team members get notifications?",
    answer:
      "Yes. Push notifications tell people about new jobs, status changes, comments and company announcements. Tapping a notification opens the job. Each person can set their own notification preferences.",
    keywords: ["notification", "alert", "push", "bell", "reminder"]
  },

  // Customers
  {
    id: "customer-portal",
    category: "customers",
    question: "Can my customers log in and see their jobs?",
    answer:
      "Yes. Open Parties, choose the customer, tap Portal access, and tap Invite. The customer signs in separately and sees only the jobs you have shared, plus photos and comments marked as visible to the customer. They can comment back.",
    keywords: ["customer portal", "customer login", "customer app", "share job", "client login"]
  },
  {
    id: "customer-records",
    category: "customers",
    question: "What details can I save for a customer?",
    answer:
      "You can save the name, phone, email, address (with a map pin), notes, GSTIN, opening balance, next visit date and whether the customer is active. You can also import names and phone numbers from your phone contacts on Android.",
    keywords: ["customer details", "party", "address", "gstin", "contacts", "customer add"]
  },
  {
    id: "due-visits",
    category: "customers",
    question: "How do I know which customers are due for a visit?",
    answer:
      "The due visits list shows customers who are overdue for a visit, or due in the next 7 days. From there you can open the customer or create a new job.",
    keywords: ["due", "overdue", "next visit", "reminder visit", "service due"]
  },

  // Data
  {
    id: "data-import",
    category: "data",
    question: "How do I import my data?",
    answer:
      "Owners can import Vyapar Excel (.xlsx) or CSV exports from Settings, Data Import. Import in this order: items, stock, parties, expenses, sales, purchases and then notes and quotations. You get a preview before anything is saved, and importing the same file again skips duplicates.",
    keywords: ["import", "excel", "csv", "data upload", "vyapar data", "xlsx"]
  },
  {
    id: "export-data",
    category: "data",
    question: "Can I download my company's data?",
    answer:
      "Yes. Owners can download company records as CSV files from Settings. Photo and voice storage can be cleaned up from Settings as well.",
    keywords: ["export", "download data", "csv", "backup", "records"]
  },
  {
    id: "reports",
    category: "data",
    question: "What reports does TeamShastra have?",
    answer:
      "The Reports hub has an overview, plus sections for Sales and GST, Bank and Cash, Employees and Payroll, Expenses, and Jobs and AMC. Each figure opens its rows. Managers and owners can also see a team performance scorecard. Technicians can see their own performance.",
    keywords: ["reports", "dashboard", "analytics", "summary", "performance"]
  },
  {
    id: "app-languages",
    category: "data",
    question: "Is TeamShastra available in Hindi and other Indian languages?",
    answer:
      "Yes. The app is available in English, Hindi, Gujarati, Marathi and Bengali. You choose the language when you create the company.",
    keywords: ["hindi", "gujarati", "marathi", "bengali", "language", "bhasha", "hindi app"]
  },

  // App access
  {
    id: "android-app",
    category: "app-access",
    question: "Is there an Android app?",
    answer:
      "Yes. The Android app is on Google Play. You can also use the same workspace on the web at app.teamshastra.com.",
    keywords: ["android", "play store", "google play", "download", "apk"]
  },
  {
    id: "iphone-app",
    category: "app-access",
    question: "Is there an iPhone app? Does it work on iOS?",
    answer:
      "There is no iPhone app on the App Store. TeamShastra still works fully on iPhone and iPad through the web app. Open app.teamshastra.com in Safari, tap Share, then tap Add to Home Screen. It then opens from its own icon, like an app.",
    keywords: ["iphone", "ios", "apple", "app store", "ipad", "safari", "home screen"]
  },
  {
    id: "how-to-sign-up",
    category: "app-access",
    question: "How do I get started?",
    answer:
      "Download the Android app from Google Play, or go to app.teamshastra.com/signup to create a company workspace on the web. The company admin sets up the workspace, then invites technicians and managers to join.",
    keywords: ["sign up", "signup", "register", "start", "create account", "naya account"]
  },
  {
    id: "forgot-password",
    category: "app-access",
    question: "I forgot my password. What do I do?",
    answer:
      "Use Forgot password on the login screen. The reset email has a button, a copyable link and a code. You can reset it even when you are logged out.",
    keywords: ["password", "forgot password", "reset", "login problem", "password bhool"]
  },

  // Privacy
  {
    id: "data-security",
    category: "privacy",
    question: "Is my company's data secure?",
    answer:
      "TeamShastra is operated by Shri CCTV And Home Automation Services. Each company's data is kept separate from other companies, and staff and customer logins are kept apart. The full details of what is collected and how it is used are in the Privacy Policy.",
    keywords: ["secure", "security", "privacy", "data safe", "safe", "data protection"]
  },
  {
    id: "delete-account",
    category: "privacy",
    question: "How do I delete my account?",
    answer:
      "Email care@teamshastra.com with the subject Account Deletion Request, or use Settings, App info, Account deletion in the app. Owners and admins can deactivate team members from the Team tab. We confirm your request and acknowledge it within 7 days, and complete eligible deletions within 30 days.",
    keywords: ["delete account", "remove account", "close account", "account deletion", "data delete"]
  },

  // Support
  {
    id: "contact-support",
    category: "support",
    question: "How do I contact TeamShastra support?",
    answer:
      "Email care@teamshastra.com, or call or WhatsApp +91 76970 12040. Support hours are Monday to Saturday, 10 AM to 7 PM. Customers can also use the in-app chat, where a person or the support assistant replies in the thread.",
    keywords: ["support", "help", "contact", "phone", "whatsapp", "number", "email", "callback"]
  },
  {
    id: "support-callback",
    category: "support",
    question: "Can someone call me back?",
    answer:
      "Yes. In the in-app chat, share your mobile number and tap Request a callback. Our team calls back during support hours.",
    keywords: ["callback", "call back", "phone call", "call me"]
  },
  {
    id: "feature-locked",
    category: "support",
    question: "A feature is locked for me. Why?",
    answer:
      "Some features, such as job photos and GPS check-in, are part of the Growth plan. Check the pricing page for the current list. The company owner can upgrade the plan by emailing care@teamshastra.com or calling or WhatsApp +91 76970 12040.",
    keywords: ["locked", "not available", "upgrade needed", "not showing", "feature missing"]
  },
  {
    id: "invoice-problem",
    category: "support",
    question: "I have a problem with an invoice, quotation or bill. What should I tell support?",
    answer:
      "Tell us what happens: an error message, a wrong amount, the document won't save, or the PDF won't share. Also tell us whether you use the Android app or the web app.",
    keywords: ["invoice error", "bill problem", "wrong amount", "pdf not sharing", "not saving"]
  }
];
