import type { Tool } from "../types";

const d = "2026-12-19";

export const gstTools: Tool[] = [
  {
    slug: "gst-calculator",
    category: "gst",
    name: "GST calculator",
    title: "GST Calculator: Add or Remove GST Online | TeamShastra",
    metaDescription:
      "Add GST to a price or take GST out of a GST-inclusive amount at 5%, 18%, 40% or older slabs. See CGST, SGST or IGST and the total in words. Free.",
    h1: "GST calculator: add or remove GST",
    intro:
      "Type an amount and a rate. Add GST to get the final price, or remove GST to find the taxable value hidden in a price that already includes tax.",
    card: "Add or remove GST, with CGST + SGST or IGST split.",
    steps: [
      "Type the amount.",
      "Choose Add GST or Remove GST.",
      "Pick the GST rate and whether the supply is within your state or to another state.",
      "Read the taxable value, the tax split and the total."
    ],
    sections: [
      {
        heading: "The formulas",
        list: [
          "Add GST: GST = amount × rate ÷ 100; total = amount + GST",
          "Remove GST: taxable value = amount × 100 ÷ (100 + rate); GST = amount − taxable value",
          "Within your state: CGST and SGST are half each",
          "To another state: the whole tax is IGST"
        ]
      },
      {
        heading: "GST rates after the 2025 change",
        paragraphs: [
          "From 22 September 2025 most goods and services moved to two main rates, 5% and 18%, with 40% for a short list of luxury and sin goods. The 12% and 28% slabs are still in the list for checking older bills. Always check the rate for your item or service on the CBIC rate notifications or with your CA."
        ]
      }
    ],
    faqs: [
      {
        question: "How do I remove 18% GST from a price?",
        answer: "Divide by 1.18. ₹1,180 including 18% GST is ₹1,000 taxable value plus ₹180 GST."
      },
      {
        question: "What is the GST on ₹10,000 at 18%?",
        answer: "₹1,800, making the total ₹11,800. Within your state that is ₹900 CGST and ₹900 SGST."
      },
      {
        question: "Which GST rate applies to repair and maintenance services?",
        answer: "Most repair and maintenance services are taxed at 18%, but rates depend on the exact service. Check the SAC and rate for your work."
      }
    ],
    app: "TeamShastra applies the GST rate on every invoice line, splits CGST, SGST and IGST by place of supply, and gives your CA GSTR-1 and GSTR-3B ready exports at month end.",
    feature: "gst-billing-invoice",
    relatedGuides: ["gst-invoice-format-for-service-business", "gstr-1-vs-gstr-3b", "gst-on-unpaid-invoices"],
    relatedTools: ["gst-invoice-generator", "amount-in-words-converter", "gstin-validator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "amount-in-words-converter",
    category: "gst",
    name: "Amount in words converter",
    title: "Amount in Words Converter: Rupees to Words | TeamShastra",
    metaDescription:
      "Convert any rupee amount to words for cheques and invoices, in the Indian system with lakh and crore, including paise. Copy with one tap. Free tool.",
    h1: "Amount in words converter (rupees)",
    intro:
      "Type a number and get it in words the way Indian cheques and bills write it: \"Rupees One Lakh Twenty Five Thousand Four Hundred Fifty and Fifty Paise Only\".",
    card: "Rupees in words with lakh, crore and paise, ready to copy.",
    steps: [
      "Type the amount, with paise after the decimal point if any.",
      "Copy the version you need: cheque style or sentence case.",
      "Check the number again before you write the cheque."
    ],
    sections: [
      {
        heading: "Indian system vs international",
        paragraphs: [
          "Indian documents count in thousands, lakhs and crores: 1,25,45,000 is One Crore Twenty Five Lakh Forty Five Thousand. The international system groups by thousands and millions: 12,545,000 is Twelve Million Five Hundred Forty Five Thousand. The tool shows both."
        ]
      },
      {
        heading: "Writing amounts on cheques",
        list: [
          "Start with \"Rupees\" and end with \"Only\"",
          "Write paise only if there are any",
          "Leave no gap before the first word, and draw a line after \"Only\"",
          "Make sure the words and figures match exactly"
        ]
      },
      {
        heading: "Worked example: a CCTV bill with GST",
        paragraphs: [
          "Suppose you quote ₹18,500 for a 4-camera CCTV job and add 18% GST of ₹3,330. The customer pays ₹21,830, so the bill reads \"Rupees Twenty One Thousand Eight Hundred Thirty Only\". Write the words for the final amount due, after GST and any discount, not for the subtotal."
        ],
        link: {
          text: "Making the bill itself? Our bill generator prints the total in words under the figure, so the two always match.",
          label: "bill generator",
          href: "/tools/bill-generator"
        }
      }
    ],
    faqs: [
      {
        question: "How do I write 1,50,000 in words?",
        answer: "Rupees One Lakh Fifty Thousand Only."
      },
      {
        question: "Should I write \"and\" in the amount?",
        answer: "Indian cheques usually skip \"and\" between hundreds and tens. The tool uses \"and\" only before paise."
      },
      {
        question: "How big a number can it convert?",
        answer: "Up to thousands of crores, which covers any cheque or invoice."
      },
      {
        question: "What happens if the words and figures on a cheque differ?",
        answer: "Under the Negotiable Instruments Act, the amount in words is the one that counts. In practice many banks return such a cheque, and CTS cheques accept no corrections except the date. Tear it up and write a new one."
      }
    ],
    app: "Every TeamShastra invoice, receipt and payslip prints the total in words automatically, so you never type it by hand.",
    feature: "gst-billing-invoice",
    relatedGuides: ["gst-invoice-format-for-service-business", "salary-slip-format", "quotation-format-for-service-jobs"],
    relatedTools: ["gst-invoice-generator", "payment-receipt-generator", "gst-calculator"],
    datePublished: d,
    dateModified: "2026-12-21"
  },
  {
    slug: "gstin-validator",
    category: "gst",
    name: "GSTIN checker",
    title: "GSTIN Checker: Check GST Number Format | TeamShastra",
    metaDescription:
      "Check a GST number for typing mistakes offline: 15-character format, state code, PAN and check digit. See the state and business type from the GSTIN.",
    h1: "GSTIN checker",
    intro:
      "Paste a customer's or supplier's GST number to catch typing mistakes before it goes on an invoice. The check runs in your browser.",
    card: "Check a GST number's format, state code, PAN and check digit.",
    steps: [
      "Paste or type the 15-character GSTIN.",
      "See whether the format and check digit are right.",
      "Read the state, PAN and business type it contains.",
      "For active or cancelled status, open the GST portal search."
    ],
    sections: [
      {
        heading: "How a GSTIN is built",
        list: [
          "Characters 1–2: state code (27 is Maharashtra, 29 is Karnataka)",
          "Characters 3–12: the business's PAN",
          "Character 13: registration number under that PAN in the state",
          "Character 14: Z by default",
          "Character 15: a check digit worked out from the first 14"
        ]
      },
      {
        heading: "What this check can and cannot tell you",
        paragraphs: [
          "A wrong check digit almost always means a typing mistake, so this catches most errors on invoices. It cannot tell whether the GSTIN is active, cancelled or belongs to the name on the bill. Use the search on the GST portal for that, especially before claiming input tax credit."
        ]
      }
    ],
    faqs: [
      {
        question: "Can this tool tell me if a GSTIN is active?",
        answer: "No. It checks format only, offline. Use the GST portal's Search Taxpayer page for status and the registered name."
      },
      {
        question: "Why does a wrong GSTIN matter?",
        answer: "If you put a wrong GSTIN on a B2B invoice, the customer may not get input tax credit, and you may need to amend your return."
      },
      {
        question: "What does the 4th letter of the PAN mean?",
        answer: "It shows the type of holder: P for an individual, C for a company, F for a firm or LLP, H for a HUF, and so on."
      }
    ],
    app: "TeamShastra stores each customer's GSTIN once and puts it on every invoice, so B2B details in your GSTR-1 export stay consistent.",
    feature: "gst-reports-ca-export",
    relatedGuides: ["gst-registration-for-service-business", "gst-invoice-format-for-service-business", "gstr-1-vs-gstr-3b"],
    relatedTools: ["gst-invoice-generator", "gst-calculator", "gst-due-date-calendar"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "gst-due-date-calendar",
    category: "gst",
    name: "GST, TDS, PF due date calendar",
    title: "GST, TDS, PF, ESI Due Date Calendar 2027 | TeamShastra",
    metaDescription:
      "See your GSTR-1, GSTR-3B, QRMP, TDS, PF, ESI and advance tax due dates for the next 12 months and add them all to Google Calendar with reminders. Free.",
    h1: "GST, TDS, PF and ESI due date calendar",
    intro:
      "Tick what applies to your business and see every regular due date for the next 12 months. Add them all to your phone's calendar with a reminder two days before.",
    card: "Your next 12 months of GST, TDS, PF and ESI dates, into your calendar.",
    steps: [
      "Pick monthly GST, quarterly QRMP or not registered.",
      "Tick TDS, PF, ESI and advance tax if they apply.",
      "Check the list. The next date is shown at the top.",
      "Press \"Add all to my calendar\" or add single dates to Google Calendar."
    ],
    sections: [
      {
        heading: "Dates used",
        list: [
          "GSTR-1: 11th of next month (monthly) or 13th after the quarter (QRMP)",
          "GSTR-3B: 20th of next month, or 22nd or 24th after the quarter for QRMP depending on the state",
          "QRMP tax payment (PMT-06): 25th of the next month for the first two months of a quarter",
          "TDS deposit: 7th of next month; 30 April for tax deducted in March",
          "TDS returns: 31 July, 31 October, 31 January and 31 May",
          "PF and ESI: 15th of next month",
          "Advance tax: 15 June, 15 September, 15 December and 15 March",
          "GSTR-9: 31 December, for turnover above ₹2 crore"
        ]
      },
      {
        heading: "Always confirm on the portal",
        paragraphs: [
          "These are the regular dates in the rules. The government often extends a date by notification, and professional tax dates differ by state, so they are not included. Check the GST, income tax, EPFO and ESIC portals or ask your CA, and file two or three days early: portals are slow on the last day."
        ]
      }
    ],
    faqs: [
      {
        question: "Does the calendar update when dates are extended?",
        answer: "The downloaded file does not change by itself. When an extension is announced, open this page again and download a fresh calendar."
      },
      {
        question: "Is my choice saved?",
        answer: "Yes, in this browser only, so the next time you open the page your dates are ready."
      },
      {
        question: "Which GST scheme am I on?",
        answer: "Businesses with turnover up to ₹5 crore can choose QRMP, filing returns every quarter and paying tax every month. Ask your CA or check your GST portal profile."
      }
    ],
    app: "TeamShastra keeps sales, purchases, salary and expenses in one place, so the monthly pack for your CA is a few exports: a GST workbook, GSTR-1 and GSTR-3B data, TDS details and the salary sheet.",
    feature: "gst-reports-ca-export",
    relatedGuides: ["compliance-calendar-small-business", "gstr-1-vs-gstr-3b", "pf-esi-rules-for-small-business"],
    relatedTools: ["pf-esi-calculator", "gst-calculator", "gstin-validator"],
    legal: true,
    datePublished: d,
    dateModified: d
  }
];
