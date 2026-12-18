import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const manageJobsArticle: HelpArticle = {
  slug: "manage-jobs-and-work-orders",
  lang: "en",
  title: "How to create and manage jobs in TeamShastra: status, photos, completion and payment",
  metaDescription:
    "How to create a job (work order), assign technicians, move it through statuses, add photos and comments, and record payment at completion in TeamShastra.",
  h1: "Create and manage jobs (work orders) in TeamShastra",
  summary:
    "A job is one piece of work for a customer, such as a site visit, an installation or a repair. This guide shows how to create a job, assign people, track its status, add photos and comments, and record payment when it is done.",
  whoCanUse: "Owners and managers create and assign jobs. Technicians work on the jobs assigned to them.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["getting-started-with-teamshastra", "quotations-invoices-and-catalog", "customer-portal-and-parties"],
  sections: [
    {
      id: "see-jobs",
      heading: "See your jobs",
      paragraphs: [
        "Open the Jobs section to see the list of jobs. Owners and managers see every job in the company. Technicians see the jobs assigned to them.",
        "The today board shows which technicians are free or busy, so you can assign new work quickly. Each job also has an activity timeline that records what changed and when."
      ]
    },
    {
      id: "create-job",
      heading: "Create or edit a job",
      ordered: true,
      list: [
        "Tap New job.",
        "Choose the customer. A new job fills in the customer's saved address and map pin. You can edit the address for this job.",
        "Choose the job type and category, if your company uses them.",
        "Set the scheduled start and end time.",
        "Assign one or more technicians.",
        "Add the description of the work and save."
      ]
    },
    {
      id: "job-status",
      heading: "How a job moves through statuses",
      paragraphs: [
        "A job goes through these statuses: not assigned, assigned, in progress, on hold, completed and closed. A technician starts the job when they reach the site. You can put a job on hold and resume it later. A completed job can be reopened and sent back to in progress."
      ]
    },
    {
      id: "photos-comments",
      heading: "Add photos, comments and files",
      paragraphs: [
        "Technicians add before and after photos, comments, and files to the job. Your company can set a maximum number of photos for each job.",
        "Comments can be marked internal (only your team sees them) or visible to the customer, if the customer portal is turned on. Photos marked for the customer are shown to the customer on the portal."
      ]
    },
    {
      id: "complete-job",
      heading: "Complete a job and record payment",
      ordered: true,
      list: [
        "Mark the job as completed.",
        "Record the payment: Cash collected, UPI collected or Not collected.",
        "The amount is filled in from the job's open invoice balance, or from the attached quotation total. Check it and correct it if needed.",
        "Cash or UPI collected is applied to the job's open invoices, oldest first."
      ],
      paragraphs: [
        "A completion report PDF can be shared with the customer from the job."
      ]
    },
    {
      id: "quick-actions",
      heading: "Quick actions on a job",
      list: [
        "Call the customer, send a WhatsApp message, or open the address in Maps from the job.",
        "Create an invoice from the job, or attach a quotation to it.",
        "Share the completion or service report PDF.",
        "Reopen a completed job if more work is needed."
      ]
    },
    {
      id: "amc-jobs",
      heading: "Recurring jobs from AMC contracts",
      paragraphs: [
        "If the customer has an AMC (annual maintenance contract), each due visit can be turned into a job with one tap from the AMC list. The due visits list also shows which customers are overdue or due in the next 7 days."
      ]
    }
  ]
};
