import type { HelpArticle } from "../types";

const published = "2026-12-19";

export const offlineArticle: HelpArticle = {
  slug: "work-offline-and-use-the-web-app",
  lang: "en",
  title: "Work offline in TeamShastra, sync your data, and use the web app or iPhone home screen",
  metaDescription:
    "How TeamShastra works without internet: actions are saved on the phone and synced later. Also how to use the web app and add it to an iPhone home screen.",
  h1: "Work offline, sync and use the web app",
  summary:
    "TeamShastra saves your work on the phone when there is no internet, and syncs it when the connection returns. You can also use it in a web browser, or add it to the home screen of an iPhone.",
  whoCanUse: "Everyone who uses the app.",
  datePublished: published,
  dateModified: published,
  relatedArticles: ["attendance-check-in-check-out", "manage-jobs-and-work-orders", "getting-started-with-teamshastra"],
  sections: [
    {
      id: "offline",
      heading: "Work without internet",
      paragraphs: [
        "TeamShastra is offline-first. Actions such as creating a job, checking in, logging an expense, or recording a payment are saved on your phone when there is no internet.",
        "The app syncs them automatically when the connection returns. Items that are still waiting show that they are waiting to sync, so you know they have not reached the server yet."
      ]
    },
    {
      id: "sync",
      heading: "What to do if something does not sync",
      list: [
        "Connect to the internet and wait a few minutes. Sync runs in the background.",
        "Open the app once with the connection on, so the waiting items are sent.",
        "If an item still does not sync, contact support with the time and a short description of what you did."
      ]
    },
    {
      id: "web-app",
      heading: "Use the web app",
      paragraphs: [
        "You can use TeamShastra in a web browser at app.teamshastra.com. Sign up and log in there, or use the same login as the Android app. The web app shows the same company, jobs and records."
      ]
    },
    {
      id: "iphone",
      heading: "Add TeamShastra to an iPhone home screen",
      ordered: true,
      list: [
        "Open app.teamshastra.com in Safari.",
        "Tap the Share button.",
        "Tap Add to Home Screen.",
        "Open TeamShastra from its new icon. It opens like an app."
      ],
      paragraphs: [
        "There is no App Store app for iPhone. The web app is the way to use TeamShastra on iPhone and iPad."
      ]
    },
    {
      id: "updates",
      heading: "App updates",
      paragraphs: [
        "When a new version of the Android app is ready, it is updated through Google Play. Some updates are required. If the app asks you to update, update it before you continue, so your data stays in step with the rest of the team."
      ]
    }
  ]
};
