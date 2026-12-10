import type { Guide } from "../types";

const published = "2026-12-10";

export const additionGuides: Guide[] = [
  {
    slug: "quotation-format-for-service-jobs",
    category: "templates",
    title: "Quotation Format for Service Jobs, Free Sample | TeamShastra",
    metaDescription:
      "Quotation format for electricians, CCTV installers and AC technicians: what to write, a blank template, a filled sample and a free quotation maker to try.",
    h1: "Quotation format for service jobs: what to write so the customer says yes",
    primaryKeyword: "quotation format for service jobs",
    secondaryKeywords: ["quotation format for electrician", "quotation sample for CCTV installation", "free quotation maker"],
    datePublished: published,
    dateModified: published,
    summary:
      "A good quotation names the customer and the site, lists every item with quantity, rate and GST, states what is not included, gives a validity date and says how much advance you need. One or two pages is enough. Below is a blank format, a filled sample for a CCTV job and a few habits that help a quote get approved faster.",
    sections: [
      {
        id: "what-it-is",
        heading: "What a quotation does for a service business",
        paragraphs: [
          "A quotation is your price, in writing, before any work starts. The customer uses it to compare you with two or three other vendors. Your technician uses it later to remember what was promised.",
          "A weak quote causes trouble on the day of the job. The customer says the cable was supposed to be included. You say it wasn't. Nobody has a paper that settles it. A clear quote prevents that fight."
        ]
      },
      {
        id: "what-to-include",
        heading: "What to put in a quotation",
        list: [
          "Your business name, phone number, address and GSTIN if you have one",
          "Quotation number and date",
          "Customer name, site address and contact person",
          "A short line on the work, such as \"Supply and installation of 4 CCTV cameras\"",
          "A table of items with description, quantity, rate, GST rate and amount",
          "Labour or installation charges, shown on their own line",
          "Subtotal, GST and the final total",
          "What is not included, such as civil work, electrical points or a new power supply",
          "Validity, for example \"valid for 15 days\"",
          "Payment terms, such as the advance and the balance after completion",
          "Warranty, in plain words",
          "Your signature, or a name the customer can call"
        ]
      },
      {
        id: "blank-format",
        heading: "A blank quotation format you can copy",
        paragraphs: ["Paste this into a document or a spreadsheet. Add or remove item rows to suit your trade."],
        table: {
          caption: "Blank quotation format",
          head: ["Sr", "Item and description", "Qty", "Rate", "GST %", "Amount"],
          rows: [
            ["1", "", "", "", "", ""],
            ["2", "", "", "", "", ""],
            ["3", "", "", "", "", ""],
            ["4", "Installation and labour", "", "", "", ""],
            ["", "Subtotal, GST and total", "", "", "", ""]
          ]
        },
        after: ["Under the table, add three short blocks: what is not included, how long the quote is valid, and the payment terms."]
      },
      {
        id: "sample",
        heading: "A filled sample for a small CCTV job",
        paragraphs: ["This is an invented example to show the level of detail that works. The customer, brand and rates are made up."],
        table: {
          caption: "Sample quotation for a shop CCTV installation (all details are invented)",
          head: ["Sr", "Item", "Qty", "Rate", "Amount"],
          rows: [
            ["1", "2 MP dome camera", "4", "₹1,800", "₹7,200"],
            ["2", "4 channel recorder with 1 TB hard disk", "1", "₹6,500", "₹6,500"],
            ["3", "Cable, connectors and power supply", "1 lot", "₹2,800", "₹2,800"],
            ["4", "Installation and setting up mobile viewing", "1", "₹3,000", "₹3,000"],
            ["", "Subtotal", "", "", "₹19,500"],
            ["", "GST at 18%", "", "", "₹3,510"],
            ["", "Total", "", "", "₹23,010"]
          ]
        },
        after: [
          "Under it, the sample says: not included are wall chasing and any extra power points. Valid for 15 days. Advance of 50% to start, the rest on completion. One year warranty on the recorder and cameras."
        ]
      },
      {
        id: "get-it-approved",
        heading: "Small habits that get a quote approved",
        paragraphs: [
          "Send the quote the same day as the site visit. Someone who got your number at five in the evening rarely waits for a rival's quote that arrives on Monday.",
          "Show labour as its own line. Customers trust a price they can read. If you hide labour inside the item rates, they start asking for a discount on everything.",
          "Call after two days. Many quotes are not rejected. They are just forgotten. One polite call, asking if they have any question, wins more jobs than a lower price."
        ]
      },
      {
        id: "excel-or-app",
        heading: "Excel, Word or an app?",
        table: {
          caption: "Where to make your quotations",
          head: ["Point", "Word or Excel", "Quotation app"],
          rows: [
            ["Cost to start", "Nothing", "Some apps give a free trial"],
            ["Finding an old quote", "Search through file names", "Search by customer"],
            ["After the customer says yes", "Type everything again into a bill", "Convert the quote into an invoice or a job"],
            ["GST calculation", "You set the formulas", "Tax comes from each item"],
            ["Sending", "Save as PDF, attach on WhatsApp", "Share the PDF from the same screen"]
          ]
        },
        after: [
          "A file works while you send five quotes a month. Once you send five a week, the retyping and the lost files start costing real time."
        ]
      }
    ],
    helps:
      "The quotation maker in TeamShastra is built for service work. Choose the customer, add items from your catalog and send a neat PDF on WhatsApp. After a yes, the same quote becomes a job or a GST invoice without retyping. New companies get 30 days of the Growth plan free, so you can try it on real quotes first.",
    faqs: [
      {
        question: "What is the format of a quotation?",
        answer:
          "It starts with your details and the customer's details, then a table of items with quantity, rate, GST and amount, then the total. Below the table go the exclusions, the validity date and the payment terms."
      },
      {
        question: "How do I make a quotation for an electrician or CCTV job?",
        answer:
          "List each material with its own rate, put labour on a separate line, add GST, and state what you will not do, such as wall repair or new power points. Mention how long the price stays valid."
      },
      {
        question: "Is a quotation the same as an estimate?",
        answer:
          "Most customers use the two words in the same way. Some people mean an estimate to be a rough figure and a quotation to be a firm price. Write on the page which one you mean."
      },
      {
        question: "Is a quotation legally binding?",
        answer:
          "A written quote that the customer accepts can be treated as an offer you agreed to, so don't quote a price you cannot keep. For a high value contract, ask a lawyer to check your terms."
      },
      {
        question: "Is there a free quotation maker for service businesses?",
        answer:
          "Yes. TeamShastra gives every new company 30 days free and has a quotation maker with GST and PDF sharing. See the free quotation maker page for details."
      }
    ],
    sources: [],
    sourcesChecked: published,
    legal: false,
    relatedFeatures: ["quotation-estimate-app", "gst-billing-invoice"],
    relatedIndustries: ["cctv-installer-software"],
    relatedSolutions: ["free-quotation-maker"],
    relatedGuides: ["gst-invoice-format-for-service-business", "job-wise-profit-calculation", "how-to-price-a-service-job"]
  },
  {
    slug: "compliance-calendar-small-business",
    category: "money",
    title: "GST, TDS, PF, ESI Due Dates Calendar | TeamShastra",
    metaDescription:
      "A simple monthly calendar of GST, TDS, PF and ESI due dates for a small service business, with the usual dates, who does what, and how to avoid late fees.",
    h1: "GST, TDS, PF and ESI due dates: a monthly calendar for small service businesses",
    primaryKeyword: "GST TDS PF ESI due dates",
    secondaryKeywords: ["compliance calendar for small business", "monthly GST due dates", "PF ESI due date"],
    datePublished: published,
    dateModified: published,
    summary:
      "Most small businesses have a few dates that come back every month: GST returns, TDS deposit, PF and ESI payment. Put them in one calendar, give each a person, and send papers to your CA early in the month. The dates below are the usual ones. The government can change them, so check the official portal before you rely on a date.",
    legal: true,
    disclaimerNote:
      "The dates in the table are the commonly followed ones and may change by notification or for your registration type. Confirm with your CA.",
    sections: [
      {
        id: "why-calendar",
        heading: "Why one calendar is better than remembering",
        paragraphs: [
          "Missing a due date rarely means a big fine on day one. It means a late fee, some interest, and a customer whose tax credit is stuck because your return is not filed. After two or three misses, the cost adds up and the owner is chasing the CA.",
          "One shared calendar fixes this. Everyone who touches a date can see it, and nobody is guessing."
        ]
      },
      {
        id: "monthly-table",
        heading: "The usual monthly and quarterly dates",
        paragraphs: ["The table shows the dates most small service firms follow. If you are in a special scheme, your dates may differ."],
        table: {
          caption: "Usual due dates for a small service business (check the official portal before relying on any date)",
          head: ["What", "Usual date", "Who normally does it", "Where to confirm"],
          rows: [
            ["GSTR-1, sales details", "11th of the next month", "CA or accounts person", "GST portal"],
            ["GSTR-3B, summary and tax payment", "20th of the next month", "CA or accounts person", "GST portal"],
            ["TDS deposit, if you deduct tax", "7th of the next month", "Accounts person", "Income tax portal"],
            ["TDS return, Form 26Q", "Once a quarter, after the quarter ends", "CA", "Income tax portal"],
            ["PF payment and return", "15th of the next month", "Accounts person", "EPFO portal"],
            ["ESI contribution", "15th of the next month", "Accounts person", "ESIC portal"],
            ["Professional tax", "Depends on your state", "Accounts person", "Your state tax site"]
          ]
        },
        after: [
          "Businesses that file GST quarterly have a different rhythm. Your CA can tell you which scheme you are on, so write those dates down."
        ]
      },
      {
        id: "who-does-what",
        heading: "Give every date an owner",
        paragraphs: [
          "A date with no name next to it will be missed. Write the person who gathers the papers, the person who files and the day the papers must reach them. Most owners should not file themselves, but they should know the dates.",
          "A good rule is to send the CA everything by the 5th of the month. That leaves a week before the first return is due."
        ]
      },
      {
        id: "monthly-papers",
        heading: "The papers that make filing easy",
        list: [
          "All sales bills for the month, including cancelled ones",
          "Purchase and expense bills that carry a supplier GSTIN",
          "Salary sheet with attendance, advances and deductions",
          "Bank statement or a list of payments received and made",
          "A list of TDS you deducted and paid, with challan details"
        ],
        after: [
          "If your sales, salary and expenses are all in one app, this pack is a few exports, not an evening of searching."
        ]
      },
      {
        id: "late-cost",
        heading: "What being late can cost",
        paragraphs: [
          "GST has a late fee for each day a return is overdue, and interest on tax paid late. PF and ESI also charge interest or damages on late payment. TDS returns can attract a fee for each day of delay.",
          "The amounts change, so read the current rates on the portal. The safer habit is to file two or three days before the date, because portals get slow on the last day."
        ]
      },
      {
        id: "year-end",
        heading: "Dates that come once a year",
        paragraphs: [
          "Some work is yearly: the annual GST return, income tax return, advance tax instalments and the PF and ESI returns that close a half year. Add these to the same calendar at the start of April, so they do not surprise you in the last week.",
          "If you have a new employee crossing the PF or ESI limit, or your turnover is close to the GST limit, tell your CA early. A change mid year is easier to handle before it happens."
        ]
      }
    ],
    helps:
      "TeamShastra keeps sales invoices, purchase bills, salary, advances and field expenses in one workspace, so the monthly pack for your CA is a set of exports. GST reports come as a CA-ready workbook, and TDS details can be prepared for Form 26Q. It does not file returns for you.",
    faqs: [
      {
        question: "What are the GST due dates every month?",
        answer:
          "For most regular taxpayers, GSTR-1 is usually due on the 11th and GSTR-3B on the 20th of the following month. Quarterly filers have different dates. Check the GST portal each month."
      },
      {
        question: "When is PF payment due every month?",
        answer:
          "PF contribution and the monthly return are usually due by the 15th of the next month. Check the EPFO portal for the current date and any grace rules."
      },
      {
        question: "When is ESI payment due?",
        answer:
          "ESI contribution is usually due by the 15th of the following month. Confirm on the ESIC portal, since rules for your coverage can change."
      },
      {
        question: "Who should track these dates in a small business?",
        answer:
          "Get the full calendar from your CA at the start of the year, and give one person in your office the job of sending papers on time. The owner only needs to check that it happened."
      },
      {
        question: "What happens if I miss a GST return date?",
        answer:
          "You pay a late fee for each day of delay and interest on any tax paid late. Your customers may also lose the tax credit until your return is filed. File as soon as you can and ask your CA about the exact amount."
      }
    ],
    sources: [],
    sourcesChecked: published,
    relatedFeatures: ["gst-reports-ca-export", "tds-form-26q", "staff-salary-payroll"],
    relatedIndustries: [],
    relatedGuides: ["gstr-1-vs-gstr-3b", "pf-esi-rules-for-small-business", "gst-registration-for-service-business"]
  },
  {
    slug: "how-to-price-a-service-job",
    category: "jobs",
    title: "How to Price a Service Job | TeamShastra",
    metaDescription:
      "How to price a one-time service job in India: add up materials, labour, travel and wastage, keep a margin, and avoid the quotes that lose you money.",
    h1: "How to price a service job so you earn something on every visit",
    primaryKeyword: "how to price a service job",
    secondaryKeywords: ["how to quote electrical work", "service charge calculation", "labour charges for installation"],
    datePublished: published,
    dateModified: published,
    summary:
      "To price a one-time job, add the cost of materials, add a small amount for wastage, add the labour hours at your real cost per hour, add travel and any helper, then add your profit on top. Then add GST. Most owners lose money because they leave out wastage, travel and the second visit.",
    sections: [
      {
        id: "why-lose-money",
        heading: "Why so many jobs lose money",
        paragraphs: [
          "Most quotes are made from memory. The owner remembers what he charged last time and adds a bit. It works for a month and then a cable price goes up, or the site is three floors up with no lift, and the profit is gone.",
          "The jobs that hurt most are the ones that look simple. A quick fix turns into two visits because a part was not in the bag."
        ]
      },
      {
        id: "cost-parts",
        heading: "The five costs behind every price",
        list: [
          "Materials at today's purchase price, not last year's",
          "Wastage, which is the cable you cut short or the pipe you spoilt",
          "Labour hours at what the technician really costs you per hour, including the days he is idle",
          "Travel time and fuel, and parking if the site is in a busy area",
          "Your own time for the site visit and the quote"
        ],
        after: ["Write all five on paper for a few jobs. You will find that the cost nobody noticed is usually travel."]
      },
      {
        id: "worked-example",
        heading: "A worked example for a small wiring job",
        paragraphs: ["The numbers are invented to show the method. Use your own rates."],
        table: {
          caption: "Pricing a small wiring job (invented numbers)",
          head: ["Line", "How it is worked out", "Amount"],
          rows: [
            ["Materials", "Wire, switches, box and fittings at purchase price", "₹4,000"],
            ["Wastage", "About 8% of materials", "₹320"],
            ["Labour", "2 technicians, 5 hours each, at ₹150 an hour", "₹1,500"],
            ["Travel", "Fuel and time for two trips", "₹400"],
            ["Cost so far", "", "₹6,220"],
            ["Profit", "20% on cost", "₹1,244"],
            ["Price before GST", "", "₹7,464"]
          ]
        },
        after: ["Add GST on top. If the customer asks for a discount, you now know how much room you really have."]
      },
      {
        id: "margin",
        heading: "How much profit to add",
        paragraphs: [
          "There is no single right number. A job that needs a trained person and carries risk, like electrical work in an old building, deserves a higher margin than a simple filter change. New customers who may haggle can be quoted a little higher, with a clear reason to come down.",
          "Whatever margin you choose, check it after the job. Compare the quote with what the job really cost you. A quick look at job wise profit tells you whether your numbers were right."
        ]
      },
      {
        id: "scope",
        heading: "Protect the price with a clear scope",
        paragraphs: [
          "Scope creep is when the customer adds one more point, one more camera, one more wall. Each small request is cheap to say yes to and expensive to carry out.",
          "Write what is included and what is not. When a request comes on site, write it as an extra, say the price, and get a yes before the work. A WhatsApp message is enough."
        ]
      },
      {
        id: "track-back",
        heading: "Check your price against the real job",
        paragraphs: [
          "After each job, note the actual hours, the parts used and the travel. Do this for ten jobs and your own rate card will be better than any figure you read online.",
          "If a type of job keeps coming out thin, raise the price for that job or stop taking it."
        ]
      }
    ],
    helps:
      "Quotations can be made from your item catalog in TeamShastra, and you can see the same job's costs and billing together, so you can check whether the price was right. Technicians add parts and photos on site, and the invoice can be changed there if the scope changed.",
    faqs: [
      {
        question: "How do I decide my labour charge per hour?",
        answer:
          "Add the technician's monthly pay and any other cost you carry for him, then divide by the hours he actually spends on paid jobs. That figure is higher than his pay divided by all working hours."
      },
      {
        question: "Should I charge a visit fee?",
        answer:
          "Many service businesses do. A small visit or inspection fee covers travel and time, and can be adjusted against the job if the customer goes ahead. Say so to the customer before you go."
      },
      {
        question: "How do I stop customers from negotiating too hard?",
        answer:
          "Show the price in lines, not one big number. When each line has a reason, customers argue less. Keep some room in the price, and give a discount only for something, such as paying the advance quickly."
      },
      {
        question: "What if the job takes longer than I quoted?",
        answer:
          "If the delay is your mistake, you carry it and learn from it. If the customer changed the work, tell them at once and give the extra price in writing before you continue."
      }
    ],
    sources: [],
    sourcesChecked: published,
    legal: false,
    relatedFeatures: ["quotation-estimate-app", "business-reports-dashboard"],
    relatedIndustries: ["cctv-installer-software"],
    relatedSolutions: ["electrician-workforce-management"],
    relatedGuides: ["job-wise-profit-calculation", "quotation-format-for-service-jobs", "how-to-price-amc-contract"]
  },
  {
    slug: "gst-on-unpaid-invoices",
    category: "money",
    title: "GST on Unpaid Invoices and Cash Flow | TeamShastra",
    metaDescription:
      "Customer hasn't paid but GST is due? Learn how GST on unpaid invoices hits a small service business and the steps that protect your cash.",
    h1: "GST on unpaid invoices: why you pay tax before the customer pays you",
    primaryKeyword: "GST on unpaid invoices",
    secondaryKeywords: ["GST paid before payment received", "GST cash flow problem", "customer not paying invoice"],
    datePublished: published,
    dateModified: published,
    summary:
      "For services, GST generally becomes payable when you issue the invoice or when you receive money, whichever comes first. So if a customer pays you in 60 days, you may still have to deposit the GST in the month of the invoice. You can reduce the pain by invoicing on time, taking an advance, following up early and keeping a cash buffer for tax.",
    legal: true,
    disclaimerNote:
      "How the timing rules apply depends on your registration and the type of supply. Your CA can tell you how it applies in your own case.",
    sections: [
      {
        id: "the-problem",
        heading: "The problem in plain words",
        paragraphs: [
          "You finish a job in March and send the bill. The customer says they will pay next month, then the month after. But your GST return for March is due in April, and the tax on that bill goes into it.",
          "So you pay the government out of your own pocket, and the customer's delay becomes your cash problem. This is common with companies that pay on a 45 or 60 day cycle."
        ]
      },
      {
        id: "timing",
        heading: "When GST on a service becomes due",
        paragraphs: [
          "For services, the rule of thumb is that the tax is due on the earlier of the invoice date and the date you receive payment. The law also expects you to issue the invoice within a fixed number of days from the service, which is thirty in most cases for services.",
          "That means you cannot hold back the invoice to delay the tax. Doing so can bring a penalty and confuses your records. The better fix is to manage the cash, not the date."
        ]
      },
      {
        id: "if-never-paid",
        heading: "What if the customer never pays?",
        paragraphs: [
          "If the invoice is cancelled or the amount is reduced by agreement, you can issue a credit note and adjust the tax, subject to the conditions in the law. A bad debt on its own does not automatically cancel the GST you reported.",
          "This is the point where a CA is worth the fee. Describe the exact case and ask what can be adjusted and by when."
        ]
      },
      {
        id: "protect-cash",
        heading: "Seven ways to protect your cash",
        list: [
          "Take an advance before you start, even a small one, and show it on the quote",
          "Invoice on the day the work ends, so the clock for payment starts at once",
          "State the payment terms on the quote and the invoice",
          "Call on the day after the due date, not a month later",
          "Offer UPI or bank transfer on site, so payment does not wait for a cheque",
          "Put aside the GST amount as soon as you invoice, in a separate bank account if you can",
          "Keep a list of invoices past due, and decide when you stop work for a customer who keeps delaying"
        ]
      },
      {
        id: "big-customers",
        heading: "Dealing with large customers who pay late",
        paragraphs: [
          "Registered micro and small enterprises have some protection under the law for late payment from buyers. There is a time limit for payment and interest if the buyer is late, and a tax rule can make the buyer's expense claim wait until paid.",
          "Raising this politely, with your Udyam registration, often speeds up a payment. It is worth asking your CA how it applies to you."
        ]
      },
      {
        id: "track-it",
        heading: "Keep a simple list of what is pending",
        paragraphs: [
          "Every week, look at every invoice that is unpaid, who owes it and for how long. Most owners are surprised by the total.",
          "Sort the list by age. The oldest and biggest ones get a call this week. A short, regular call works better than one angry call after three months."
        ]
      }
    ],
    helps:
      "TeamShastra creates the GST invoice from the same job, records whether the customer paid by cash, UPI or not yet, and shows pending collections against each customer. A saved UPI ID can add a scan-to-pay code on invoices and quotes, which helps with advances.",
    faqs: [
      {
        question: "Do I have to pay GST if my customer has not paid me?",
        answer:
          "For services, tax is generally due on the earlier of the invoice date and the date of payment. So yes, in many cases you pay GST on an invoice that is still unpaid. Your CA can confirm how it applies to you."
      },
      {
        question: "Can I wait to issue the invoice until I get paid?",
        answer:
          "Not for long. The law gives a limited time to issue an invoice after a service. Holding it back to avoid tax can lead to penalties."
      },
      {
        question: "What if a customer never pays an invoice?",
        answer:
          "You can try recovery and, where the conditions are met, adjust through a credit note. A bad debt does not automatically cancel the tax. Take your CA's advice before changing anything."
      },
      {
        question: "How can I reduce the GST cash flow gap?",
        answer:
          "Take an advance, invoice on time, follow up early, offer easy payment options and keep a small tax reserve. These steps remove most of the strain."
      }
    ],
    sources: [],
    sourcesChecked: published,
    relatedFeatures: ["gst-billing-invoice", "customer-management"],
    relatedIndustries: [],
    relatedGuides: ["collect-payments-faster-service-business", "gst-registration-for-service-business", "bill-of-supply-vs-tax-invoice"]
  },
  {
    slug: "reduce-missed-visits-service-business",
    category: "jobs",
    title: "Reduce Missed Visits and No-Shows | TeamShastra",
    metaDescription:
      "Customers not at home, technicians arriving late, calls that never turn into jobs: simple ways to reduce missed visits and no-shows in a service business.",
    h1: "How to reduce missed visits and no-shows in your service business",
    primaryKeyword: "missed service visits",
    secondaryKeywords: ["customer no show service business", "technician late for appointment", "missed calls lost jobs"],
    datePublished: published,
    dateModified: published,
    summary:
      "Missed visits come from three places: a call that never became a job, a visit time the customer did not remember, and a technician who was late or lost. Write every call down at once, confirm the visit the day before, send the technician's name before he leaves, and keep a short list of backups. Each habit takes a minute and saves a wasted trip.",
    sections: [
      {
        id: "cost",
        heading: "What a missed visit costs",
        paragraphs: [
          "A technician drives across the city and finds a locked door. You pay for his time, the fuel and the hour he could have spent on another job. The customer is also annoyed, because you were late or they forgot.",
          "A missed call is worse. The customer rang once, got no answer and called the next number on the list. You never knew the job existed."
        ]
      },
      {
        id: "calls",
        heading: "Fix the call first",
        paragraphs: [
          "Most missed work starts at the phone. Calls come while the owner is on a site, and the note goes on the back of a hand or a scrap of paper.",
          "Pick one place where every call is written, with the customer's name, number, address, problem and a time. It can be an app, a shared sheet or a notebook, but it must be one place. Then call back every missed call the same day."
        ]
      },
      {
        id: "confirm",
        heading: "Confirm the visit before it happens",
        list: [
          "Send a message the day before: day, time slot and the technician's name",
          "Ask the customer to reply yes or to suggest another time",
          "Call in the morning for the first job of the day, since it is easy to check",
          "Give a time slot, such as 10 to 12, and not a vague \"morning\"",
          "Ask who will be at the site and whether the building needs a gate pass"
        ]
      },
      {
        id: "technician",
        heading: "Keep the technician on time",
        paragraphs: [
          "Late arrival usually comes from a badly planned day. Two jobs are given in the same slot, or the second site is on the other side of the city. Group jobs by area and keep a gap between them.",
          "Give the technician the address, the contact person and the problem on his phone before he leaves. When he can see the details, he stops calling the office from the road."
        ]
      },
      {
        id: "when-customer-absent",
        heading: "When the customer is not there",
        paragraphs: [
          "Sometimes it still happens. Call the customer from the door, wait a few minutes, then move on to the next job rather than waiting an hour.",
          "Record the visit as not completed, with the time, and a photo of the door if your policy allows it. If you charge a small fee for a wasted visit, tell customers at booking, not after the trip."
        ]
      },
      {
        id: "backups",
        heading: "Have a backup for busy days",
        paragraphs: [
          "Summer rush, festival weeks and the first of the month stretch any team. Keep a list of one or two trusted people who can take an overflow job, and decide in advance how you pay and check them.",
          "If you cannot take a job, say so early. People who hear an honest no will often call you again next time."
        ]
      }
    ],
    helps:
      "TeamShastra turns each call into a job with a customer, address and priority, and assigns it to a technician who gets an alert on the phone. The Today board shows who is free, and the office sees status as it changes. Customers can still only be reminded by you, since there are no automatic customer reminders.",
    faqs: [
      {
        question: "How do I reduce no-shows from customers?",
        answer:
          "Confirm the day before, give a time slot, and ask the customer to reply. Tell them at booking if a wasted visit has a fee."
      },
      {
        question: "What should I do if a technician is running late?",
        answer:
          "Call or message the customer before the slot starts, say the new time and ask if it still works. Customers forgive delay far more than silence."
      },
      {
        question: "How can I make sure I do not miss customer calls?",
        answer:
          "Use one number for bookings, write each call in one place, and call back missed calls the same day. If the owner is often on site, give the phone to one person in the office."
      },
      {
        question: "Should I charge for a visit when the customer is absent?",
        answer:
          "Many businesses do, as a small visit fee. Say so clearly when booking and keep the amount reasonable. It also works as a reminder for the customer."
      }
    ],
    sources: [],
    sourcesChecked: published,
    legal: false,
    relatedFeatures: ["technician-dispatch-today-board", "job-alerts-notifications", "job-work-order-management"],
    relatedIndustries: ["cctv-installer-software"],
    relatedSolutions: ["hvac-service-management"],
    relatedGuides: ["handle-more-service-calls-per-day", "manage-field-team-efficiently", "job-card-format"]
  },
  {
    slug: "delegate-work-to-office-staff",
    category: "team",
    title: "How to Delegate in a Small Business | TeamShastra",
    metaDescription:
      "Stop being the only person who knows everything. How owners of small service firms hand over quotes, billing and job planning to office staff without chaos.",
    h1: "How to delegate work to office staff when you are the one who knows everything",
    primaryKeyword: "how to delegate work in a small business",
    secondaryKeywords: ["owner dependency small business", "delegation for service business owner", "office staff responsibilities"],
    datePublished: published,
    dateModified: published,
    summary:
      "Owners of small service firms often hold every detail in their head, so nothing moves when they are on a site. Start by listing what only you do. Hand over one task at a time, write down the steps, decide what the staff member can approve alone, and check the result for a month. Give access to only the screens they need.",
    sections: [
      {
        id: "the-trap",
        heading: "The owner trap",
        paragraphs: [
          "You built the business. You know the customers, the prices and which technician is good at what. So every question comes to you. Phone calls arrive while you are on a ladder.",
          "It feels like control, but it is a limit. The business can only grow as far as your day allows."
        ]
      },
      {
        id: "list",
        heading: "Make a list of what only you do",
        paragraphs: ["For one week, write down every time someone asks you something or waits for you to do something. Sort the list into three groups."],
        list: [
          "Tasks that need your judgement, such as big discounts and hiring",
          "Tasks that follow a pattern, such as sending quotes, raising invoices and assigning routine jobs",
          "Tasks that are only habit, which no one else has been allowed to try"
        ],
        after: ["The second and third groups are what you hand over first."]
      },
      {
        id: "one-at-a-time",
        heading: "Hand over one task at a time",
        paragraphs: [
          "Do not give three things at once. Pick one, such as raising invoices after a job is completed. Sit with the person and do it together twice. Let them do it while you watch. Then let them do it alone.",
          "Write the steps in plain words, on a single page. When something goes wrong, change the page rather than taking the task back."
        ]
      },
      {
        id: "limits",
        heading: "Decide what they can approve alone",
        paragraphs: [
          "Most delegation fails because the limit is unclear. Staff come back for every small thing, or they approve something that should have come to you.",
          "Set clear limits in rupees and in situations. For example, the office can give a discount up to 5%, reschedule any job within the week and send quotes under a set amount. Anything above comes to you."
        ]
      },
      {
        id: "access",
        heading: "Give access only to what each person needs",
        paragraphs: [
          "An office coordinator needs jobs and customers. An accounts person needs invoices, purchases and salary. A technician needs his own jobs and attendance. Nobody else needs your cash and bank balances.",
          "Setting roles clearly also protects you. It shows who changed what, and keeps private pay details private."
        ]
      },
      {
        id: "check-in",
        heading: "Check the work without hovering",
        paragraphs: [
          "Look at results once a week, not every hour. Open the list of jobs, pending quotes and unpaid invoices. Ask two questions: what is stuck, and why.",
          "Praise what went well in front of the team. If a mistake happens, fix the process first and talk to the person second. People who fear blame will stop deciding and bring everything back to you."
        ]
      }
    ],
    helps:
      "TeamShastra has roles and permissions, so an office coordinator can plan jobs and quotes, an accountant can handle invoices and expenses, and a technician sees only his own work. The owner can open the reports and see what is pending without asking anyone.",
    faqs: [
      {
        question: "How do I start delegating in a small business?",
        answer:
          "List what only you do, pick one repeatable task, show it twice, then let the person do it while you watch. Add a second task only after the first works."
      },
      {
        question: "What tasks should an owner delegate first?",
        answer:
          "Start with tasks that follow a pattern and take your time every day: sending quotes, raising invoices, assigning routine jobs and following up on payments."
      },
      {
        question: "What if my staff make mistakes?",
        answer:
          "Expect a few. Fix the process and the written steps, and talk to the person calmly. If every mistake brings the task back to you, nothing is ever delegated."
      },
      {
        question: "How do I stop staff from seeing salary and bank details?",
        answer:
          "Use roles and permissions in your software so each person sees only the screens they need. Keep pay and bank balances with the owner and the accountant."
      }
    ],
    sources: [],
    sourcesChecked: published,
    legal: false,
    relatedFeatures: ["roles-permissions", "business-reports-dashboard"],
    relatedIndustries: [],
    relatedSolutions: ["technician-management-software"],
    relatedGuides: ["manage-field-team-efficiently", "retain-good-employees-small-business", "handle-more-service-calls-per-day"]
  }
];
