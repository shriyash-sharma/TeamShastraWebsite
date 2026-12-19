import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedPageView } from "@/components/seo/LocalizedPageView";
import { locales } from "@/lib/i18n/locales";
import { getLocalizedPage, localizedPagesFor } from "@/lib/seo/landing/localized";
import { localizedPageMetadata } from "@/lib/site";

// Every page under /hi. A new language copies this route group (app/(hi) → app/(mr)) and changes
// only LOCALE below and the folder name.
const LOCALE = "hi" as const;
const prefix = locales[LOCALE].prefix;

type Props = { params: Promise<{ path?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return localizedPagesFor(LOCALE).map((page) => ({ path: page.path.split("/").slice(2) }));
}

function pageFor(segments: string[] | undefined) {
  return getLocalizedPage(LOCALE, [prefix, ...(segments ?? [])].join("/"));
}

/** Share card of the English twin: the OG renderer has no Indian-script font. */
function ogImageFor(englishPath: string): string {
  return englishPath === "/" ? "/opengraph-image" : `${englishPath}/opengraph-image`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pageFor((await params).path);
  if (!page) return {};
  return localizedPageMetadata(LOCALE, page.path, page.title, page.metaDescription, ogImageFor(page.enPath));
}

export default async function LocalizedPage({ params }: Props) {
  const page = pageFor((await params).path);
  if (!page) notFound();
  return <LocalizedPageView page={page} />;
}
