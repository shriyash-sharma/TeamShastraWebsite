import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import {
  legalUpdatedAt,
  pageMetadata,
  supportEmail
} from "@/lib/site";

export const metadata: Metadata = pageMetadata(
  "/account-deletion",
  "Account Deletion | TeamShastra",
  "Instructions for requesting TeamShastra account deletion or workspace access removal (Google Play requirement)."
);

export default function AccountDeletionPage() {
  return (
    <LegalPage
      title="TeamShastra Account Deletion"
      updatedAt={legalUpdatedAt}
      intro="You can request deletion or deactivation of your TeamShastra account or workspace access. This page satisfies Google Play’s account deletion disclosure requirements for com.teamshastra.mobile."
      sections={[
        {
          title: "Who Can Request Deletion",
          items: [
            "Any TeamShastra user may request deletion of their own account.",
            "Company owners or administrators may request removal of users from their workspace.",
            "Customer portal users may request removal through their company or TeamShastra support."
          ]
        },
        {
          title: "How To Request (Web / Email)",
          items: [
            `Email ${supportEmail} with subject: Account Deletion Request — TeamShastra`,
            "Include your account email, company/workspace name if known, and whether you want full account deletion, workspace removal, or portal access removal",
            "We verify identity by confirmation email to your account address or administrator confirmation before processing"
          ]
        },
        {
          title: "In-App Options",
          items: [
            "Open the TeamShastra app → Settings → App info for links to this page and Privacy / Terms.",
            "Company administrators can deactivate team members from the Team tab.",
            "Logging out clears local device tokens and offline queues where supported.",
            "Self-serve one-tap delete-my-account inside the app continues to improve; email request remains the guaranteed path for Play Store compliance."
          ]
        },
        {
          title: "When a Company Account Is Closed",
          items: [
            "We delete the company workspace and all of its data. This includes customers, jobs, photos, voice notes, files, attendance and leave, payroll, quotations, invoices, expenses, stock, and support chats.",
            "Everyone loses access to that workspace. Staff who want their own login removed as well can ask for it in the same way.",
            "This cannot be undone. Download any records you need before you ask us to close the company."
          ]
        },
        {
          title: "When One Person’s Account Is Deleted",
          items: [
            "We end all sessions and remove the login, company membership, notification tokens, and in-app notifications.",
            "We replace the name, email, and phone number on the account, so the person can no longer sign in.",
            "Work records that belong to the employer, such as jobs, attendance, payroll, and invoices, stay in the company workspace without the person’s account details. They are deleted when the company account is closed or when the company deletes them."
          ]
        },
        {
          title: "What We Keep",
          body: "We keep a short record that the deletion took place, including the company name or account email and the date, for security and to show that the request was completed. We keep it for as long as needed for those purposes. We do not use it for marketing."
        },
        {
          title: "Response Time",
          body: "We acknowledge requests within 7 days and complete eligible deletions within 30 days, unless additional verification or legal hold applies."
        }
      ]}
    >
      <section className="legal-section legal-callout">
        <h2>Send a Deletion Request</h2>
        <p>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${supportEmail}?subject=${encodeURIComponent("Account Deletion Request — TeamShastra")}`}>
            {supportEmail}
          </a>
        </p>
        <p>
          <strong>Subject:</strong> Account Deletion Request — TeamShastra
        </p>
        <p>
          After you email us, check your inbox (and spam) for a verification message.
        </p>
      </section>
      <section className="legal-section">
        <h2>Privacy Policy</h2>
        <p>
          See our <Link href="/privacy">Privacy Policy</Link> for full data handling details.
        </p>
      </section>
    </LegalPage>
  );
}
