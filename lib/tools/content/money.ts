import type { Tool } from "../types";

const d = "2026-12-19";
const expanded = "2026-12-21";

export const moneyTools: Tool[] = [
  {
    slug: "profit-margin-calculator",
    category: "money",
    name: "Profit margin calculator",
    title: "Profit Margin Calculator: Margin vs Markup | TeamShastra",
    metaDescription:
      "Find profit margin and markup from cost and selling price, or the price you need for a target margin. Clear examples for service jobs and parts. Free.",
    h1: "Profit margin calculator",
    intro:
      "Enter your cost and either the selling price or the margin you want. See profit, margin and markup together, so you stop mixing them up.",
    card: "Margin and markup from cost and price, or price from a target margin.",
    steps: [
      "Enter your full cost for the job or item.",
      "Choose whether you know the selling price, the margin or the markup.",
      "Enter that number.",
      "Read the price, profit, margin and markup."
    ],
    sections: [
      {
        heading: "Margin and markup are not the same",
        paragraphs: [
          "Markup is profit as a share of cost. Margin is profit as a share of the selling price. A part bought at ₹1,000 and sold at ₹1,400 has a 40% markup but only a 28.57% margin.",
          "Owners who say \"I keep 30%\" often mean markup. If you need a 30% margin, the price is cost ÷ 0.7, not cost × 1.3."
        ]
      },
      {
        heading: "Count every cost",
        paragraphs: [
          "For a service job, cost is not just parts. Add the technician's time, fuel, the helper and a share of rent and phone. Our job profit guide shows how to work it out job by job."
        ]
      }
    ],
    faqs: [
      {
        question: "What is a good profit margin for a service business?",
        answer: "It varies by trade and city. Many small service firms aim for 20–40% on labour and 10–20% on parts. Track your real numbers for a few months before deciding."
      },
      {
        question: "How do I price for a 25% margin?",
        answer: "Divide cost by 0.75. A cost of ₹1,500 needs a price of ₹2,000."
      },
      {
        question: "Should GST be in the cost?",
        answer: "If you claim input tax credit, use cost without GST. If you are not registered, the GST you pay is part of your cost."
      }
    ],
    app: "TeamShastra puts sales, purchases and field expenses against jobs and customers, and its reports show revenue and money in and out, so you can see which work actually makes money.",
    feature: "business-reports-dashboard",
    relatedGuides: ["job-wise-profit-calculation", "how-to-price-a-service-job", "manage-business-expenses"],
    relatedTools: ["service-charge-calculator", "break-even-calculator", "amc-price-calculator"],
    datePublished: d,
    dateModified: d
  },
  {
    slug: "break-even-calculator",
    category: "money",
    name: "Break-even calculator",
    title: "Break-Even Calculator for Service Business | TeamShastra",
    metaDescription:
      "Find how many jobs a month you need to cover rent, salaries and EMIs. Enter fixed costs, charge per job and direct cost per job. Free break-even tool.",
    h1: "Break-even calculator for a service business",
    intro:
      "How many jobs do you need before the month starts making money? Enter your fixed costs and what one job earns you to find out.",
    card: "Jobs per month and per day you need to cover fixed costs.",
    steps: [
      "Add up fixed monthly costs: rent, salaries, EMIs, phone, software.",
      "Enter the average charge per job.",
      "Enter the direct cost of one job: parts, fuel, incentive.",
      "Read break-even jobs per month and per working day."
    ],
    sections: [
      {
        heading: "The formula",
        paragraphs: [
          "Contribution per job = charge − direct cost. Break-even jobs = fixed costs ÷ contribution per job.",
          "Example: ₹1,20,000 fixed costs, ₹1,200 a job, ₹500 direct cost. Each job leaves ₹700, so you need 172 jobs a month, about 6.7 a day over 26 days."
        ]
      },
      {
        heading: "Three ways to break even sooner",
        list: [
          "Raise the charge per job, or add a visit fee",
          "Cut direct cost: plan routes, buy parts in bulk",
          "Do more jobs per technician per day with better scheduling",
          "Sell AMCs, which bring steady work without marketing cost"
        ]
      },
      {
        heading: "Worked example: adding 20 AMCs",
        paragraphs: [
          "Take the same ₹1,20,000 month. You sign 20 AMCs at ₹4,800 a year each, which brings in ₹8,000 a month. If their visits cost ₹3,000 a month in parts and travel, ₹5,000 is left. Now you need (₹1,20,000 − ₹5,000) ÷ ₹700, about 165 jobs instead of 172."
        ],
        link: {
          text: "Price those contracts with the AMC price calculator so each one adds to the month instead of eating a technician's day.",
          label: "AMC price calculator",
          href: "/tools/amc-price-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Are salaries fixed or direct costs?",
        answer: "Monthly salaries are fixed costs, because you pay them whatever the job count. Per-job incentives are direct costs."
      },
      {
        question: "How often should I check break-even?",
        answer: "Whenever a fixed cost changes, such as a new hire, a new vehicle or a rent rise."
      },
      {
        question: "What if my jobs have very different prices?",
        answer: "Use the average charge and average direct cost from last month's jobs."
      },
      {
        question: "Should my own salary count as a fixed cost?",
        answer: "Yes. If your household needs ₹40,000 a month, add it. Leave it out and the calculator will say you broke even in a month you worked for free."
      }
    ],
    app: "TeamShastra's reports show jobs done, technician performance, revenue and expenses for the month, so you can see how close you are to break-even before the month ends.",
    feature: "business-reports-dashboard",
    relatedGuides: ["handle-more-service-calls-per-day", "job-wise-profit-calculation", "manage-business-expenses"],
    relatedTools: ["profit-margin-calculator", "service-charge-calculator", "business-loan-emi-calculator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "business-loan-emi-calculator",
    category: "money",
    name: "Business loan EMI calculator",
    title: "Business Loan EMI Calculator with Schedule | TeamShastra",
    metaDescription:
      "Calculate the EMI for a business, vehicle or equipment loan. See monthly EMI, total interest, total payment and a year-by-year repayment schedule. Free.",
    h1: "Business loan EMI calculator",
    intro:
      "Planning a van, tools or working capital loan? Enter the amount, interest rate and tenure to see the EMI and the full cost of the loan.",
    card: "EMI, total interest and a year-by-year repayment schedule.",
    steps: [
      "Enter the loan amount.",
      "Enter the yearly interest rate the lender quoted.",
      "Enter the tenure in years.",
      "Read the EMI, total interest and schedule."
    ],
    sections: [
      {
        heading: "The EMI formula",
        paragraphs: [
          "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where P is the loan, r the monthly rate (yearly rate ÷ 12 ÷ 100) and n the number of months.",
          "Example: ₹5,00,000 at 12% for 3 years is an EMI of about ₹16,607, with about ₹97,857 paid as interest."
        ]
      },
      {
        heading: "Before you sign",
        list: [
          "Ask for the processing fee and any prepayment charges",
          "Check whether the rate is fixed or floating",
          "Add the EMI to your fixed costs and re-check break-even",
          "Compare the reducing-balance rate, not a flat rate"
        ]
      },
      {
        heading: "Worked example: a ₹6,00,000 service van",
        paragraphs: [
          "You borrow ₹6,00,000 at 11% for 4 years. The EMI is about ₹15,507 and interest about ₹1,44,351. Over 5 years the EMI falls to about ₹13,045, but interest rises to about ₹1,82,727. That is roughly ₹38,400 extra for a ₹2,462 smaller EMI."
        ],
        link: {
          text: "If the van does 120 jobs a month, the 4-year EMI adds about ₹130 to each job. Add that to the travel line in the service charge calculator before you fix your rates.",
          label: "service charge calculator",
          href: "/tools/service-charge-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Is this a flat or reducing-balance EMI?",
        answer: "Reducing balance, which is how banks quote most loans. A flat rate looks lower but costs more."
      },
      {
        question: "Can I see month-by-month figures?",
        answer: "The table shows each year. Your lender's schedule will match it closely if the rate and tenure are the same."
      },
      {
        question: "Does it include GST on fees?",
        answer: "No. Processing fees and GST on them are separate; ask the lender."
      },
      {
        question: "Is a shorter tenure always better?",
        answer: "Only if you can pay the higher EMI in a slow month. AC work drops in December and January, so test the EMI against those months, not the summer peak."
      }
    ],
    app: "Record loan EMIs as bank payments in TeamShastra, next to sales and expenses, so your money in and out report shows the real picture each month.",
    feature: "staff-cash-bank-accounts",
    relatedGuides: ["manage-business-expenses", "start-ac-service-business", "start-cctv-installation-business"],
    relatedTools: ["break-even-calculator", "profit-margin-calculator", "gst-calculator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "amc-price-calculator",
    category: "money",
    name: "AMC price calculator",
    title: "AMC Price Calculator: How Much to Charge | TeamShastra",
    metaDescription:
      "Price an annual maintenance contract from visits, labour, travel, consumables, breakdown calls and parts risk, plus your margin. Free AMC pricing tool.",
    h1: "AMC price calculator",
    intro:
      "Stop guessing AMC prices. Add up what the contract will really cost you over the year, add your margin, and get a quote rounded to the nearest ₹100.",
    card: "Yearly AMC quote from visits, labour, travel and parts risk.",
    steps: [
      "Enter units covered, visits a year and minutes per unit.",
      "Add expected breakdown calls.",
      "Enter technician cost per hour, travel and consumables.",
      "Add parts risk for comprehensive AMCs, set your margin and read the quote."
    ],
    sections: [
      {
        heading: "What goes into the price",
        list: [
          "Labour: units × visits × time per unit × hourly cost",
          "Travel for every preventive visit and breakdown call",
          "Consumables such as cleaning chemicals and filters",
          "Breakdown calls at about 1.5 hours each",
          "Parts risk, only for comprehensive contracts",
          "Your margin on top of the total cost"
        ]
      },
      {
        heading: "Worked example",
        paragraphs: [
          "Three ACs, four visits, an hour per unit, ₹250 an hour, ₹150 travel, ₹200 consumables and one breakdown call: cost is about ₹6,525. At a 30% margin the quote rounds up to ₹9,400 a year, or about ₹3,133 per AC, before GST."
        ]
      },
      {
        heading: "Margin, not markup",
        paragraphs: ["The margin here is a share of the final quote. A 30% margin on ₹6,525 of cost gives ₹9,321, not ₹8,483."],
        link: {
          text: "The profit margin calculator shows both numbers side by side.",
          label: "profit margin calculator",
          href: "/tools/profit-margin-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "How do I find my technician's cost per hour?",
        answer: "Monthly salary plus a share of vehicle and phone costs, divided by working hours. ₹18,000 for 26 days of 8 hours is about ₹87 an hour before overheads; with overheads, many firms use ₹200–300."
      },
      {
        question: "Should comprehensive AMCs cost much more?",
        answer: "Yes. You carry the parts risk. Price it only after checking the age and condition of the equipment."
      },
      {
        question: "Is the quote with or without GST?",
        answer: "Without GST. Add GST on the quotation if you are registered."
      },
      {
        question: "How do I check whether last year's AMC made money?",
        answer: "Add up what it really took. An RO AMC sold at ₹2,500 that needed 4 visits and 2 breakdown calls at ₹300 each, plus ₹450 of filters, cost you ₹2,250. That leaves ₹250, so raise the renewal price or drop a visit."
      }
    ],
    app: "TeamShastra tracks each AMC contract and its visits, so you can compare what you charged with the visits and parts it really took, and price the renewal better.",
    feature: "amc-contract-management",
    relatedGuides: ["how-to-price-amc-contract", "amc-contract-format", "ro-service-business-guide"],
    relatedTools: ["amc-contract-generator", "quotation-generator", "service-charge-calculator"],
    datePublished: d,
    dateModified: expanded
  },
  {
    slug: "service-charge-calculator",
    category: "money",
    name: "Service charge calculator",
    title: "Service Charge Calculator: Price a Repair Job | TeamShastra",
    metaDescription:
      "Price a repair or installation job: technician time, travel, parts markup, overheads, margin and GST. See the customer price and your profit. Free tool.",
    h1: "Service charge calculator",
    intro:
      "Work out what to charge for a job so that every visit pays for the technician, the travel, your overheads and leaves a profit.",
    card: "Customer price for a job from time, parts, overheads, margin and GST.",
    steps: [
      "Enter hours on site and the number of technicians.",
      "Enter the technician cost per hour and travel.",
      "Add parts at your cost and your markup on parts.",
      "Set overheads, margin and GST, then read the price."
    ],
    sections: [
      {
        heading: "How the price is built",
        list: [
          "Labour cost = hours × technicians × cost per hour",
          "Add travel, then overheads as a share of labour and travel",
          "Add your margin to get the service charge",
          "Add parts with your markup",
          "Add GST for the final price"
        ]
      },
      {
        heading: "Show parts and labour separately",
        paragraphs: [
          "Customers accept a parts price they can check online. They argue about labour. Writing \"Service charge ₹650\" as its own line on the bill makes it look like what it is: skilled work, not a mark-up on a capacitor."
        ]
      },
      {
        heading: "Worked example: a split AC PCB repair",
        paragraphs: [
          "Your technician spends 1.5 hours on site at ₹250 an hour, and travel costs ₹150. Labour plus travel is ₹525. Add 20% overheads to get ₹630, then a 30% margin: ₹630 ÷ 0.7 = ₹900 service charge. The PCB costs you ₹2,400, or ₹2,640 with a 10% markup. Before tax the bill is ₹3,540, and 18% GST takes it to ₹4,177. You keep about ₹510."
        ],
        link: {
          text: "Then check the month. If most jobs leave less than this, the break-even calculator shows how many you need to cover rent and salaries.",
          label: "break-even calculator",
          href: "/tools/break-even-calculator"
        }
      }
    ],
    faqs: [
      {
        question: "Should I charge a visit fee?",
        answer: "Many firms charge a visit or inspection fee that is adjusted against the job if the customer goes ahead. It covers trips that end with \"I'll think about it\"."
      },
      {
        question: "What markup should I add on parts?",
        answer: "10–20% is common for small parts. Lower it for expensive parts that customers compare online."
      },
      {
        question: "What overhead percentage should I use?",
        answer: "Add up a month of rent, phone, vehicle upkeep and software, and divide by a month of labour cost. Many small firms land between 10% and 25%."
      }
    ],
    app: "In TeamShastra, parts and service lines go straight from the job to the invoice, and job-wise reports show what each job earned once expenses are in.",
    feature: "job-work-order-management",
    relatedGuides: ["how-to-price-a-service-job", "job-wise-profit-calculation", "handle-more-service-calls-per-day"],
    relatedTools: ["profit-margin-calculator", "quotation-generator", "amc-price-calculator"],
    datePublished: d,
    dateModified: expanded
  }
];
