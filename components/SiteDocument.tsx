import type { Metadata } from "next";
import Script from "next/script";
import { AppHashRedirect } from "@/components/AppHashRedirect";
import { AppInstallPrompt } from "@/components/AppInstallPrompt";
import { CookieConsent } from "@/components/CookieConsent";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { InstallScanMount } from "@/components/InstallScanMount";
import { LazyVisitorChat } from "@/components/LazyVisitorChat";
import { ReferralLinks } from "@/components/ReferralLinks";
import { WhatsAppDemoButton } from "@/components/WhatsAppDemoButton";
import { locales, type Locale } from "@/lib/i18n/locales";
import { t } from "@/lib/i18n/ui";
import { cookieConsentStorageKey, marketingUrl } from "@/lib/site";

/** Site-wide metadata shared by every root layout. */
export const siteMetadata: Metadata = {
  metadataBase: new URL(marketingUrl),
  applicationName: "TeamShastra",
  description:
    "Field service software for Indian teams: jobs, attendance, GST invoices, purchases, expenses, staff salary, and reports.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "96x96" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/teamshastra_favicon.svg", type: "image/svg+xml" }
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.svg"
  },
  manifest: "/manifest.webmanifest"
};

const consentMarkerScript = `try{var c=localStorage.getItem(${JSON.stringify(cookieConsentStorageKey)});if(c)document.documentElement.setAttribute("data-ts-consent",c)}catch(e){}`;
/** Record this page load as the landing URL. SPA hops keep it until the next full visit. */
const landingPathScript = `try{var k="ts_visitor_landing_path_v1";sessionStorage.setItem(k,location.pathname+(location.search||""))}catch(e){}`;

/**
 * The <html> and <body> every page shares. Each root layout (English, and one per translated
 * language) and the global 404 render it with their own locale, so the site looks and behaves the
 * same everywhere and the header, footer and language menu speak the page's language.
 */
export function SiteDocument({ locale, children }: Readonly<{ locale: Locale; children: React.ReactNode }>) {
  // English pages have always said lang="en"; translated pages carry the regional tag (hi-IN).
  const lang = locale === "en" ? "en" : locales[locale].tag;
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        {/* Runs while the page is parsed, so a stored cookie choice hides the banner before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: consentMarkerScript }} />
        <script dangerouslySetInnerHTML={{ __html: landingPathScript }} />
      </head>
      <body>
        <Script id="ga-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500
            });
          `}
        </Script>
        <a className="skip-link" href="#main-content">
          {t(locale, "Skip to main content")}
        </a>
        <Header locale={locale} />
        <AppHashRedirect />
        {children}
        <Footer locale={locale} />
        <WhatsAppDemoButton />
        <LazyVisitorChat />
        <CookieConsent />
        <AppInstallPrompt />
        <ReferralLinks />
        <InstallScanMount />
      </body>
    </html>
  );
}
