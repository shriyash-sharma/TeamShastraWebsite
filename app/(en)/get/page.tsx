import type { Metadata } from "next";
import { GetInstallClient } from "@/components/GetInstallClient";
import { cleanReferralCode, cleanReferralSrc, playStoreHref, signupHref } from "@/lib/referral";

export const metadata: Metadata = {
  title: "Get TeamShastra",
  description: "Install the TeamShastra Android app from Google Play, or create a company workspace on the web.",
  robots: { index: false, follow: false }
};

type Props = {
  searchParams: Promise<{ ref?: string | string[]; src?: string | string[] }>;
};

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function GetPage({ searchParams }: Props) {
  const params = await searchParams;
  const code = cleanReferralCode(first(params.ref) ?? null);
  const src = cleanReferralSrc(first(params.src) ?? null) ?? "get";
  const playHref = playStoreHref(code, src);
  const webHref = signupHref(code, src);

  return (
    <main id="main-content" tabIndex={-1}>
      <GetInstallClient playHref={playHref} signupHref={webHref} />
      <section className="page-hero">
        <div className="section-inner">
          <span className="eyebrow">Get TeamShastra</span>
          <h1>Install the app or create your company workspace.</h1>
          <p className="page-lead">
            Android phones open Google Play. Other devices open web sign-up. If nothing happens, use a button below.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={playHref}>
              Install Free App on Google Play
            </a>
            <a className="button secondary" href={webHref}>
              Create company
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
