// The languages the TeamShastra app speaks, and so the languages the website can be written in.
// No imports, so lib/site.ts and client components can read it without a cycle.
// Keep in step with frontend/flutter_app/lib/app/localization/app_languages.dart in the app repo.

export type Locale = "en" | "hi" | "mr" | "gu" | "bn";
export type TranslatedLocale = Exclude<Locale, "en">;

export type LocaleInfo = {
  code: Locale;
  /** <html lang> and hreflang value. */
  tag: string;
  /** og:locale value. */
  ogLocale: string;
  /** Name in its own script, as the app's language picker shows it. */
  nativeName: string;
  englishName: string;
  /** Short label for the header button. */
  shortName: string;
  /** URL prefix of the language's pages ("" for English). */
  prefix: string;
  /** Home page of the language. */
  homePath: string;
};

export const locales: Readonly<Record<Locale, LocaleInfo>> = {
  en: { code: "en", tag: "en-IN", ogLocale: "en_IN", nativeName: "English", englishName: "English", shortName: "EN", prefix: "", homePath: "/" },
  hi: { code: "hi", tag: "hi-IN", ogLocale: "hi_IN", nativeName: "हिन्दी", englishName: "Hindi", shortName: "हिं", prefix: "/hi", homePath: "/hi" },
  mr: { code: "mr", tag: "mr-IN", ogLocale: "mr_IN", nativeName: "मराठी", englishName: "Marathi", shortName: "मरा", prefix: "/mr", homePath: "/mr" },
  gu: { code: "gu", tag: "gu-IN", ogLocale: "gu_IN", nativeName: "ગુજરાતી", englishName: "Gujarati", shortName: "ગુ", prefix: "/gu", homePath: "/gu" },
  bn: { code: "bn", tag: "bn-IN", ogLocale: "bn_IN", nativeName: "বাংলা", englishName: "Bengali", shortName: "বাং", prefix: "/bn", homePath: "/bn" }
};

/** Order of the language menu: English first, then the app's order. */
export const localeOrder: readonly Locale[] = ["en", "hi", "mr", "gu", "bn"];

export const translatedLocales: readonly TranslatedLocale[] = ["hi", "mr", "gu", "bn"];

/** The language a URL path belongs to, from its prefix. */
export function localeOfPath(path: string): Locale {
  for (const code of translatedLocales) {
    const { prefix } = locales[code];
    if (path === prefix || path.startsWith(`${prefix}/`)) return code;
  }
  return "en";
}
