import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const attendanceArticle: HelpArticle = {
  slug: "attendance-check-in-check-out",
  lang: "en",
  title: "Attendance in TeamShastra: check in, check out, leave, holidays and team attendance",
  metaDescription:
    "How attendance works in TeamShastra: check-in and check-out with location, office geofence, selfie, offline punches, leave and holidays, and marking the whole team.",
  h1: "Attendance: check in, check out and manage leave",
  summary:
    "Staff check in when the day starts and check out when it ends. This guide covers location, office limits, offline punches, leave, holidays, and marking attendance for the whole team.",
  whoCanUse: "Everyone on staff checks in and out. Managers review attendance and mark leave. Owners can correct records.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["getting-started-with-teamshastra", "payroll-salary-and-payslips", "add-team-and-manage-roles"],
  sections: [
    {
      id: "check-in-out",
      heading: "Check in and check out",
      ordered: true,
      list: [
        "Open the Home screen.",
        "Tap Check in when your day starts. A timer shows how long you have been in.",
        "Tap Check out when your day ends. The app asks you to confirm."
      ],
      paragraphs: [
        "If your company has turned it on, the app also saves your location at check-in and check-out, and can ask for a selfie."
      ]
    },
    {
      id: "location-rules",
      heading: "Location and office limits",
      paragraphs: [
        "The app takes your location only when you check in or check out. It does not track you during the day.",
        "Owners can add office locations. If an office location is set, the app checks that you are within a set distance of the office, for example 200 metres, when you punch."
      ]
    },
    {
      id: "offline",
      heading: "Check in without internet",
      paragraphs: [
        "If there is no internet, you can still check in or out. The punch is saved on your phone and synced when the network comes back. Until then, the app shows that it is waiting to sync."
      ]
    },
    {
      id: "history",
      heading: "Attendance history",
      list: [
        "Staff see their own attendance history.",
        "Managers see who is in today, and the history of the whole team or of one person.",
        "Owners can correct a punch's time and notes. A reason is required for every manual change."
      ]
    },
    {
      id: "leave-holiday",
      heading: "Mark leave, absent or holiday",
      paragraphs: [
        "Managers and owners can mark a person as leave, absent or holiday, for a full day or a half day (first or second half).",
        "If someone forgot to check in or out, a manager can add the missed punch."
      ]
    },
    {
      id: "team-attendance",
      heading: "Mark attendance for the whole team",
      ordered: true,
      list: [
        "Open attendance for the day you want to mark.",
        "Each person is shown with their photo. Choose Present, Absent, Half day, Leave or Holiday.",
        "Or tap Mark all Present to mark everyone, and tap again to clear it.",
        "Save. The day appears in history straight away, online or offline."
      ],
      paragraphs: [
        "People who already checked in on their phone, have a leave waiting for approval, have a multi-day leave, or are inactive are skipped, and the app names them."
      ]
    }
  ]
};
