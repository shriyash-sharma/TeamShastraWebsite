import type { Tool } from "../types";

const d = "2026-12-19";

export const salaryTools: Tool[] = [
  {
    slug: "salary-calculator-per-day",
    category: "salary",
    name: "Per-day salary calculator",
    title: "Per Day Salary Calculator: 26 vs 30 Days | TeamShastra",
    metaDescription:
      "Work out one day's salary and this month's pay after unpaid leave and half days. Compare the 26-day, 30-day and actual-days methods side by side. Free.",
    h1: "Per-day salary calculator",
    intro:
      "Enter the monthly salary and the unpaid days. You get one day's pay, the amount cut and the salary for the month, with all three divisors compared.",
    card: "Day's pay and month's salary after leave, 26 vs 30 vs actual days.",
    steps: [
      "Type the monthly salary.",
      "Pick the divisor you use: 26, 30 or actual days in the month.",
      "Choose the month and enter unpaid days and half days.",
      "Read the pay for the month and compare the methods below it."
    ],
    sections: [
      {
        heading: "The formula",
        paragraphs: [
          "Per-day salary = monthly salary ÷ divisor. Pay for the month = monthly salary − (per-day salary × unpaid days). A half day counts as 0.5.",
          "For ₹18,000 on the 26-day method with 2 unpaid days: one day is ₹692.31, the cut is ₹1,384.62 and the pay is ₹16,615.38. On the 30-day method the same month pays ₹16,800."
        ]
      },
      {
        heading: "Which divisor should you use?",
        paragraphs: [
          "None is wrong. Dividing by 26 treats Sundays as already paid, so each missed day costs more. Dividing by 30 is gentler. Actual days changes every month, which confuses people. We could not find an official rule that picks one for private small businesses, so choose one, write it in the appointment letter and keep it.",
          "Check that the per-day figure stays above the minimum wage notified for your state and the type of work."
        ]
      }
    ],
    faqs: [
      {
        question: "Should I divide salary by 26 or 30?",
        answer: "Either works if you use it every month and staff know it. 26 days makes each absence cost a bit more; 30 days is gentler. Write it in the appointment letter."
      },
      {
        question: "How do I count half days?",
        answer: "Enter them in the half-days box. Each one cuts half a day's pay."
      },
      {
        question: "How do I pay someone who joined mid-month?",
        answer: "Count the days they were with you. With calendar days, count every day from joining; with 26 days, count only working days so the weekly off isn't paid twice."
      }
    ],
    app: "TeamShastra does this sum for every person every month, from real punch-in data: present, half day, leave, weekly off and holidays. You pick Monthly, Per day or Hourly wages once.",
    feature: "staff-salary-payroll",
    relatedGuides: ["staff-salary-calculation-per-day", "salary-slip-format", "overtime-calculation-for-staff"],
    relatedTools: ["salary-slip-generator", "overtime-calculator", "attendance-sheet-generator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "overtime-calculator",
    category: "salary",
    name: "Overtime calculator",
    title: "Overtime Calculator India: Double Rate OT Pay | TeamShastra",
    metaDescription:
      "Calculate overtime pay for monthly, daily or hourly staff at twice the normal rate, as the Code on Wages requires. See the hourly rate and OT amount.",
    h1: "Overtime calculator for Indian staff",
    intro:
      "Find the normal hourly rate from a monthly, daily or hourly wage, then the overtime pay at twice that rate for the extra hours.",
    card: "Overtime pay at 2× the hourly rate for monthly, daily or hourly staff.",
    steps: [
      "Pick how the person is paid: monthly, per day or per hour.",
      "Enter the pay and, for monthly staff, the days in a salary month.",
      "Enter normal hours a day and the overtime hours.",
      "Read the overtime rate and the overtime pay."
    ],
    sections: [
      {
        heading: "The overtime formula",
        paragraphs: [
          "Hourly rate = per-day pay ÷ normal hours. Overtime pay = hourly rate × 2 × overtime hours. The Code on Wages says overtime must be paid at not less than twice the normal rate.",
          "Example: ₹15,600 a month, 26 days, 8 hours. Per-day pay is ₹600, hourly ₹75, overtime ₹150 an hour. Six extra hours means ₹900."
        ]
      },
      {
        heading: "Use the same divisor everywhere",
        paragraphs: [
          "If you divide by 26 to cut pay for absence, divide by 26 for overtime too. Staff notice when the rule changes depending on who benefits.",
          "Record overtime on the day it happens, with the job and who approved it. A check-out time in an app beats memory at month end."
        ]
      }
    ],
    faqs: [
      {
        question: "What is the overtime rate in India?",
        answer: "At least twice the normal wage rate for each hour beyond normal working hours, under section 14 of the Code on Wages."
      },
      {
        question: "Can I give a day off instead of overtime pay?",
        answer: "The Code talks about overtime wages, not swaps. Check with your CA before replacing overtime pay with leave."
      },
      {
        question: "How do I calculate overtime for daily-wage workers?",
        answer: "Divide the day's wage by the normal hours to get the hourly rate, then double it. ₹640 for 8 hours is ₹80 an hour, so overtime is ₹160 an hour."
      }
    ],
    app: "TeamShastra records check-in and check-out times and lets you add overtime to the salary month. The payslip shows overtime on its own line, so there is nothing to argue about.",
    feature: "staff-salary-payroll",
    relatedGuides: ["overtime-calculation-for-staff", "staff-salary-calculation-per-day", "salary-slip-format"],
    relatedTools: ["salary-calculator-per-day", "salary-slip-generator", "ctc-to-in-hand-salary-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "ctc-to-in-hand-salary-calculator",
    category: "salary",
    name: "CTC to in-hand salary calculator",
    title: "CTC to In-Hand Salary Calculator 2026 | TeamShastra",
    metaDescription:
      "Convert yearly CTC to monthly in-hand salary: employer PF, gratuity, employee PF, ESI, professional tax and new-regime income tax with the 50% wage rule.",
    h1: "CTC to in-hand salary calculator",
    intro:
      "Enter the yearly CTC and see the monthly take-home after PF, ESI, professional tax and an estimate of income tax under the new regime.",
    card: "Monthly take-home from CTC after PF, ESI, PT and income tax.",
    steps: [
      "Type the yearly CTC.",
      "Set Basic + DA as a share of gross. 50% matches the Labour Codes.",
      "Choose how PF is worked out and whether employer PF and gratuity sit inside the CTC.",
      "Enter professional tax for your state and read the in-hand salary."
    ],
    sections: [
      {
        heading: "How CTC becomes in-hand",
        list: [
          "CTC includes your cost as employer: employer PF and sometimes gratuity",
          "Take those out to get the gross salary",
          "From gross, take out employee PF (12% of PF wages), ESI if gross is ₹21,000 or less, and professional tax",
          "Take out the monthly share of income tax",
          "What is left is the in-hand salary"
        ]
      },
      {
        heading: "Tax assumptions",
        paragraphs: [
          "Income tax uses the new regime with a ₹75,000 standard deduction, the slabs shown under the result, the rebate that makes taxable income up to ₹12 lakh tax-free, and 4% cess. Surcharge, old-regime deductions and other income are not included, so treat the tax as an estimate and confirm with your CA.",
          "The 50% rule: under the Labour Codes, if allowances are more than half of total pay, the extra counts as wages. The calculator applies this before working out PF."
        ]
      }
    ],
    faqs: [
      {
        question: "Why is in-hand salary lower than CTC ÷ 12?",
        answer: "CTC includes the employer's PF and sometimes gratuity, which you never receive monthly. Then employee PF, ESI, professional tax and income tax come out of gross."
      },
      {
        question: "Does this use the old or new tax regime?",
        answer: "The new regime, which is the default. Under the old regime, deductions like 80C and HRA change the tax, so ask your CA for that comparison."
      },
      {
        question: "How much professional tax should I enter?",
        answer: "It depends on the state and salary. Many states charge up to ₹200 a month; some have none. Enter 0 if your state has no professional tax."
      }
    ],
    app: "TeamShastra's staff salary can add indicative PF, ESI, professional tax or TDS to each payslip, so staff see where their money goes. It is not a tax filing, but it keeps the numbers in front of everyone.",
    feature: "staff-salary-payroll",
    relatedGuides: ["pf-esi-rules-for-small-business", "salary-slip-format", "retain-good-employees-small-business"],
    relatedTools: ["pf-esi-calculator", "salary-slip-generator", "gratuity-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "pf-esi-calculator",
    category: "salary",
    name: "PF and ESI calculator",
    title: "PF and ESI Calculator 2026: Employer Share | TeamShastra",
    metaDescription:
      "Calculate PF and ESI for your staff: employee 12%, EPS 8.33%, EPF, EDLI and admin charges on the ₹25,000 wage ceiling, plus ESI at 0.75% and 3.25%.",
    h1: "PF and ESI calculator for employers",
    intro:
      "See what to cut from each employee's pay and what you add on top for PF and ESI, with totals for all staff on the same salary.",
    card: "Employee and employer PF and ESI shares on the 2026 wage limits.",
    steps: [
      "Enter Basic + DA and gross monthly wages.",
      "Keep the 50% wage rule and the ₹25,000 PF cap ticked unless your CA says otherwise.",
      "Enter how many staff earn this amount.",
      "Read the employee cut, your cost and the total to deposit."
    ],
    sections: [
      {
        heading: "PF rates used",
        paragraphs: [
          "EPFO raised the wage ceiling from ₹15,000 to ₹25,000 a month from 17 September 2026. The employee pays 12% of PF wages. Your 12% splits into 8.33% to the pension scheme (on wages up to the ceiling) and the rest to EPF, plus 0.50% for EDLI and 0.50% admin charges.",
          "PF is compulsory once you have 20 or more employees."
        ]
      },
      {
        heading: "ESI rates used",
        paragraphs: [
          "ESIC covers employees earning up to ₹21,000 a month (₹25,000 for persons with disability) once you have 10 or more employees. The employee pays 0.75% of gross wages and you pay 3.25%. ESIC rounds contributions up to the next rupee."
        ]
      }
    ],
    faqs: [
      {
        question: "What is the PF wage ceiling now?",
        answer: "₹25,000 a month, effective 17 September 2026. Contributions are calculated on wages up to the ceiling unless you choose to pay on higher wages."
      },
      {
        question: "Is ESI calculated on basic or gross?",
        answer: "On gross wages for the month. PF is on Basic + DA (with the Labour Codes' 50% rule)."
      },
      {
        question: "When is PF and ESI paid?",
        answer: "Every month, for the previous month's wages, usually by the 15th. Our due-date calendar can remind you."
      }
    ],
    app: "TeamShastra can show indicative PF and ESI on each payslip and keeps the salary sheet your accountant needs to file returns. It does not file on the EPFO or ESIC portals.",
    feature: "staff-salary-payroll",
    relatedGuides: ["pf-esi-rules-for-small-business", "compliance-calendar-small-business", "salary-slip-format"],
    relatedTools: ["ctc-to-in-hand-salary-calculator", "gst-due-date-calendar", "salary-slip-generator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "gratuity-calculator",
    category: "salary",
    name: "Gratuity calculator",
    title: "Gratuity Calculator: 15/26 Formula, 2026 Rules | TeamShastra",
    metaDescription:
      "Calculate gratuity from last Basic + DA and years of service with the 15/26 formula. Covers 5-year and fixed-term 1-year eligibility and the ₹20 lakh limit.",
    h1: "Gratuity calculator",
    intro:
      "Enter the last monthly Basic + DA and the years of service. The calculator rounds part years, checks eligibility and gives the gratuity amount.",
    card: "Gratuity from last wages and service, with eligibility check.",
    steps: [
      "Enter the last monthly Basic + DA.",
      "Enter completed years and extra months of service.",
      "Pick permanent or fixed-term employment.",
      "Read the gratuity and the working."
    ],
    sections: [
      {
        heading: "The formula",
        paragraphs: [
          "Gratuity = last monthly wages × 15 × years of service ÷ 26. Fifteen days' wages for each year, with a month taken as 26 working days. A part year of more than six months counts as a full year.",
          "Example: ₹25,000 wages and 7 years 8 months of service. That counts as 8 years, so gratuity is 25,000 × 15 × 8 ÷ 26 = ₹1,15,385."
        ]
      },
      {
        heading: "Who is eligible",
        paragraphs: [
          "Permanent employees qualify after five years of continuous service. Under the Code on Social Security, fixed-term employees qualify after one year. Death or disablement removes the minimum service rule.",
          "Gratuity up to ₹20 lakh is tax-free for most private employees. Remember the Labour Codes' 50% rule when deciding what counts as wages."
        ]
      }
    ],
    faqs: [
      {
        question: "Is gratuity paid before 5 years?",
        answer: "For fixed-term employees, after one year under the Code on Social Security. For permanent staff, after five years, except on death or disablement."
      },
      {
        question: "Why divide by 26?",
        answer: "The formula treats a month as 26 working days, so 15 days' wages is 15/26 of a month's pay."
      },
      {
        question: "Does a small business have to pay gratuity?",
        answer: "Gratuity applies to establishments with 10 or more employees. Once it applies, it continues even if staff numbers fall. Check with your CA."
      }
    ],
    app: "TeamShastra keeps each person's joining date and pay history, so years of service and last wages are on record when someone leaves.",
    feature: "staff-salary-payroll",
    relatedGuides: ["retain-good-employees-small-business", "pf-esi-rules-for-small-business", "salary-advance-rules-for-employers"],
    relatedTools: ["leave-encashment-calculator", "relieving-letter-generator", "ctc-to-in-hand-salary-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "bonus-calculator",
    category: "salary",
    name: "Bonus calculator",
    title: "Statutory Bonus Calculator: 8.33% to 20% | TeamShastra",
    metaDescription:
      "Calculate statutory bonus for staff earning up to ₹21,000 a month: 8.33% minimum to 20% maximum on the ₹7,000 or minimum wage ceiling. Free calculator.",
    h1: "Statutory bonus calculator",
    intro:
      "Work out the yearly bonus for an employee from their monthly wages, months worked and the bonus rate you pay.",
    card: "Yearly statutory bonus at 8.33% to 20% on the wage ceiling.",
    steps: [
      "Enter monthly Basic + DA.",
      "Enter the months worked in the year.",
      "Pick the bonus rate.",
      "Set the ceiling to your state's minimum wage if it is above ₹7,000."
    ],
    sections: [
      {
        heading: "How statutory bonus is worked out",
        paragraphs: [
          "Employees earning up to ₹21,000 a month who worked at least 30 days in the year are eligible. Bonus is between 8.33% and 20% of wages, where wages are capped at ₹7,000 a month or the minimum wage for the job, whichever is higher.",
          "Example: wages ₹15,000, ceiling ₹7,000, 12 months, 8.33%. Bonus = 7,000 × 12 × 8.33% = ₹6,997.20."
        ]
      },
      {
        heading: "Festival bonus vs statutory bonus",
        paragraphs: [
          "Many owners give a Diwali bonus. If it is paid as part of the yearly bonus, it can count towards the statutory amount. Write down what it is when you pay it, and show it on the payslip."
        ]
      }
    ],
    faqs: [
      {
        question: "What is the minimum bonus?",
        answer: "8.33% of wages (capped at the calculation ceiling) for the year, even if the business made a loss, once bonus rules apply to you."
      },
      {
        question: "Which businesses must pay bonus?",
        answer: "The Code on Wages covers bonus for establishments that meet its size rules. Ask your CA whether it applies to your business."
      },
      {
        question: "When should bonus be paid?",
        answer: "Within eight months of the close of the accounting year. Many businesses pay it before Diwali."
      }
    ],
    app: "Bonus can be added to a salary month in TeamShastra and shows on the payslip as its own line, so staff see it was paid and when.",
    feature: "salary-advance-payslip",
    relatedGuides: ["retain-good-employees-small-business", "salary-slip-format", "pf-esi-rules-for-small-business"],
    relatedTools: ["salary-slip-generator", "gratuity-calculator", "leave-encashment-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  },
  {
    slug: "leave-encashment-calculator",
    category: "salary",
    name: "Leave encashment calculator",
    title: "Leave Encashment Calculator with Formula | TeamShastra",
    metaDescription:
      "Calculate leave encashment from monthly Basic + DA and unused paid leave days, using 30 or 26 days a month. See the per-day rate and the payout.",
    h1: "Leave encashment calculator",
    intro:
      "Find out what to pay for unused paid leave at year end or when someone leaves.",
    card: "Payout for unused paid leave from Basic + DA and days.",
    steps: [
      "Enter monthly Basic + DA, or gross pay if your policy uses it.",
      "Enter the unused paid leave days.",
      "Pick 30 or 26 days a month, as in your leave policy.",
      "Read the per-day rate and the amount."
    ],
    sections: [
      {
        heading: "The formula",
        paragraphs: [
          "Leave encashment = (monthly pay ÷ days in month) × unused leave days. With ₹20,000 Basic + DA, 30 days and 15 days of leave, the payout is ₹10,000.",
          "Your leave policy decides which pay is used, whether leave carries forward, and whether it is paid every year or only when someone leaves."
        ]
      },
      {
        heading: "Labour Code rules on leave",
        paragraphs: [
          "Under the Occupational Safety, Health and Working Conditions Code, workers earn one day of paid leave for every 20 days worked once they qualify, and unused leave beyond the carry-forward limit is encashed at year end. Check how this applies to your establishment with your CA."
        ]
      }
    ],
    faqs: [
      {
        question: "Is leave encashment taxable?",
        answer: "Encashment while in service is taxed as salary. On retirement or leaving, private-sector employees get a tax exemption up to ₹25 lakh, subject to conditions."
      },
      {
        question: "Should I use basic or gross?",
        answer: "Whatever your leave policy or appointment letter says. Basic + DA is most common."
      },
      {
        question: "Can I refuse to encash leave?",
        answer: "That depends on the law that applies to you and your written policy. Write the rule down before anyone asks."
      }
    ],
    app: "TeamShastra tracks paid leave as a yearly quota, with a different number for one person if needed, so the leave balance is ready when you settle it.",
    feature: "leave-management",
    relatedGuides: ["retain-good-employees-small-business", "staff-salary-calculation-per-day", "salary-slip-format"],
    relatedTools: ["gratuity-calculator", "relieving-letter-generator", "bonus-calculator"],
    legal: true,
    datePublished: d,
    dateModified: d
  }
];
