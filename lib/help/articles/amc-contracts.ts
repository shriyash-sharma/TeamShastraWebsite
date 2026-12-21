import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const amcContractsArticle: HelpArticle = {
  slug: "amc-contracts-and-recurring-visits",
  lang: "en",
  title: "AMC contracts in TeamShastra: record annual maintenance, track renewals and schedule visits",
  metaDescription:
    "How to record AMC (annual maintenance contract) customers in TeamShastra, set the visit interval, track renewal dates, and turn each due visit into a job.",
  h1: "AMC contracts and recurring visits",
  summary:
    "Record annual maintenance contracts for your customers, set how often visits are due, and turn each due visit into a job with one tap.",
  whoCanUse: "Managers and owners. Technicians work the jobs created from AMC visits.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["manage-jobs-and-work-orders", "customer-portal-and-parties", "reports-and-dashboard"],
  sections: [
    {
      id: "what-is-amc",
      heading: "What an AMC contract is in TeamShastra",
      paragraphs: [
        "An AMC (annual maintenance contract) is a recurring service agreement with a customer. TeamShastra records the contract, sets how often visits are due, and tracks when the contract renews."
      ]
    },
    {
      id: "create-contract",
      heading: "Create an AMC contract",
      ordered: true,
      list: [
        "Open the AMC section and tap New contract.",
        "Choose the customer from Parties.",
        "Enter the start and end dates, and the renewal date.",
        "Set the visit interval, for example every 3 months.",
        "Save the contract."
      ]
    },
    {
      id: "due-visits",
      heading: "See which visits are due",
      paragraphs: [
        "The due visits list shows customers who are overdue for a visit, and those due in the next 7 days. Each contract also shows its renewal date, so you can plan renewals in advance."
      ]
    },
    {
      id: "visit-to-job",
      heading: "Turn a due visit into a job",
      ordered: true,
      list: [
        "Open the due visit.",
        "Tap Create job. The job is filled in with the customer and the contract details.",
        "Assign the technician, set the scheduled time, and save.",
        "The technician completes the job like any other job. See the jobs guide for photos, comments and payment."
      ]
    },
    {
      id: "changes-during-year",
      heading: "Changes during the contract year",
      list: [
        "One visit on another day: create the job from the due visit and set the new date as the scheduled time. Leave the contract alone.",
        "Visit not needed, for example the shop is shut for Diwali: tap Skip visit. Restore to pending brings it back.",
        "Quarterly to monthly mid-year: tap Edit contract and change the frequency. Only future pending visits are rebuilt. Visits that are done, skipped, past or already have a job stay as they are.",
        "Customer ends the AMC early: add a note about any refund, then tap Cancel contract. A cancelled contract cannot be edited.",
        "At the end of the year, tap Renew / extend instead of making a new contract. It adds one year and keeps every visit on one record."
      ]
    }
  ]
};
