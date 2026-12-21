import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const customerPortalArticle: HelpArticle = {
  slug: "customer-portal-and-parties",
  lang: "en",
  title: "Customers and suppliers (Parties) in TeamShastra, and the customer portal",
  metaDescription:
    "How to save customers and suppliers in TeamShastra, find customers due for a visit, and invite customers to a portal where they see their shared jobs.",
  h1: "Customers, suppliers and the customer portal",
  summary:
    "Parties is the list of everyone you bill and everyone you buy from. This guide covers saving customer details, due visits, and inviting customers to the portal to see their shared jobs.",
  whoCanUse: "Managers and owners manage Parties. Technicians see customers through their assigned jobs.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["manage-jobs-and-work-orders", "quotations-invoices-and-catalog", "import-data-from-vyapar"],
  sections: [
    {
      id: "parties",
      heading: "Save a customer or supplier",
      paragraphs: [
        "Customers and suppliers are kept in one list called Parties. A party can be a customer you bill, a supplier you buy from, or both. Open Parties, tap New, and fill in the details.",
        "You can save the name, phone, email, address with a map pin, notes, GSTIN, opening balance, next visit date, and whether the party is active. On Android, you can import names and phone numbers from your phone contacts."
      ]
    },
    {
      id: "due-visits",
      heading: "Due visits",
      paragraphs: [
        "The due visits list shows customers who are overdue for a visit, and customers due in the next 7 days. Open a customer from the list, or create a new job for them."
      ]
    },
    {
      id: "portal-invite",
      heading: "Invite a customer to the portal",
      ordered: true,
      list: [
        "Open Parties and choose the customer.",
        "Tap Portal access.",
        "Tap Invite. The customer receives an invitation to sign in.",
        "The customer signs in on their own login."
      ]
    },
    {
      id: "what-customers-see",
      heading: "What the customer sees",
      list: [
        "Only the jobs you have shared with them. A job stays hidden until you share it.",
        "Photos and comments you have marked as visible to the customer.",
        "They can comment back on shared jobs.",
        "They cannot see jobs for other customers, or your internal comments."
      ]
    },
    {
      id: "share-job",
      heading: "Share or hide a job",
      paragraphs: [
        "Open the job and choose whether to share it with the customer. You can hide it again at any time. Each photo and comment has its own visibility setting, so you decide what the customer sees.",
        "A good habit: share the job once it is complete, with one before and one after photo marked visible. The customer sees the finished work, not every half-done step."
      ]
    }
  ]
};
