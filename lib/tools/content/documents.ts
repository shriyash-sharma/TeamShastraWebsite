import type { Tool } from "../types";

const d = "2026-12-19";
const expanded = "2026-12-21";

export const documentTools: Tool[] = [
  {
    slug: "salary-slip-generator",
    category: "documents",
    name: "Salary slip generator",
    title: "Salary Slip Generator: Free Payslip PDF | TeamShastra",
    metaDescription:
      "Make a salary slip online in two minutes: earnings, deductions, PF, ESI, days paid and net pay in words. Download the payslip PDF free, no sign-up.",
    h1: "Free salary slip generator",
    intro:
      "Fill in the employee, the month and the pay. The payslip updates as you type, cuts pay for unpaid days, and works out PF and ESI if you want. Save it as a PDF or print it.",
    card: "Payslip PDF with earnings, deductions, days paid and net pay in words.",
    steps: [
      "Add your company name, address and logo. They are saved in this browser for next month.",
      "Enter the employee details and pick the salary month.",
      "Choose how many days make a salary month (26, 30 or actual days) and enter the days paid.",
      "Check earnings and deductions, then press Download PDF and pick Save as PDF."
    ],
    sections: [
      {
        heading: "What a salary slip should show",
        paragraphs: [
          "Since the Code on Wages came into force on 21 November 2025, employers have to give a wage slip, on paper or electronically, on or before the day wages are paid. A good slip lets the employee check the maths without asking you."
        ],
        list: [
          "Company name and the salary month",
          "Employee name, ID, designation and joining date",
          "Days paid out of working days",
          "Every earning: basic, HRA, allowances, overtime, bonus",
          "Every deduction: PF, ESI, professional tax, TDS, advance recovery",
          "Net pay in figures and in words, with the payment mode and date"
        ]
      },
      {
        heading: "How unpaid days are cut",
        paragraphs: [
          "With \"Cut fixed pay for unpaid days\" on, each monthly earning is divided by the working days and multiplied by the days paid. For ₹18,000 on a 26-day month with 24 days paid, the slip shows ₹16,615.38. Overtime and bonus are added on top at the amount you type.",
          "Pick one divisor and use it every month. Our guide on per-day salary explains why switching between 26 and 30 days causes arguments on salary day."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this salary slip generator really free?",
        answer:
          "Yes. There is no sign-up, no watermark and no limit. The slip is made in your browser. We keep only your business name and phone, so our team can tell you about TeamShastra, never the employee's details or salary."
      },
      {
        question: "Can I make salary slips for many employees?",
        answer: "Yes, one at a time. Your company details stay saved, so for the next person you only change the employee and the amounts. If you pay more than a few people every month, the TeamShastra app makes every slip from attendance in one go."
      },
      {
        question: "Does it work out PF and ESI?",
        answer: "Tick the boxes and it takes 12% of Basic + DA for PF (on wages up to ₹25,000) and 0.75% of gross for ESI when gross is ₹21,000 or less. These are the employee's shares. Check your own registration with your CA."
      },
      {
        question: "How do I get a PDF on my phone?",
        answer: "Press Download PDF. In the print screen that opens, choose Save as PDF as the printer, then save or share it on WhatsApp."
      }
    ],
    app: "In TeamShastra you don't type a slip at all. Staff punch in on the app, you open the month, and salary is worked out from attendance with weekly offs, holidays, advances and overtime. Freeze the month, pay from bank or cash, and every person gets a payslip PDF they can open on their own phone.",
    feature: "salary-advance-payslip",
    relatedGuides: ["salary-slip-format", "staff-salary-calculation-per-day", "pf-esi-rules-for-small-business"],
    relatedTools: ["salary-calculator-per-day", "pf-esi-calculator", "overtime-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "gst-invoice-generator",
    category: "documents",
    name: "GST invoice generator",
    title: "GST Invoice Generator: Free Online Bill PDF | TeamShastra",
    metaDescription:
      "Create a GST tax invoice online free: HSN/SAC, CGST and SGST or IGST by state, discount, round off and amount in words. Download the PDF, no login.",
    h1: "Free GST invoice generator",
    intro:
      "Make a GST tax invoice with the right tax split. Pick your state and the customer's place of supply, and the invoice shows CGST + SGST or IGST by itself.",
    card: "Tax invoice with HSN/SAC, CGST + SGST or IGST, and a PDF download.",
    steps: [
      "Enter your business name, address and GSTIN once; they stay saved in this browser.",
      "Choose your state, then add the customer and their place of supply.",
      "Add items with HSN or SAC, quantity, rate and GST rate.",
      "Add bank or UPI details, then download the invoice as a PDF."
    ],
    sections: [
      {
        heading: "What a GST tax invoice must carry",
        paragraphs: ["Rule 46 of the CGST Rules lists what goes on a tax invoice. This generator has a place for each of the common ones:"],
        list: [
          "Your name, address and GSTIN",
          "A unique invoice number and the date",
          "The customer's name and address, and GSTIN if they are registered",
          "HSN code for goods or SAC for services",
          "Quantity, rate, taxable value and the tax rate",
          "CGST and SGST, or IGST, as separate amounts",
          "Place of supply, total in words and a signature"
        ]
      },
      {
        heading: "CGST + SGST or IGST?",
        paragraphs: [
          "If you and the place of supply are in the same state, the tax splits half CGST and half SGST. If they are in different states, the whole amount is IGST. For services at a customer's site, the place of supply is usually where the work is done; your CA can confirm the odd cases.",
          "The generator spreads any discount across the lines before tax, so GST is charged on what the customer actually pays."
        ]
      }
    ],
    faqs: [
      {
        question: "Is this a valid GST invoice?",
        answer: "It has the fields a tax invoice needs. It is valid if your details, GSTIN, numbering and tax rates are correct. If your turnover means you must issue e-invoices with an IRN, generate those on the e-invoice portal instead."
      },
      {
        question: "Which GST rates can I pick?",
        answer: "The current rates (0%, 5%, 18%, 40%, and 0.25% or 3% for a few goods) and the older 12% and 28% slabs, for credit notes on old bills. Check the rate for your item or service before you bill."
      },
      {
        question: "Does it keep invoice numbers in order?",
        answer: "Yes. Press \"Start next invoice\" and the number goes up by one. The count is kept in this browser only, so use one device for billing or keep your own register."
      },
      {
        question: "Can I bill without GST?",
        answer: "Untick \"Charge GST on this document\", or use our bill generator, which starts without GST. Businesses that are not registered should not show GST on a bill."
      }
    ],
    app: "TeamShastra makes the invoice from the job: items, photos and the customer are already there. Share the PDF on WhatsApp, record full or part payments, see who still owes you, and export GSTR-1, GSTR-3B and a full GST workbook for your CA at month end.",
    feature: "gst-billing-invoice",
    relatedGuides: ["gst-invoice-format-for-service-business", "bill-of-supply-vs-tax-invoice", "gst-registration-for-service-business"],
    relatedTools: ["gst-calculator", "quotation-generator", "gstin-validator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "bill-generator",
    category: "documents",
    name: "Bill generator",
    title: "Bill Generator: Make a Bill Online Free | TeamShastra",
    metaDescription:
      "Make a simple bill online for your shop or service work. Add items, discount and round off, then download a clean bill PDF. GST is optional. Free, no app.",
    h1: "Free online bill generator",
    intro:
      "A plain bill for customers who just want a paper with your name, the work and the total. Add GST only if you are registered and need it.",
    card: "Simple bill or cash memo with items, discount and total in words.",
    steps: [
      "Add your shop or business name, phone and address.",
      "Type the customer's name and the items or work done.",
      "Add a discount if you gave one and keep \"Round off\" on for a clean total.",
      "Download the bill as a PDF and send it on WhatsApp, or print it."
    ],
    sections: [
      {
        heading: "When a simple bill is enough",
        paragraphs: [
          "If you are not registered for GST, you should not charge GST, so a simple bill or cash memo is what you give. Registered businesses that sell exempt services, or are on the composition scheme, issue a bill of supply instead of a tax invoice.",
          "Even a small bill helps you later. It is your record for income tax, it settles \"how much did I pay last time\" calls, and customers trust a printed total more than a figure on WhatsApp."
        ]
      },
      {
        heading: "What to put on a bill",
        list: [
          "Your business name, phone and address",
          "Bill number and date",
          "Customer name and phone",
          "Each item or job with quantity and rate",
          "Total in figures and words",
          "How the customer paid, or your UPI ID"
        ]
      }
    ],
    faqs: [
      {
        question: "Can I make a bill without GST?",
        answer: "Yes. This bill starts with GST switched off. If you are registered and want to add GST later, tick \"Charge GST on this document\"."
      },
      {
        question: "Is a bill the same as an invoice?",
        answer: "People use the words loosely. Under GST, a registered business charging tax issues a tax invoice, and one that cannot charge tax issues a bill of supply. Our guide on bill of supply vs tax invoice explains which one you need."
      },
      {
        question: "Do I need to sign the bill?",
        answer: "A signature or stamp makes it look final and is expected on most business bills. You can sign the printed copy or add a scanned signature to your logo image."
      }
    ],
    app: "With TeamShastra the bill comes from the job your technician closed, so nothing is missed. Send it on WhatsApp, mark it paid by UPI or cash, and see pending money customer by customer.",
    feature: "gst-billing-invoice",
    relatedGuides: ["bill-of-supply-vs-tax-invoice", "collect-payments-faster-service-business", "gst-registration-for-service-business"],
    relatedTools: ["gst-invoice-generator", "payment-receipt-generator", "amount-in-words-converter"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "quotation-generator",
    category: "documents",
    name: "Quotation maker",
    title: "Quotation Maker: Free Quotation Format PDF | TeamShastra",
    metaDescription:
      "Make a professional quotation online: items, GST, validity date, advance terms and subject line. Download the quotation PDF free and send it on WhatsApp.",
    h1: "Free quotation maker",
    intro:
      "Send a quotation that looks like it came from a proper company. It carries a subject line, a validity date and payment terms, with GST worked out.",
    card: "Quotation with subject, validity date, GST and payment terms.",
    steps: [
      "Add your business details and logo.",
      "Enter the customer and a one-line subject, such as \"CCTV installation at shop\".",
      "List the items and labour with rates. Set the validity date.",
      "Check the notes and terms, then download the PDF and share it."
    ],
    sections: [
      {
        heading: "What wins a quotation",
        paragraphs: [
          "Customers compare two or three quotes, and the clearest one often wins even when it is not the cheapest. List material and labour on separate lines, say what is not included, and give a date until which the price holds.",
          "Write the advance and the balance terms in plain words. \"50% advance, balance on completion\" saves a phone call."
        ]
      },
      {
        heading: "What to include",
        list: [
          "Quotation number, date and valid-until date",
          "Subject line naming the job and site",
          "Each item with make or model, quantity and rate",
          "Labour and installation as separate lines",
          "GST, total and amount in words",
          "What is excluded, warranty and payment terms"
        ]
      }
    ],
    faqs: [
      {
        question: "How long should a quotation be valid?",
        answer: "Fifteen days is common for service work. If material prices move a lot, keep it to seven days. The generator fills a date 15 days ahead, and you can change it."
      },
      {
        question: "Should a quotation include GST?",
        answer: "If you are registered, show GST separately so the customer sees the final amount. If you are not registered, untick GST."
      },
      {
        question: "Can I turn the quotation into an invoice?",
        answer: "Here, copy the same items into the GST invoice generator. In the TeamShastra app, an accepted quotation becomes an invoice in one tap."
      }
    ],
    app: "TeamShastra keeps every quotation against the customer. When they say yes, convert it to a proforma or tax invoice without typing again, attach it to the job and track the advance and the balance.",
    feature: "quotation-estimate-app",
    relatedGuides: ["quotation-format-for-service-jobs", "how-to-price-a-service-job", "how-to-price-amc-contract"],
    relatedTools: ["service-charge-calculator", "gst-invoice-generator", "amc-price-calculator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "delivery-challan-generator",
    category: "documents",
    name: "Delivery challan generator",
    title: "Delivery Challan Format: Free Generator PDF | TeamShastra",
    metaDescription:
      "Make a delivery challan online for goods sent to a site, for repair or on approval. Prices optional, vehicle and receiver signature. Free PDF download.",
    h1: "Free delivery challan generator",
    intro:
      "When goods leave your store without a sale, such as stock going to a site or a unit going for repair, a delivery challan records what went and who received it.",
    card: "Challan for goods sent to a site or for repair, with or without prices.",
    steps: [
      "Add your business details and the receiver's name and address.",
      "Enter the challan number, date and the vehicle or person carrying the goods.",
      "List each item with quantity. Turn prices on if the receiver needs the value.",
      "Download the PDF, print two copies and get one signed on delivery."
    ],
    sections: [
      {
        heading: "When to use a delivery challan",
        paragraphs: [
          "Rule 55 of the CGST Rules allows a delivery challan instead of an invoice when goods move without a sale: stock sent to your own site, items sent for job work or repair, goods sent on approval, or a supply that will be billed later."
        ],
        list: [
          "Cameras, cable and recorders sent to an installation site",
          "A faulty unit sent to the service centre",
          "Material lent to a customer on approval",
          "Goods moved between your own godowns"
        ]
      },
      {
        heading: "Keep a signed copy",
        paragraphs: [
          "A signed challan answers \"we never got the second roll of cable\" later. Make two copies, give one to the receiver, and keep the signed one with your records until the job is billed."
        ]
      }
    ],
    faqs: [
      {
        question: "Does a delivery challan need prices?",
        answer: "Not always. Turn prices on when the value matters, such as for an e-way bill or insurance, and off when the receiver only needs to check quantities."
      },
      {
        question: "Is a delivery challan the same as an e-way bill?",
        answer: "No. The challan travels with the goods; an e-way bill is generated on the government portal when the value and distance call for it. Ask your CA whether your movement needs one."
      },
      {
        question: "How many copies should I make?",
        answer: "The usual practice is three: one for the receiver, one for the transporter and one for you. For your own sites, two are enough."
      }
    ],
    app: "In TeamShastra, delivery challans sit next to invoices and stock. Material sent to a job is tracked against it, so you know what came back and what to bill when the work is done.",
    feature: "inventory-stock-management",
    relatedGuides: ["spare-parts-stock-management", "gst-invoice-format-for-service-business", "job-wise-profit-calculation"],
    relatedTools: ["purchase-order-generator", "gst-invoice-generator", "job-card-generator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "purchase-order-generator",
    category: "documents",
    name: "Purchase order generator",
    title: "Purchase Order Format: Free PO Generator | TeamShastra",
    metaDescription:
      "Make a purchase order online for your suppliers: items, GST, delivery date and terms. Download the PO as a PDF free and send it on WhatsApp or email.",
    h1: "Free purchase order generator",
    intro:
      "Send suppliers a written order with the items, rates and delivery date you agreed. A PO stops wrong items, surprise rates and \"you never ordered that\".",
    card: "Purchase order for suppliers with rates, GST and delivery date.",
    steps: [
      "Add your business details and the supplier's name and GSTIN.",
      "Set the PO number, date and the deliver-by date.",
      "List items with quantity, agreed rate and GST.",
      "Download the PDF and send it. Ask the supplier to quote the PO number on the bill."
    ],
    sections: [
      {
        heading: "Why small businesses need POs",
        paragraphs: [
          "Most supplier disputes start with a phone order. When the bill arrives, the rate is higher or the model is different, and there is nothing to point to. A one-page PO settles it.",
          "It also helps your own team: whoever receives the goods can check them against the PO before signing the supplier's challan."
        ]
      },
      {
        heading: "What to write on a purchase order",
        list: [
          "PO number and date",
          "Supplier name, address and GSTIN",
          "Item description with brand or model",
          "Quantity, agreed rate and GST rate",
          "Delivery address and date",
          "Payment terms and what happens to wrong items"
        ]
      }
    ],
    faqs: [
      {
        question: "Is a purchase order legally binding?",
        answer: "Once the supplier accepts it, a PO is the written record of your agreement. For large orders, ask the supplier to sign and return a copy."
      },
      {
        question: "Should a PO include GST?",
        answer: "Yes, if your supplier charges GST. It shows the full amount you expect to pay and lets you check the bill line by line."
      },
      {
        question: "What is the difference between a PO and a quotation?",
        answer: "The supplier sends you a quotation. You send the supplier a purchase order to accept it."
      }
    ],
    app: "TeamShastra records purchase orders, purchase bills and debit notes in the same place as sales, so supplier balances and stock stay correct and your CA gets purchase data with the GST export.",
    feature: "purchase-bills-supplier-management",
    relatedGuides: ["spare-parts-stock-management", "manage-business-expenses", "job-wise-profit-calculation"],
    relatedTools: ["delivery-challan-generator", "gst-calculator", "profit-margin-calculator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "payment-receipt-generator",
    category: "documents",
    name: "Payment receipt generator",
    title: "Payment Receipt Generator: Free PDF Format | TeamShastra",
    metaDescription:
      "Make a payment receipt online for cash, UPI or cheque: amount in words, invoice reference and balance due. Free receipt PDF to print or send on WhatsApp.",
    h1: "Free payment receipt generator",
    intro:
      "Give a receipt every time money comes in, even by UPI. It records who paid, how much, for what, and what is still due.",
    card: "Receipt for cash, UPI or cheque with amount in words and balance due.",
    steps: [
      "Add your business details once.",
      "Enter who paid, the amount and the payment mode.",
      "Add the UPI or cheque reference and the invoice it is against.",
      "Fill in any balance still due, then download the receipt."
    ],
    sections: [
      {
        heading: "Why give a receipt for UPI payments",
        paragraphs: [
          "A UPI message proves money moved, but not what it was for. A receipt names the invoice, so a part payment is not mistaken for full settlement, and an advance is not forgotten when the final bill is made.",
          "For cash, a receipt is the only proof the customer has. Giving one without being asked builds trust."
        ]
      },
      {
        heading: "What a receipt should show",
        list: [
          "Receipt number and date",
          "Name of the person who paid",
          "Amount in figures and in words",
          "Mode: cash, UPI, cheque, bank transfer",
          "Reference number and the invoice it settles",
          "Balance still due, and a signature"
        ]
      }
    ],
    faqs: [
      {
        question: "Is a receipt the same as an invoice?",
        answer: "No. An invoice asks for payment; a receipt confirms it was received. For advances received before the supply, GST law has a separate receipt voucher; ask your CA if that applies to you."
      },
      {
        question: "Do I need a revenue stamp on a receipt?",
        answer: "Stamp duty rules for receipts are set by each state. A common rule is a revenue stamp on cash receipts above ₹5,000. Check your state's rule if you take large cash payments."
      },
      {
        question: "Can I give a receipt for a part payment?",
        answer: "Yes. Enter the amount received and fill in \"Balance still due\" so both sides know what is left."
      }
    ],
    app: "TeamShastra records every payment against its invoice, whether it is full or part, cash or bank. Pending collections update by themselves, and you can see who has paid and who you need to call.",
    feature: "gst-billing-invoice",
    relatedGuides: ["collect-payments-faster-service-business", "gst-on-unpaid-invoices", "manage-business-expenses"],
    relatedTools: ["payment-reminder-message-templates", "upi-qr-code-generator", "bill-generator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "rent-receipt-generator",
    category: "documents",
    name: "Rent receipt generator",
    title: "Rent Receipt Generator for HRA: Free PDF | TeamShastra",
    metaDescription:
      "Make monthly rent receipts for HRA in one go: tenant, landlord, PAN, address and months. One receipt per month, revenue stamp box, free PDF download.",
    h1: "Free rent receipt generator for HRA",
    intro:
      "Pick the months and the generator makes one receipt for each, ready for the landlord to sign. Staff can use it to submit HRA proofs to you, and you can share it with them.",
    card: "One rent receipt per month for HRA proof, with landlord PAN.",
    steps: [
      "Enter the tenant's name, the landlord's name and the rented address.",
      "Add the monthly rent and how it was paid.",
      "Choose the first and last month. Each month gets its own receipt.",
      "Download the PDF, get each receipt signed, and submit it."
    ],
    sections: [
      {
        heading: "Rent receipts and HRA",
        paragraphs: [
          "Employees who get house rent allowance and pay rent can claim an HRA exemption under the old tax regime. Employers usually ask for rent receipts as proof, and the landlord's PAN when rent is above ₹1 lakh a year.",
          "Under the new tax regime, HRA exemption is not available, so check which regime the employee has chosen before collecting proofs."
        ]
      },
      {
        heading: "What makes a rent receipt acceptable",
        list: [
          "Tenant and landlord names",
          "Full address of the rented property",
          "Rent amount in figures and words, and the month",
          "Payment mode and date",
          "Landlord's signature, and PAN if yearly rent is over ₹1 lakh",
          "A revenue stamp on cash receipts above ₹5,000"
        ]
      }
    ],
    faqs: [
      {
        question: "Is the landlord's PAN required?",
        answer: "Employers generally ask for it when the rent paid in the year is more than ₹1 lakh. The form tells you when your rent crosses that amount."
      },
      {
        question: "Do rent receipts need a revenue stamp?",
        answer: "A revenue stamp is commonly needed on cash rent receipts above ₹5,000. For bank or UPI payments it is usually not needed. Tick the box to add a space for it."
      },
      {
        question: "Can I make receipts for past months?",
        answer: "Yes. Pick any start and end month, up to 24 months at a time. Use the dates rent was really paid."
      }
    ],
    app: "For employers, TeamShastra keeps staff salary, advances and payslips in one place, so HRA and other salary details are there when you or your CA need them at year end.",
    feature: "staff-salary-payroll",
    relatedGuides: ["salary-slip-format", "retain-good-employees-small-business", "compliance-calendar-small-business"],
    relatedTools: ["ctc-to-in-hand-salary-calculator", "salary-slip-generator", "payment-receipt-generator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "job-card-generator",
    category: "documents",
    name: "Job card generator",
    title: "Job Card Generator: Free Printable Job Card | TeamShastra",
    metaDescription:
      "Make a job card for a repair or installation visit: customer, complaint, checks done, parts used, time in and out, and signatures. Free printable PDF.",
    h1: "Free job card generator for service technicians",
    intro:
      "A job card is the technician's record of one visit. Fill it in on the phone or print blank cards for the van. It covers the complaint, the checklist, the parts and both signatures.",
    card: "Job card with complaint, checklist, parts, time in and out, signatures.",
    steps: [
      "Add your business details and the job card number.",
      "Enter the customer, site address and equipment.",
      "Write the complaint, tick the checks done and list parts used.",
      "Add time in and out and the amount collected, then download or print."
    ],
    sections: [
      {
        heading: "Why every visit needs a job card",
        paragraphs: [
          "Without a job card, the office learns what happened at a site only when the customer calls back. With one, you know what was done, which parts went out, how long it took and whether money was collected.",
          "Job cards also settle disputes. \"You never cleaned the filter\" is answered by a ticked checklist signed by the customer."
        ]
      },
      {
        heading: "What to put on a job card",
        list: [
          "Job number, date, job type and priority",
          "Customer name, phone and site address",
          "Equipment, model and serial number",
          "Complaint reported and work done",
          "Checklist of standard checks",
          "Parts used, time in and out, amount collected",
          "Technician and customer signatures"
        ]
      }
    ],
    faqs: [
      {
        question: "What is the difference between a job card and a service report?",
        answer: "A job card is the working record: who went, what was found, what parts were used. A service report is the cleaner document the customer keeps, often for an AMC visit. Many small firms use one paper for both."
      },
      {
        question: "Can I change the checklist?",
        answer: "The checklist here suits AC and appliance work. Untick what does not apply, or write your own checks under \"Work done\"."
      },
      {
        question: "Can technicians fill this on a phone?",
        answer: "Yes, the form works on a phone browser. For daily use, an app is easier because the job, photos and customer signature are saved to the job automatically."
      }
    ],
    app: "In TeamShastra the job card is the job itself. Assign it, and the technician sees it on their phone, adds before and after photos, notes and parts, and closes it. The office sees it live, and the customer gets a service report PDF.",
    feature: "job-work-order-management",
    relatedGuides: ["job-card-format", "service-report-format", "train-new-technicians"],
    relatedTools: ["service-report-generator", "warranty-card-generator", "attendance-sheet-generator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "service-report-generator",
    category: "documents",
    name: "Service report generator",
    title: "Service Report Generator: Free Visit Report | TeamShastra",
    metaDescription:
      "Make a service report after a breakdown or AMC visit: findings, action taken, parts replaced, recommendation, next visit date and customer feedback. Free.",
    h1: "Free service report generator",
    intro:
      "Leave the customer a clear report after every visit. It shows what you found, what you did, what they should do next and when you will be back.",
    card: "Visit report with findings, action, parts, next visit and feedback.",
    steps: [
      "Add your business details and the report number.",
      "Pick the visit type and add the customer and equipment.",
      "Write what you found, what you did and any parts replaced.",
      "Add a recommendation and next visit date, then download the PDF."
    ],
    sections: [
      {
        heading: "A report that sells the next visit",
        paragraphs: [
          "A good service report is proof of work for the customer and a sales paper for you. When it says \"compressor drawing high current, replace before summer\", the customer remembers you when it fails.",
          "For AMC customers, the report is what they show their own boss. A neat one with a date for the next visit makes renewing the contract easy."
        ]
      },
      {
        heading: "What a service report should include",
        list: [
          "Report number, date and type of visit",
          "AMC or contract number if any",
          "Customer, site and equipment details",
          "Observations, action taken and parts replaced",
          "Condition after service and a recommendation",
          "Next visit date, rating, feedback and signatures"
        ]
      }
    ],
    faqs: [
      {
        question: "Should I give a service report for AMC visits?",
        answer: "Yes. It is the customer's proof that the visit happened, and many AMC contracts ask for one. Keep a copy for renewal time."
      },
      {
        question: "Can I add photos to the report?",
        answer: "This generator is text only, to keep it fast. The TeamShastra app attaches before and after photos to the service report automatically."
      },
      {
        question: "What if the job is not finished?",
        answer: "Set the condition to \"Not working, parts awaited\" and write the next step in the recommendation, so the customer knows what happens next."
      }
    ],
    app: "TeamShastra makes the service report PDF from the closed job, with photos, notes and the technician's name, and shares it on WhatsApp. AMC visits come up as due, so none is missed.",
    feature: "service-report-pdf",
    relatedGuides: ["service-report-format", "amc-contract-format", "reduce-missed-visits-service-business"],
    relatedTools: ["job-card-generator", "amc-contract-generator", "google-review-qr-code-generator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "warranty-card-generator",
    category: "documents",
    name: "Warranty card generator",
    title: "Warranty Card Format: Free Generator PDF | TeamShastra",
    metaDescription:
      "Make a warranty card for your installation or repair work: product, serial numbers, period, what is covered and not covered, and how to claim. Free PDF.",
    h1: "Free warranty card generator",
    intro:
      "Hand over a warranty card with every installation. It shows the customer what is covered and how to reach you, and it saves you from claims for damage you never caused.",
    card: "Warranty card with period, cover, exclusions and how to claim.",
    steps: [
      "Add your business details and a warranty number.",
      "Describe the product or work and add serial numbers.",
      "Choose the period and the valid-until date.",
      "Edit what is covered, not covered and how to claim, then download."
    ],
    sections: [
      {
        heading: "Your warranty vs the maker's warranty",
        paragraphs: [
          "The maker covers the product. You cover your installation: wiring, mounting, settings and workmanship. Saying this on paper avoids the call where a customer expects you to replace a camera that the brand should replace.",
          "Write the exclusions plainly. Power surges, water damage and someone else touching the system are the usual ones."
        ]
      },
      {
        heading: "What a warranty card should list",
        list: [
          "Warranty number and installation date",
          "Product or work, with serial numbers",
          "Warranty period and end date",
          "What is covered and what is not",
          "How to claim, with your phone or WhatsApp",
          "Customer and business signatures"
        ]
      },
      {
        heading: "After a warranty call",
        link: {
          text: "Record each warranty repair with our service report generator and keep it with your copy of the card, so a repeat call shows whether it is the same fault.",
          label: "service report generator",
          href: "/tools/service-report-generator"
        }
      }
    ],
    faqs: [
      {
        question: "How long should my installation warranty be?",
        answer: "One year is common for workmanship. Some installers give longer on cabling. Never promise more than you can support."
      },
      {
        question: "Should I keep a copy?",
        answer: "Yes. Keep the signed copy with the invoice, so you can check the date and serial numbers when a claim comes in."
      },
      {
        question: "Can a warranty card help me get more business?",
        answer: "It keeps your number in the customer's drawer. When something else breaks, they call you first."
      },
      {
        question: "What if a customer claims after the warranty ends?",
        answer: "Check the date on your copy. A few weeks over, and clearly your workmanship? A free fix often earns a referral. A new fault gets your normal visit charge, say ₹350, quoted before you go."
      },
      {
        question: "Does a warranty card need stamp paper?",
        answer: "No. It is a signed, dated promise from your business. It does not replace the maker's warranty or the buyer's legal rights."
      }
    ],
    app: "TeamShastra keeps job history on every customer site, so when a warranty call comes, you can see the installation date, photos, parts and the technician who did it.",
    feature: "customer-management",
    relatedGuides: ["start-cctv-installation-business", "get-more-customers-for-service-business", "amc-contract-format"],
    relatedTools: ["job-card-generator", "amc-contract-generator", "visiting-card-generator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "amc-contract-generator",
    category: "documents",
    name: "AMC contract generator",
    title: "AMC Contract Generator: Free Agreement PDF | TeamShastra",
    metaDescription:
      "Make an annual maintenance contract online: equipment, comprehensive or labour-only, visits, response time, fee and exclusions. Download the AMC PDF free.",
    h1: "Free AMC contract generator",
    intro:
      "Write an annual maintenance contract the customer can read in two minutes. Fill in the equipment, visits, response time and fee, and the terms are drafted for you.",
    card: "Annual maintenance contract with visits, response time, fee and exclusions.",
    steps: [
      "Add your business details and a contract number.",
      "Enter the customer, site and equipment covered.",
      "Choose comprehensive or labour-only, and set visits, response time and fee.",
      "Check the exclusions, then download, print and get it signed."
    ],
    sections: [
      {
        heading: "Comprehensive or non-comprehensive?",
        paragraphs: [
          "A non-comprehensive AMC covers labour and visits; parts are charged when needed. A comprehensive AMC includes parts too, so it costs more and carries more risk for you.",
          "Price a comprehensive AMC only when you know the age and condition of the equipment. Our AMC price calculator has a line for parts risk."
        ]
      },
      {
        heading: "Clauses that prevent fights",
        list: [
          "Exact list of equipment and serial numbers",
          "Number of preventive visits and roughly when",
          "Response time for breakdowns",
          "What is not covered: damage, misuse, shifting, extra gas",
          "Fee, GST and when it is paid",
          "How either side can end the contract"
        ]
      }
    ],
    faqs: [
      {
        question: "Is this AMC contract legally valid?",
        answer: "It is a written agreement signed by both sides. For large contracts or government customers, have a lawyer check it, and follow any format the customer asks for."
      },
      {
        question: "Should GST be charged on an AMC?",
        answer: "If you are registered, AMC services are taxable. The contract shows the fee before GST and says GST is extra."
      },
      {
        question: "How do I price the AMC?",
        answer: "Add up labour for each visit, travel, consumables and expected breakdown calls, then add your margin. The AMC price calculator does this for you."
      }
    ],
    app: "TeamShastra tracks every AMC contract with its visits. Due visits show up on time, the technician closes each one with a service report, and you can see which contracts are coming up for renewal.",
    feature: "amc-contract-management",
    relatedGuides: ["amc-contract-format", "how-to-price-amc-contract", "reduce-missed-visits-service-business"],
    relatedTools: ["amc-price-calculator", "service-report-generator", "quotation-generator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "visiting-card-generator",
    category: "documents",
    name: "Visiting card generator",
    title: "Visiting Card Maker: Free Business Card PDF | TeamShastra",
    metaDescription:
      "Design a visiting card online for your service business: logo, name, services, phone and address. Print 10 on an A4 sheet or save one as a PDF. Free.",
    h1: "Free visiting card maker",
    intro:
      "Make a clean business card in a minute. Print ten on an A4 sheet to cut, or save a single card as a PDF to share on WhatsApp.",
    card: "Business card with logo and services, 10 per A4 sheet to print.",
    steps: [
      "Add your business name, phone, email, address and logo.",
      "Type your name, role and one line of services.",
      "Pick a colour and layout.",
      "Choose 10 per sheet to print, or 1 to share, and download."
    ],
    sections: [
      {
        heading: "What a service business card needs",
        paragraphs: [
          "A customer finds your card weeks later, when something breaks. They need to know what you fix and how to call you. Everything else is extra.",
          "Put your services in one short line: \"AC repair · Installation · AMC\". Keep the phone number large."
        ]
      },
      {
        heading: "Printing tips",
        list: [
          "Print on 300 gsm card paper at a local print shop",
          "Use \"Actual size\" or 100% scale in the print window",
          "Cut along the card edges with a ruler and blade",
          "Keep a few in every technician's bag"
        ]
      },
      {
        heading: "Add a WhatsApp QR on the back",
        link: {
          text: "Many customers would rather message than call. Make a chat link with our WhatsApp link generator, ask the print shop to turn it into a QR, and add \"Scan to book a visit\".",
          label: "WhatsApp link generator",
          href: "/tools/whatsapp-link-generator"
        }
      }
    ],
    faqs: [
      {
        question: "What size is the card?",
        answer: "The standard 3.5 × 2 inch (89 × 51 mm) card. Ten fit on an A4 sheet."
      },
      {
        question: "Can I add a QR code?",
        answer: "Make a UPI or Google review QR with our other tools, and add it to the back of your card at the print shop."
      },
      {
        question: "Is my logo uploaded anywhere?",
        answer: "No. The logo stays in your browser and is used only to draw the card."
      },
      {
        question: "Should I print my own mobile or a separate booking number?",
        answer: "Use a number someone answers every day from 9 to 7. If bookings go to a technician's phone and he leaves, every card you handed out stops working. A prepaid SIM kept for bookings costs about ₹200 a month."
      },
      {
        question: "How many cards should I print first?",
        answer: "Start with 300. On 300 gsm card, a local print shop usually charges ₹400 to ₹800 for that."
      }
    ],
    app: "Once customers call, TeamShastra keeps each one with their sites, jobs and invoices, so the second call gets you a repeat customer instead of a lost phone number.",
    feature: "customer-management",
    relatedGuides: ["get-more-customers-for-service-business", "start-ac-service-business", "get-google-reviews-service-business"],
    relatedTools: ["letterhead-generator", "business-name-generator", "google-review-qr-code-generator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "letterhead-generator",
    category: "documents",
    name: "Letterhead generator",
    title: "Letterhead Maker: Free Letterhead PDF | TeamShastra",
    metaDescription:
      "Make a company letterhead online with your logo, address, phone, email and GSTIN. Choose a colour and layout, then download an A4 letterhead PDF free.",
    h1: "Free letterhead maker",
    intro:
      "A plain A4 letterhead with your logo and details at the top and a footer line. Print it blank or type your letter on it in Word or Google Docs.",
    card: "A4 letterhead with logo, address, GSTIN and a footer line.",
    steps: [
      "Add your business details, GSTIN and logo.",
      "Add a tagline and a footer line if you want them.",
      "Pick a colour and the header layout.",
      "Download the PDF and print blank sheets, or use it as a page background."
    ],
    sections: [
      {
        heading: "When you need a letterhead",
        paragraphs: [
          "Offer letters, experience letters, quotations for large customers, letters to banks and replies to tenders all look more serious on a letterhead. It also tells the reader where to reach you.",
          "Keep it simple: logo, name, address, phone, email and GSTIN. A colour line at the top and bottom is enough decoration."
        ]
      },
      {
        heading: "Using the PDF",
        list: [
          "Print a stack of blank sheets on 100 gsm paper",
          "In Word, insert the PDF as a page background",
          "In Google Docs, put the logo and details in the header",
          "Use our letter generators, which already print your header"
        ]
      },
      {
        heading: "Staff letters on the same header",
        link: {
          text: "For staff paperwork, the experience letter generator and the offer letter generator print your logo and details at the top, so you do not need the PDF behind each letter.",
          label: "experience letter generator",
          href: "/tools/experience-letter-generator"
        }
      }
    ],
    faqs: [
      {
        question: "Should GSTIN be on the letterhead?",
        answer: "It is not required on every letter, but many businesses add it because customers ask for it on quotations and purchase orders."
      },
      {
        question: "What paper size is it?",
        answer: "A4, the size used for most business letters in India."
      },
      {
        question: "Can I change it later?",
        answer: "Yes. Your details stay saved in this browser, so you can come back, change the colour or address and download again."
      },
      {
        question: "Can I make a letterhead without GST registration?",
        answer: "Yes. Leave the GSTIN field empty. Never print a GSTIN that is not yours or has been cancelled. A society or company that checks it on the GST portal will drop your quote."
      },
      {
        question: "Should I print the letterhead in colour?",
        answer: "On a PDF, colour is free. Printed, a local shop may charge ₹2 a page in black and white and ₹8 to ₹10 in colour."
      }
    ],
    app: "In TeamShastra your company details, logo and GSTIN are set once and printed on every quotation, invoice, service report and payslip the app makes.",
    feature: "gst-billing-invoice",
    relatedGuides: ["quotation-format-for-service-jobs", "start-electrical-contracting-business", "gst-registration-for-service-business"],
    relatedTools: ["visiting-card-generator", "offer-letter-generator", "quotation-generator"],
    datePublished: d,
    dateModified: expanded
  }
];
