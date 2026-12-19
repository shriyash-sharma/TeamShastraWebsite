// Every translated landing page, per language. Hindi lives in ./hi; a new language adds its folder
// here and in lib/i18n/paths.ts (see the note there).

import type { TranslatedLocale } from "../../i18n/locales";
import { hindiPages } from "./hi";
import type { HindiPage } from "./hi/types";

/** A translated page. The Hindi type is the shape every language uses. */
export type LocalizedPage = HindiPage;

export const localizedPagesByLocale: Readonly<Partial<Record<TranslatedLocale, LocalizedPage[]>>> = {
  hi: hindiPages
};

export function localizedPagesFor(locale: TranslatedLocale): LocalizedPage[] {
  return localizedPagesByLocale[locale] ?? [];
}

/** Every translated page with its language, for the sitemap. */
export function allLocalizedPages(): { locale: TranslatedLocale; page: LocalizedPage }[] {
  return (Object.keys(localizedPagesByLocale) as TranslatedLocale[]).flatMap((locale) =>
    localizedPagesFor(locale).map((page) => ({ locale, page }))
  );
}

export function getLocalizedPage(locale: TranslatedLocale, path: string): LocalizedPage | undefined {
  return localizedPagesFor(locale).find((page) => page.path === path);
}

export function getLocalizedPageBySlug(locale: TranslatedLocale, slug: string): LocalizedPage | undefined {
  return localizedPagesFor(locale).find((page) => page.slug === slug);
}
