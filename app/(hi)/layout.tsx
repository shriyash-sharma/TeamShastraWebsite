import { SiteDocument, siteMetadata } from "@/components/SiteDocument";
import "../globals.css";

export const metadata = siteMetadata;

/** Root layout for the Hindi pages under /hi: <html lang="hi-IN">, Hindi header, footer and menu. */
export default function HindiRootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <SiteDocument locale="hi">{children}</SiteDocument>;
}
