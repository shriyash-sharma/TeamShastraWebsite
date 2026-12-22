import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const teamAndRolesArticle: HelpArticle = {
  slug: "add-team-and-manage-roles",
  lang: "en",
  title: "Team and roles in TeamShastra: add technicians and managers, set permissions and deactivate users",
  metaDescription:
    "How to add technicians and managers to your TeamShastra company, understand owner, manager and technician roles, and deactivate or remove a team member.",
  h1: "Add your team and manage roles",
  summary:
    "Add technicians and managers, give each person the right role, and deactivate or remove people when they leave. This guide explains what each role can see.",
  whoCanUse: "Owners add and manage the team. Managers can view their team's work.",
  datePublished: published,
  dateModified: "2026-12-21",
  relatedArticles: ["getting-started-with-teamshastra", "attendance-check-in-check-out", "customer-portal-and-parties"],
  sections: [
    {
      id: "add-member",
      heading: "Add a team member",
      ordered: true,
      list: [
        "Open the Team tab and tap Add member.",
        "Enter the person's mobile number, which is required. Add their name and designation if you want.",
        "Choose their role: manager or technician.",
        "Save. The person joins the company through an invite."
      ]
    },
    {
      id: "roles",
      heading: "What each role can do",
      table: {
        caption: "Roles in TeamShastra",
        head: ["Role", "What they can do", "What they cannot see"],
        rows: [
          [
            "Owner",
            "Everything: jobs, team, money, payroll, settings, reports, data import and export.",
            "Nothing is hidden."
          ],
          [
            "Manager",
            "Day-to-day jobs, team, attendance review, and sales and GST when the Sales module is on.",
            "Payroll and company settings."
          ],
          [
            "Technician",
            "Their own jobs, attendance, expenses, comments and photos.",
            "Sales, purchases, team, reports and other people's jobs."
          ]
        ]
      }
    },
    {
      id: "profile-and-documents",
      heading: "Profiles and compliance documents",
      paragraphs: [
        "Owners can set or remove a member's profile photo. Members can upload compliance documents, which the owner reviews and approves.",
        "The team map shows where a team member was last seen: at check-in, when a job was started, with a job photo, or after an owner or manager taps Locate. Locate sends the person's current location automatically if the app is open, or when they next open it within 30 minutes."
      ]
    },
    {
      id: "deactivate",
      heading: "Deactivate or remove a member",
      paragraphs: [
        "When someone leaves, deactivate them from the Team tab. They can no longer log in or see company data. You can reactivate them later if they come back. To remove a member completely, use Remove. Past work records stay in the company's history.",
        "Deactivate a technician on his last day, so he cannot open customer details or job photos from his phone afterwards. Move his open jobs to someone else first."
      ]
    },
    {
      id: "notifications",
      heading: "Notifications",
      paragraphs: [
        "Team members get push notifications for new jobs, status changes, comments and company announcements. Tapping a notification opens the job. Each person can change their own notification preferences."
      ]
    }
  ]
};
