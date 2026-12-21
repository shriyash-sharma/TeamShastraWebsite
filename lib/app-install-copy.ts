import { localeOfPath } from "@/lib/i18n/locales";

export type AppInstallCopy = {
  headline: string;
  benefit: string;
  cta: string;
};

export type AppInstallKind = "tool" | "help" | "blog" | "content" | "skip";

const PLAY_CTA = "Install App";
const PLAY_CTA_HI = "ऐप इंस्टॉल करें";

function line(benefit: string, cta = PLAY_CTA): AppInstallCopy {
  return { headline: benefit, benefit, cta };
}

const cityNames: Record<string, string> = {
  mumbai: "Mumbai",
  delhi: "Delhi",
  pune: "Pune",
  bengaluru: "Bengaluru",
  hyderabad: "Hyderabad",
  chennai: "Chennai",
  kolkata: "Kolkata",
  ahmedabad: "Ahmedabad",
  surat: "Surat",
  jaipur: "Jaipur",
  lucknow: "Lucknow",
  coimbatore: "Coimbatore",
  vadodara: "Vadodara",
  indore: "Indore"
};

const cityCopy = Object.fromEntries(
  Object.entries(cityNames).map(([slug, name]) => [
    `/field-service-management-${slug}`,
    line(`Manage your ${name} field team, jobs, attendance & GST billing offline in TeamShastra.`)
  ])
) as Record<string, AppInstallCopy>;

/** Unique install pitch for every public English and Hindi URL. */
export const appInstallCopyByPath: Readonly<Record<string, AppInstallCopy>> = {
  "/": line("Run field jobs, GPS attendance, payroll & GST bills in one offline app."),
  "/features": line("Explore all 26 field-service, attendance, payroll & GST tools in one app."),
  "/solutions": line("Find the exact field workflow for your trade. Start free on Android."),
  "/locations": line("Built for Indian contractors across every metro & Tier-2/3 city."),
  "/industries": line("Tailored job & AMC workflows for 10+ Indian service trades."),
  "/pricing": line("Start free on the Starter plan. Upgrade to Growth when your team needs it."),
  "/faq": line("Still have questions? Start free on Starter, or try Growth free for 30 days."),
  "/blog": line("Turn these guides into action. Automate jobs, staff & GST in TeamShastra."),
  "/about": line("Built for Indian field contractors. Offline-first & available in 5 languages."),
  "/contact": line("Message us or test the full TeamShastra app free on Google Play."),
  "/tools": line("Love our free tools? Save clients & automate reminders inside the app."),
  "/help": line("Follow these step-by-step guides faster inside the TeamShastra Android app."),
  "/compare": line("See why contractors switch to TeamShastra for jobs, payroll & GST in one."),
  "/vyapar-alternative": line("Import Vyapar items & parties in 1 click, plus get jobs, AMCs & attendance."),

  "/features/job-work-order-management": line("Assign work orders, track status & collect site photos in one app."),
  "/features/technician-dispatch-today-board": line("See every technician's today schedule & pending jobs at a glance."),
  "/features/service-report-pdf": line("Generate branded service report PDFs with before/after photos on-site."),
  "/features/job-alerts-notifications": line("Send instant job & status alerts to technicians and customers."),
  "/features/gps-attendance-app": line("Verify field check-ins with punch-time GPS selfies, with no battery drain."),
  "/features/leave-management": line("Approve staff leaves & sync them directly with monthly payroll."),
  "/features/team-location-map": line("View punch-in locations on a map without invasive live tracking."),
  "/features/roles-permissions": line("Give Owner, Manager & Technician exact access. Keep finances private."),
  "/features/staff-salary-payroll": line("Auto-calculate monthly salaries from attendance in 1 tap."),
  "/features/salary-advance-payslip": line("Track staff advances & share clean salary slips on WhatsApp."),
  "/features/gst-billing-invoice": line("Create GST tax invoices on-site and share PDFs on WhatsApp."),
  "/features/quotation-estimate-app": line("Send professional job estimates in 30 seconds & convert to bills."),
  "/features/gst-reports-ca-export": line("Export CA-ready GSTR sales & purchase reports in 1 click."),
  "/features/tds-form-26q": line("Prepare clean Form 26Q TDS deduction summaries for your CA."),
  "/features/inventory-stock-management": line("Track spare parts stock & material usage across every job."),
  "/features/purchase-bills-supplier-management": line("Log supplier bills, part costs & vendor dues from your phone."),
  "/features/field-expense-tracking": line("Record technician travel & site expenses with receipt photos."),
  "/features/staff-cash-bank-accounts": line("Track cash-in-hand, petty cash & bank balances in real time."),
  "/features/amc-contract-management": line("Never miss an AMC visit or renewal. Get automatic reminders."),
  "/features/customer-management": line("Keep full client history, sites, equipment & dues in one place."),
  "/features/customer-portal": line("Let clients view job history, service reports & invoices anytime."),
  "/features/business-reports-dashboard": line("Check job-wise profit, pending dues & team output daily."),
  "/features/hindi-multi-language-app": line("Use the full app in Hindi, English, Gujarati, Marathi or Bengali."),
  "/features/vyapar-data-import": line("Move from Vyapar in minutes. Import your catalog, parties & bills."),
  "/features/multi-company-management": line("Manage multiple branches or firms from a single login."),
  "/features/offline-field-service-app": line("Log jobs, photos & attendance without internet. Auto-syncs later."),

  "/industries/cctv-installer-software": line("Send CCTV service reports with camera photos & automate AMC renewals."),
  "/industries/ro-water-purifier-service-software": line("Track RO filter-change dates, AMC renewals & technician visits."),
  "/industries/pest-control-service-software": line("Schedule recurring pest control treatments & log service proof on-site."),
  "/industries/appliance-repair-service-software": line("Assign appliance repair calls, track spare parts & send GST bills."),
  "/industries/it-networking-amc-software": line("Manage IT AMC contracts, SLA visits & client hardware history."),
  "/industries/fire-safety-service-software": line("Track mandatory fire-safety inspections, refills & compliance PDFs."),
  "/industries/lift-elevator-maintenance-software": line("Log monthly lift maintenance checklists, photo proof & AMC dues."),
  "/industries/home-automation-installer-software": line("Manage smart-home site installations, warranties & technician tasks."),
  "/industries/cleaning-housekeeping-service-software": line("Verify housekeeping check-ins via GPS & run daily-wage payroll."),
  "/industries/inverter-battery-ups-service-software": line("Track inverter/UPS warranties, battery replacements & AMC visits."),

  "/field-service-management-software-india": line("All-in-one Indian FSM app for jobs, attendance, payroll & GST."),
  "/gst-invoicing-software-india": line("Send GST invoices on WhatsApp & export CA-ready reports."),
  "/field-expense-software-india": line("Control field travel & site expenses with photo receipts."),
  "/attendance-management-software-india": line("Punch-time GPS selfie attendance built for mobile field teams."),
  "/technician-management-software": line("Assign jobs, track parts & calculate technician wages easily."),
  "/field-employee-tracking": line("Verify site visits with punch-time GPS. No constant battery drain."),
  "/digital-work-orders": line("Ditch paper job cards. Assign & close digital work orders fast."),
  "/service-report-software": line("Share client-ready PDF service reports with site photos on WhatsApp."),
  "/facility-management-software": line("Manage recurring site maintenance, staff shifts & AMC billing."),
  "/maintenance-management-software": line("Schedule preventive maintenance & track technician completion."),
  "/hvac-service-management": line("Run AC/HVAC repair jobs, gas-refill AMCs & GST billing in one app."),
  "/solar-installation-workforce-software": line("Track solar site installations, field crews & project expenses."),
  "/electrician-workforce-management": line("Assign electrical jobs, log materials & send estimates on-site."),
  "/plumbing-service-software": line("Dispatch plumbers faster, track parts & collect UPI/GST payments."),
  "/free-quotation-maker": line("Turn quick estimates into work orders & GST bills inside the app."),

  ...cityCopy,

  "/tools/salary-slip-generator": line("Save this employee & auto-generate monthly payslips in the app."),
  "/tools/gst-invoice-generator": line("Save this client & send GST invoices on WhatsApp in 10 seconds."),
  "/tools/bill-generator": line("Store bills, track pending payments & send WhatsApp reminders."),
  "/tools/quotation-generator": line("Convert quotes into jobs & GST invoices in 1 tap inside the app."),
  "/tools/delivery-challan-generator": line("Track dispatched materials & convert challans to bills in-app."),
  "/tools/purchase-order-generator": line("Manage supplier POs & auto-update spare parts stock in TeamShastra."),
  "/tools/payment-receipt-generator": line("Log customer payments & track party-wise ledgers automatically."),
  "/tools/rent-receipt-generator": line("Keep all business & staff expense receipts organized in one app."),
  "/tools/job-card-generator": line("Assign digital job cards directly to your technician's phone."),
  "/tools/service-report-generator": line("Attach before/after site photos & send PDF reports on WhatsApp."),
  "/tools/warranty-card-generator": line("Track product warranties & get automatic AMC renewal alerts."),
  "/tools/amc-contract-generator": line("Schedule all AMC visits & renewal reminders automatically in-app."),
  "/tools/visiting-card-generator": line("Put your brand on every WhatsApp quote, bill & service report."),
  "/tools/letterhead-generator": line("Send branded documents, quotes & bills straight from your phone."),
  "/tools/salary-calculator-per-day": line("Auto-calculate daily wages from GPS attendance in TeamShastra."),
  "/tools/overtime-calculator": line("Track technician overtime hours & add them to payroll automatically."),
  "/tools/ctc-to-in-hand-salary-calculator": line("Run full monthly staff payroll & deductions in 1 tap."),
  "/tools/pf-esi-calculator": line("Keep staff salary, deductions & payslips ready for compliance."),
  "/tools/gratuity-calculator": line("Maintain complete staff tenure & payroll records in one place."),
  "/tools/bonus-calculator": line("Track festival bonuses & staff advances alongside monthly salaries."),
  "/tools/leave-encashment-calculator": line("Track paid leaves & auto-adjust monthly payroll in the app."),
  "/tools/offer-letter-generator": line("Onboard new technicians & manage their attendance from Day 1."),
  "/tools/appointment-letter-generator": line("Store staff profiles, roles & salary terms inside TeamShastra."),
  "/tools/experience-letter-generator": line("Keep full technician work & attendance history in one place."),
  "/tools/relieving-letter-generator": line("Manage staff exits, final settlements & advance recovery cleanly."),
  "/tools/attendance-sheet-generator": line("Replace manual sheets with punch-time GPS selfie attendance."),
  "/tools/gst-calculator": line("Auto-calculate CGST/SGST/IGST on every quote & invoice in-app."),
  "/tools/amount-in-words-converter": line("Generate error-free GST invoices with auto-filled totals."),
  "/tools/gstin-validator": line("Save verified client GSTINs & reuse them on every invoice."),
  "/tools/gst-due-date-calendar": line("Export CA-ready GST reports anytime. Never miss a filing date."),
  "/tools/profit-margin-calculator": line("Track real job-wise profit after parts, travel & labor costs."),
  "/tools/break-even-calculator": line("Monitor monthly expenses, job revenue & cash flow in real time."),
  "/tools/business-loan-emi-calculator": line("Keep clean billing & cash books ready for business loans."),
  "/tools/amc-price-calculator": line("Price AMCs profitably & automate visit reminders in TeamShastra."),
  "/tools/service-charge-calculator": line("Save standard service rates so technicians quote accurately."),
  "/tools/upi-qr-code-generator": line("Embed UPI payment links on every WhatsApp invoice for faster pay."),
  "/tools/google-review-qr-code-generator": line("Delight clients with instant PDF service reports to earn 5-star reviews."),
  "/tools/whatsapp-link-generator": line("Send quotes, job updates & payment reminders straight to WhatsApp."),
  "/tools/payment-reminder-message-templates": line("Track overdue bills & send 1-tap WhatsApp payment reminders."),
  "/tools/business-name-generator": line("Launch your service brand with branded quotes, bills & job reports."),

  "/compare/teamshastra-vs-khatabook": line("Go beyond udhaar. Run jobs, GPS attendance, payroll & GST in one app."),
  "/compare/teamshastra-vs-mybillbook": line("Get full field job dispatch & staff payroll alongside GST billing."),
  "/compare/teamshastra-vs-zoho-fsm": line("Offline-first, Hindi-ready & starts free. Built for Indian SMBs."),

  "/blog/staff-salary-calculation-per-day": line("Auto-calculate daily wages from GPS attendance in TeamShastra."),
  "/blog/salary-slip-format": line("Generate & share clean staff salary slips on WhatsApp in 1 tap."),
  "/blog/overtime-calculation-for-staff": line("Track field overtime & sync it directly into monthly payroll."),
  "/blog/salary-advance-rules-for-employers": line("Log staff advances & auto-deduct them on payday in-app."),
  "/blog/gst-invoice-format-for-service-business": line("Send compliant GST service invoices on WhatsApp in 30 seconds."),
  "/blog/bill-of-supply-vs-tax-invoice": line("Create both Tax Invoices & Bills of Supply easily in TeamShastra."),
  "/blog/gstr-1-vs-gstr-3b": line("Export CA-ready GSTR sales & purchase summaries in 1 click."),
  "/blog/amc-contract-format": line("Digitize AMC contracts & get automatic visit and renewal alerts."),
  "/blog/stop-fake-attendance-field-staff": line("Prevent proxy check-ins with punch-time GPS & selfie verification."),
  "/blog/start-cctv-installation-business": line("Manage CCTV installations, camera photos & AMCs from Day 1."),
  "/blog/start-ac-service-business": line("Dispatch AC technicians, track gas/parts & bill clients on-site."),
  "/blog/ro-service-business-guide": line("Automate RO filter-change reminders & AMC renewals in one app."),
  "/blog/gst-registration-for-service-business": line("Keep your GST billing, HSN/SAC codes & CA exports organized."),
  "/blog/collect-payments-faster-service-business": line("Send WhatsApp invoices with instant payment links to get paid faster."),
  "/blog/job-wise-profit-calculation": line("See exact profit per job after spare parts, travel & labor."),
  "/blog/manage-business-expenses": line("Track field travel, site cash & supplier bills in real time."),
  "/blog/pf-esi-rules-for-small-business": line("Keep staff attendance, salary & deduction records audit-ready."),
  "/blog/manage-field-team-efficiently": line("See today's technician schedule & job progress on one board."),
  "/blog/hire-technicians-india": line("Onboard new technicians fast with clear daily job checklists."),
  "/blog/retain-good-employees-small-business": line("Pay accurate salaries on time without invasive live GPS tracking."),
  "/blog/train-new-technicians": line("Standardize service quality with photo-proof job checklists."),
  "/blog/how-to-price-amc-contract": line("Track AMC visit costs & renewals so every contract stays profitable."),
  "/blog/handle-more-service-calls-per-day": line("Dispatch the nearest free technician & close more daily calls."),
  "/blog/spare-parts-stock-management": line("Track spare parts issued to technicians & prevent stock loss."),
  "/blog/start-electrical-contracting-business": line("Manage electrical site jobs, staff wages & GST bills in one app."),
  "/blog/start-appliance-repair-business": line("Run repair tickets, parts inventory & WhatsApp billing smoothly."),
  "/blog/get-more-customers-for-service-business": line("Impress clients with branded PDF quotes & photo service reports."),
  "/blog/get-google-reviews-service-business": line("Win more 5-star reviews by sharing instant WhatsApp job reports."),
  "/blog/service-report-format": line("Send branded PDF service reports with before/after photos on-site."),
  "/blog/job-card-format": line("Replace paper job cards with mobile work orders in TeamShastra."),
  "/blog/quotation-format-for-service-jobs": line("Send clean service quotes on WhatsApp & convert to bills in 1 tap."),
  "/blog/compliance-calendar-small-business": line("Keep GST & TDS Form 26Q reports ready for your CA anytime."),
  "/blog/how-to-price-a-service-job": line("Log parts, labor & travel per job so you never underprice."),
  "/blog/gst-on-unpaid-invoices": line("Track unpaid GST bills & send automated payment reminders."),
  "/blog/reduce-missed-visits-service-business": line("Never miss a scheduled visit or AMC with automated alerts."),
  "/blog/delegate-work-to-office-staff": line("Let managers dispatch jobs while you control owner-only finances."),

  "/help/getting-started-with-teamshastra": line("Ready to set up your company? Open or install TeamShastra on Android."),
  "/help/manage-jobs-and-work-orders": line("Try creating your first work order in the TeamShastra app."),
  "/help/attendance-check-in-check-out": line("Test punch-time GPS attendance with your team in the app."),
  "/help/quotations-invoices-and-catalog": line("Add your service items once & create quotes in seconds in-app."),
  "/help/send-invoice-quotation-to-customer": line("Share your first PDF bill on WhatsApp directly from the app."),
  "/help/gst-and-tds-on-bills": line("Generate GST bills & CA-ready TDS summaries inside TeamShastra."),
  "/help/payroll-salary-and-payslips": line("Run your first attendance-based payroll in the TeamShastra app."),
  "/help/expenses-cash-and-bank-accounts": line("Log field expenses & staff cash balances on the go in the app."),
  "/help/add-team-and-manage-roles": line("Invite your technicians & set Manager permissions in 1 minute."),
  "/help/customer-portal-and-parties": line("Add your clients & share their service history via the app."),
  "/help/import-data-from-vyapar": line("Import your Vyapar items & parties right inside the TeamShastra app."),
  "/help/reports-and-dashboard": line("View live job profit & pending dues on your mobile dashboard."),
  "/help/amc-contracts-and-recurring-visits": line("Set up your first AMC schedule & reminders in the app."),
  "/help/purchases-and-suppliers": line("Record supplier bills & update stock automatically in-app."),
  "/help/settings-company-profile-and-branding": line("Upload your logo & GSTIN once for all app PDFs."),
  "/help/work-offline-and-use-the-web-app": line("Install the Android app for full offline field access."),

  "/hi": line("जॉब्स, GPS हाज़िरी, सैलरी और GST बिल — सब कुछ एक ऑफलाइन ऐप में।", PLAY_CTA_HI),
  "/hi/features/gps-attendance-app": line("बिना लाइव ट्रैकिंग के पंच-टाइम GPS से स्टाफ की सही हाज़िरी लगाएं।", PLAY_CTA_HI),
  "/hi/features/staff-salary-payroll": line("हाज़िरी से अपने आप सैलरी जोड़ें और 1 क्लिक में पे-स्लिप भेजें।", PLAY_CTA_HI),
  "/hi/features/salary-advance-payslip": line("स्टाफ का एडवांस हिसाब रखें और WhatsApp पर सैलरी स्लिप भेजें।", PLAY_CTA_HI),
  "/hi/features/gst-billing-invoice": line("साइट से ही GST बिल बनाएं और तुरंत WhatsApp पर शेयर करें।", PLAY_CTA_HI),
  "/hi/features/quotation-estimate-app": line("30 सेकंड में प्रोफेशनल कोटेशन भेजें और जॉब में बदलें।", PLAY_CTA_HI),
  "/hi/features/job-work-order-management": line("टेक्नीशियन को काम सौंपें, फोटो प्रूफ लें और जॉब स्टेटस ट्रैक करें।", PLAY_CTA_HI),
  "/hi/features/amc-contract-management": line("कोई भी AMC विज़िट या रिन्यूअल न चूकें — ऑटोमैटिक रिमाइंडर पाएं।", PLAY_CTA_HI),
  "/hi/features/field-expense-tracking": line("टेक्नीशियन के आने-जाने और साइट खर्च का हिसाब रसीद फोटो के साथ रखें।", PLAY_CTA_HI),
  "/hi/features/hindi-multi-language-app": line("पूरा ऐप अपनी भाषा हिंदी में चलाएं — अभी फ्री डाउनलोड करें।", PLAY_CTA_HI),
  "/hi/industries/cctv-installer-software": line("CCTV जॉब फोटो, AMC रिमाइंडर और GST बिल एक ही ऐप में।", PLAY_CTA_HI),
  "/hi/industries/ro-water-purifier-service-software": line("RO फ़िल्टर चेंज डेट, AMC रिन्यूअल और टेक्नीशियन विज़िट ट्रैक करें।", PLAY_CTA_HI),
  "/hi/industries/appliance-repair-service-software": line("AC और होम अप्लायंस रिपेयर जॉब्स, स्पेयर पार्ट्स और बिलिंग संभालें।", PLAY_CTA_HI),
  "/hi/hvac-service-management": line("AC/HVAC सर्विस, गैस रिफिल AMC और GST बिलिंग एक ऐप से चलाएं।", PLAY_CTA_HI)
};

const SKIP_PATHS = new Set(["/get", "/privacy", "/privacy-policy", "/terms", "/cookies", "/account-deletion"]);

const fallbackCopy = line("Run field jobs, GPS attendance, payroll & GST bills in one offline app.");

export function normalizeInstallPath(pathname: string): string {
  if (!pathname) return "/";
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function appInstallKind(pathname: string): AppInstallKind {
  const path = normalizeInstallPath(pathname);
  if (SKIP_PATHS.has(path)) return "skip";
  if (path.startsWith("/tools/") && path !== "/tools") return "tool";
  if (path.startsWith("/help/") && path !== "/help") return "help";
  if (path.startsWith("/blog/") && path !== "/blog") return "blog";
  return "content";
}

export function appInstallCopyForPath(pathname: string): AppInstallCopy {
  const path = normalizeInstallPath(pathname);
  return appInstallCopyByPath[path] ?? (localeOfPath(path) === "hi" ? line(fallbackCopy.benefit, PLAY_CTA_HI) : fallbackCopy);
}

export function appInstallDismissLabel(pathname: string): string {
  return localeOfPath(normalizeInstallPath(pathname)) === "hi" ? "इंस्टॉल संदेश बंद करें" : "Dismiss install prompt";
}
