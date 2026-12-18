import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const gettingStartedArticle: HelpArticle = {
  slug: "getting-started-with-teamshastra",
  lang: "en",
  title: "Getting started with TeamShastra: sign up, set up your company and invite your team",
  metaDescription:
    "Step-by-step guide to start using TeamShastra: create your company, pick the language, invite technicians and managers, and set up roles.",
  h1: "Getting started with TeamShastra",
  summary:
    "Create your company workspace, choose the language, invite your team, and set the basics. This guide takes you from your first login to your first job.",
  whoCanUse: "Anyone starting a new company workspace. The company owner or admin does the setup.",
  datePublished: published,
  dateModified: published,
  relatedArticles: [
    "manage-jobs-and-work-orders",
    "add-team-and-manage-roles",
    "attendance-check-in-check-out"
  ],
  sections: [
    {
      id: "what-you-need",
      heading: "What you need",
      list: [
        "An Android phone (install TeamShastra from Google Play), or a computer or phone with a web browser.",
        "A mobile number and an email address for the company owner.",
        "The company's details: name, address, GST number if you have one, and the company logo if you want it on your bills."
      ]
    },
    {
      id: "sign-up",
      heading: "Step 1: Create your company",
      ordered: true,
      list: [
        "On Android, install TeamShastra from Google Play. On the web, open app.teamshastra.com/signup.",
        "Create your account with your name, mobile number and email.",
        "Create a company workspace. Enter the company name and pick the language you want the app to use.",
        "Log in. You are the owner of the company, so you can see and manage everything."
      ],
      paragraphs: [
        "Languages available: English, Hindi, Gujarati, Marathi and Bengali. You can change the language later in Settings."
      ]
    },
    {
      id: "company-settings",
      heading: "Step 2: Set up company details",
      paragraphs: [
        "Open Settings and add your company details. The details appear on quotations, invoices and PDFs. Add your logo, the brand colour, bank details and your UPI ID if you want a UPI payment QR code on bills.",
        "If your business is registered for GST, turn GST on in GST settings and enter your GSTIN. GST is then available on quotations, invoices and purchase bills. See the GST and TDS guide for details."
      ]
    },
    {
      id: "invite-team",
      heading: "Step 3: Invite your team",
      paragraphs: [
        "Open the Team tab and add each technician or manager with their mobile number. Choose their role. Each person joins the company through an invite. You can change a role, or deactivate and reactivate a person, at any time.",
        "For what each role can see and do, read the team and roles guide."
      ],
      list: [
        "Owner: everything, including payroll and company settings.",
        "Manager: day-to-day jobs, team, attendance review, and sales and GST if the sales module is on.",
        "Technician: their own jobs, attendance, expenses, comments and photos."
      ]
    },
    {
      id: "first-job",
      heading: "Step 4: Create your first job",
      ordered: true,
      list: [
        "Open the Jobs section and tap New job.",
        "Choose the customer. If the customer is not saved yet, add them first in Parties.",
        "Enter the site address, the scheduled date, and the description of the work.",
        "Assign one or more technicians and save.",
        "The technician sees the job on their Home screen and can start it."
      ]
    },
    {
      id: "checklist",
      heading: "A simple setup checklist",
      list: [
        "Company name, language and logo are set.",
        "GST is set up, if you are GST-registered.",
        "Your team is invited with the right roles.",
        "Your main customers are saved in Parties.",
        "Your catalog has the items and services you sell.",
        "Your bank accounts are added, so payments can be recorded."
      ]
    }
  ]
};
