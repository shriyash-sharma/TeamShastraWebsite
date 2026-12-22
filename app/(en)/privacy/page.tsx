import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import {
  accountDeletionUrl,
  cookiesUrl,
  legalJurisdiction,
  legalAdmin,
  legalOperator,
  legalUpdatedAt,
  pageMetadata,
  privacyEmail,
  supportEmail,
  termsUrl
} from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/privacy",
  "Privacy Policy | TeamShastra",
  "TeamShastra privacy policy for field service management users, companies, technicians, and customer portal users."
);

export default function PrivacyPage() {
  return (
    <LegalPage
      title="TeamShastra Privacy Policy"
      updatedAt={legalUpdatedAt}
      intro="TeamShastra is a field service management application for companies, managers, technicians, and customer portal users. This policy explains what personal data we handle, why we process it, and the choices available to you."
      sections={[
        {
          title: "Who We Are",
          body: `TeamShastra is operated by ${legalOperator}. Named administrator for privacy and support requests: ${legalAdmin}. Governing law and primary place of business: ${legalJurisdiction}. For privacy questions, email ${privacyEmail}.`
        },
        {
          title: "Data We Collect",
          items: [
            "Account information: name, email, phone number, company, role, preferred language, and authentication session details.",
            "Field service records: customers, work orders, assignments, comments, status updates, activity logs, quotations, invoices, expenses, and service reports.",
            "Photos and media: job photos, company logos, voice notes, and files attached to work orders, chat, or service reports.",
            "Contacts (optional): only the contact you explicitly select when importing a customer or teammate. We do not upload your full address book.",
            "Attendance selfies: if your company requires it, a selfie taken in the app at check-in, stored with your attendance record.",
            "Location data: your device’s location at specific moments, listed under Location below. We do not use background location or continuous GPS tracking.",
            "Company sign-up: when a company account is created, your IP address, an approximate city estimated from it, your device or browser details, and your location if you allow it.",
            "Support chat in the app: the messages you send to our support team or AI assistant.",
            "Device and notifications: push notification tokens, device platform, and app version.",
            "Offline data: pending attendance actions, media uploads, and form drafts stored locally until sync.",
            "Diagnostics: crash reports and operational logs (for example via Firebase Crashlytics) to improve reliability and security.",
            "Website visitor chat: name (optional), email, and mobile number when you start a chat on teamshastra.com, plus the messages you send.",
            "Website chat launcher: if you stay on a teamshastra.com page briefly (about three seconds) with the chat button available, we may store your IP address, an approximate city/region estimated from that IP, the page path, referrer or UTM landing source, browser navigation type, device/OS/browser inferred from the user-agent, and an approximate visible time on the site (updated while the tab is open) for lead and abuse analysis. This is not precise GPS location. Brief bounce visits and known crawlers are not stored.",
            "Free tools on teamshastra.com/tools: most tools ask for your business name and phone. As soon as both are filled in we store them, plus any email, GSTIN, address or state you add to your business details, the tool you used, whether you downloaded, printed, copied or opened the result, the page and language, your IP address, an approximate city/region/country estimated from that IP, and device/OS/browser inferred from the user-agent. We do not store the contents of the documents you make: employee, customer or supplier details, salary, attendance, rent, invoice amounts, UPI IDs, logos, calculator inputs and generated messages stay in your browser. Known crawlers are not stored.",
            "Website analytics: if you accept cookies on teamshastra.com, Google Analytics may collect approximate usage metrics such as pages viewed and device/browser type."
          ]
        },
        {
          title: "How We Use Data",
          items: [
            "Authenticate users and protect accounts",
            "Manage teams, customers, work orders, attendance, photos, reports, and related business records",
            "Sync offline actions when connectivity returns",
            "Send operational email and push notifications for assignments, invites, password resets, comments, status changes, and website visitor chat",
            "Estimate approximate visitor location from IP after a short stay on the marketing site (chat launcher), for lead analysis and abuse prevention; skip known crawlers and bounce hits",
            "Contact businesses that used a free tool (by phone, WhatsApp or email) about TeamShastra, and analyse which tools are used and where; the tools stay free with no sign-up, and you can ask us to delete your details at any time",
            "Improve product reliability, prevent abuse, and comply with applicable law (including India’s Digital Personal Data Protection Act, 2023 where it applies)"
          ]
        },
        {
          title: "Location",
          items: [
            "With your permission, the app records your device’s location when you check in or check out, start a job or change its status, add a photo to a job or comment, create a company account, or choose to use your current location. If a fresh location is not available for a photo, the app may use your phone’s last known location from the past 30 minutes.",
            "If your company uses the Team map, an owner or manager can request your current location. The app then sends it without asking you each time, either straight away if the app is open or when you next open it within 30 minutes.",
            "Owners and managers in your company can see locations linked to your work. Team members who can view a job may also see where its photos were added.",
            "Location shared when a company account is created is visible to TeamShastra administrators. We use OpenStreetMap’s Nominatim service to find the place name for that location, and an IP lookup service (ipapi.co, ip-api.com or ipwho.is) to estimate the city from the IP address.",
            "A company owner may require location for attendance, set an office radius, or require staff to be near the job site to start or complete a job. Otherwise, attendance can still be saved if location permission is denied.",
            "We do not track your location continuously or collect it while the app is closed. You can turn off location permission in your phone settings."
          ]
        },
        {
          title: "Attendance Selfies",
          body: "If your company requires a check-in selfie, the app checks on your device that a face is visible. It does not identify you from your face. The selfie is stored with your attendance record and can be seen by authorized users in your company."
        },
        {
          title: "AI Support Assistant",
          body: "Messages you send in support chat may be answered by an automated assistant. To do this, we send the text of your message and recent chat history to our AI service providers, Groq and OpenAI. Before sending, we automatically mask phone numbers, email addresses, PAN, GSTIN, Aadhaar, card, UPI and long account numbers that we detect. This may not catch everything, so please do not share sensitive details in chat. You can ask to speak to a person at any time."
        },
        {
          title: "Photos, Voice Notes, and Files",
          body: "Camera, gallery, microphone, and selected contact details are used only for work documentation and collaboration. Content may be visible to authorized users in your company workspace and, where enabled, the customer portal."
        },
        {
          title: "Call Logs",
          body: "The Android app on Google Play does not read your phone’s call history. If customer call records were saved by an earlier test version, they are deleted with the customer or the company account."
        },
        {
          title: "Service Providers (Processors)",
          items: [
            "Cloud hosting and databases for the application API and web app",
            "Object storage for photos, logos, and uploaded files",
            "Transactional email delivery (for example Resend) from noreply@mail.teamshastra.com",
            "Push notifications (Firebase Cloud Messaging)",
            "Crash reporting (Firebase Crashlytics) in the mobile app",
            "AI support assistant (Groq and OpenAI)",
            "Website analytics (Google Analytics) on teamshastra.com only after cookie consent"
          ]
        },
        {
          title: "Sharing",
          body: "We do not sell personal data. Data is visible to authorized users within your company (and portal guests where your company invites them). Processors listed above handle data only to provide TeamShastra. When a company account is created, we also send its location to OpenStreetMap Nominatim and its IP address to an IP lookup service, as described under Location. We may disclose data if required by law or to protect users, the service, or legal rights."
        },
        {
          title: "Business Data, Copies, and Data Loss",
          items: [
            "You retain rights to the business data you enter (customers, jobs, invoices, attendance, and related records). We host and process it only to provide the service.",
            "The live company is stored on our servers. Deleting the app from a phone does not delete your workspace; sign in again to download it.",
            "Owners may download a ZIP of CSV records from Company settings when that module is enabled. That file is a copy you keep. It is not a backup that can be restored into TeamShastra.",
            "TeamShastra does not currently offer restore-from-file. Keeping independent records (exports, paper, or your own files) is your responsibility.",
            "To the maximum extent permitted by law we are not liable for data loss, data discrepancy, or loss arising from software issues. Keep independent copies of records you need; do not rely on TeamShastra as your only system of record."
          ]
        },
        {
          title: "Retention",
          body: "We retain data as needed to provide the service, maintain audit and business history, and meet legal obligations. When a company account is closed on request, we delete the company workspace and all of its data. When one person’s account is deleted, we remove their login and account details, and work records stay with their employer. See Account Deletion for details and how to request it."
        },
        {
          title: "Security",
          body: "We use HTTPS, role-based access controls, tenant isolation, and secure token storage on mobile devices. No method of transmission or storage is 100% secure; please use strong passwords and share accounts only with trusted staff."
        },
        {
          title: "Your Rights",
          items: [
            "Request access to personal data we hold about you",
            "Request correction of inaccurate account details",
            "Request deletion or deactivation of your account (see Account Deletion)",
            "Withdraw optional permissions (location, camera, microphone, contacts, notifications) in device settings or in-app Settings",
            "Withdraw marketing-site analytics consent via the cookie banner controls",
            "Raise concerns with us at the contact email below; you may also have rights under applicable Indian data-protection law"
          ]
        },
        {
          title: "Children",
          body: "TeamShastra is for business use and is not directed to children under 13. We do not knowingly collect personal data from children."
        },
        {
          title: "International Processing",
          body: "Infrastructure and processors may be located in India or other countries. By using TeamShastra you understand that data may be processed outside your state or country subject to this policy and applicable law."
        },
        {
          title: "Changes",
          body: "We may update this policy. The effective date above will reflect the latest version. Material changes will be reflected on this page and, where appropriate, notified in-product or by email."
        }
      ]}
    >
      <section className="legal-section">
        <h2>Related Policies</h2>
        <p>
          <Link href="/terms">Terms of Service</Link>
          {" · "}
          <Link href="/cookies">Cookie Policy</Link>
          {" · "}
          <Link href="/account-deletion">Account Deletion</Link>
        </p>
        <p className="legal-meta">
          Canonical URLs: {termsUrl}, {cookiesUrl}, {accountDeletionUrl}
        </p>
      </section>
      <section className="legal-section">
        <h2>Contact</h2>
        <p>
          Email: <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
          <br />
          Subject: Privacy Request — TeamShastra
        </p>
      </section>
    </LegalPage>
  );
}
