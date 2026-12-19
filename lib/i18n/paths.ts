// Which pages exist in which language. Only import-free modules here, so lib/site.ts and client
// components (the language menu) can read it without a cycle or a large bundle.
//
// To add a language: write its pages under lib/seo/landing/<code>/, add an import-free
// `<code>/paths.ts` map like the Hindi one, list it in `translatedPathMaps` below, and add the
// app/(<code>) route group. The language then shows up in the menu, hreflang and the sitemap.

import { hindiPathByEnglishPath } from "../seo/landing/hi/paths";
import { locales, localeOfPath, localeOrder, type Locale, type TranslatedLocale } from "./locales";

/** English page → translated page, per language. A language with no pages is not listed. */
const translatedPathMaps: Partial<Record<TranslatedLocale, Readonly<Record<string, string>>>> = {
  hi: hindiPathByEnglishPath
};

/** Languages that have pages on the site, in menu order. English is always first. */
export const liveLocales: readonly Locale[] = localeOrder.filter(
  (code) => code === "en" || Object.keys(translatedPathMaps[code] ?? {}).length > 0
);

export function isLiveLocale(code: Locale): boolean {
  return liveLocales.includes(code);
}

/** The English page a path stands for: itself on an English page, its source on a translated one. */
export function englishPathOf(path: string): string | undefined {
  const code = localeOfPath(path);
  if (code === "en") return path;
  const map = translatedPathMaps[code] ?? {};
  return Object.keys(map).find((english) => map[english] === path);
}

/**
 * Every version of a page, keyed by language, English first. Holds only the English path when the
 * page has no translation, and is empty for a path in a language that has no such page.
 */
export function versionsOf(path: string): Partial<Record<Locale, string>> {
  const english = englishPathOf(path);
  if (english === undefined) return {};
  const versions: Partial<Record<Locale, string>> = { en: english };
  for (const code of liveLocales) {
    if (code === "en") continue;
    const translated = translatedPathMaps[code]?.[english];
    if (translated) versions[code] = translated;
  }
  return versions;
}

/** Translated path of an English page in one language, if it exists. */
export function translatedPathFor(englishPath: string, code: TranslatedLocale): string | undefined {
  return translatedPathMaps[code]?.[englishPath];
}

/**
 * hreflang map for a page that has at least one translation; undefined otherwise, so pages
 * without translations keep a plain canonical. Every version carries the same map, and
 * x-default is the English page.
 */
export function hreflangFor(path: string, origin: string): Record<string, string> | undefined {
  const versions = versionsOf(path);
  if (Object.keys(versions).length < 2) return undefined;
  const url = (p: string) => `${origin}${p === "/" ? "" : p}`;
  const map: Record<string, string> = {};
  for (const code of localeOrder) {
    const version = versions[code];
    if (version) map[locales[code].tag] = url(version);
  }
  map["x-default"] = url(versions.en!);
  return map;
}
