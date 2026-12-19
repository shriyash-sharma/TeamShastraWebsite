import Link from "next/link";
import { featureLandingPath, getFeatureLanding } from "@/lib/seo/landing/features";
import { playStoreUrl, pricingSummary, signupUrl } from "@/lib/site";

type Props = {
  /** What the app does for this particular job. */
  text: string;
  feature?: string;
  title?: string;
};

const appPoints = [
  "Jobs: assign, track and close with photos and a service report",
  "Attendance: punch-in on the phone, location only at punch time",
  "Salary: worked out from attendance, with payslips for every person",
  "GST invoices and quotations shared on WhatsApp, with payments tracked",
  "Expenses, purchases, stock and reports for your CA"
];

/** The "use the app" box on every tool page: what TeamShastra does, with the Play Store link. */
export function AppPromo({ text, feature, title = "Doing this every week? Let the app do it" }: Props) {
  const landing = feature ? getFeatureLanding(feature) : undefined;
  return (
    <section className="section alt" id="app">
      <div className="section-inner tool-app">
        <div>
          <span className="eyebrow">TeamShastra app</span>
          <h2>{title}</h2>
          <p>{text}</p>
          <p className="tool-app-lead">TeamShastra is a field service app for Indian service businesses. One app for the office and technicians:</p>
          <ul className="seo-benefits-list">
            {appPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="tool-app-small">
            Starter plan free. Growth at {pricingSummary.paidPrice}, with a 30-day free trial for every new company. English, Hindi, Gujarati, Marathi and Bengali.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={playStoreUrl}>
              Get it on Google Play
            </a>
            <a className="button secondary" href={signupUrl}>
              Use it on the web
            </a>
            {landing ? (
              <Link className="button ghost" href={featureLandingPath(landing.slug)}>
                {landing.name} in the app
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
