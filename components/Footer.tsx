import Image from "next/image";
import Link from "next/link";
import { CookieSettingsButton } from "@/components/CookieConsent";
import { SupportChannels } from "@/components/ContactChannelIcons";
import { appUrl, betaStatus, legalOperator, loginUrl, playStoreUrl, signupUrl } from "@/lib/site";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Solutions", href: "/solutions" },
      { label: "Industries", href: "/industries" },
      { label: "Locations", href: "/locations" },
      { label: "Pricing", href: "/pricing" },
      { label: "Help guides", href: "/help" },
      { label: "FAQ", href: "/faq" },
      { label: "Compare", href: "/compare" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
      { label: "TeamShastra vs Vyapar", href: "/vyapar-alternative" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
      { label: "Cookies", href: "/cookies" },
      { label: "Account Deletion", href: "/account-deletion" }
    ]
  },
  {
    title: "Get started",
    links: [
      { label: "Install TeamShastra from Google Play", href: playStoreUrl },
      { label: "Log in to the web app", href: loginUrl },
      { label: "Create an account", href: signupUrl },
      { label: "Open the app", href: appUrl }
    ]
  }
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link className="brand" href="/" aria-label="TeamShastra home">
            <Image src="/brand/teamshastra_header_logo.svg" width={240} height={49} alt="TeamShastra" />
          </Link>
          <p className="footer-note">{betaStatus}</p>
          <p className="footer-credit">Operated by {legalOperator}</p>
          <SupportChannels compact />
        </div>
        <div className="footer-groups">
          {footerGroups.map((group) => (
            <div className="footer-group" key={group.title}>
              <p className="footer-group-title">{group.title}</p>
              <div className="footer-links">
                {group.links.map((item) =>
                  item.href.startsWith("http") ? (
                    <a key={item.href} href={item.href}>
                      {item.label}
                    </a>
                  ) : (
                    <Link key={item.href} href={item.href}>
                      {item.label}
                    </Link>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} TeamShastra. All rights reserved. ·{" "}
          <a href="https://shriyashsharma.com" target="_blank" rel="noopener noreferrer">
            Website by Shriyash Sharma
          </a>
        </p>
        <CookieSettingsButton />
      </div>
    </footer>
  );
}
