import Link from "next/link";
import { locales, type Locale } from "@/lib/i18n/locales";
import { versionsOf } from "@/lib/i18n/paths";
import { localeLinkText } from "@/lib/i18n/ui";

type Props = {
  englishPath: string;
  /** Set on a translated page: its own path. */
  translatedPath?: string;
};

/**
 * In-page link to the other versions of this page: "यह पेज हिंदी में पढ़ें" (one per translation) on
 * an English page, "Read this page in English" on a translated page. Renders nothing on English
 * pages without a translation. The header language menu covers every page; this link sits next to
 * the heading so a reader who lands from search sees it at once.
 */
export function LanguageSwitch({ englishPath, translatedPath }: Props) {
  if (translatedPath) {
    return (
      <p className="lang-switch">
        <Link href={englishPath} hrefLang={locales.en.tag} lang="en">{localeLinkText.en.readThisPage}</Link>
      </p>
    );
  }
  const versions = versionsOf(englishPath);
  const targets = (Object.keys(versions) as Locale[]).filter((code) => code !== "en");
  if (!targets.length) return null;
  return (
    <p className="lang-switch">
      {targets.map((code, index) => (
        <span key={code}>
          {index ? " · " : null}
          <Link href={versions[code]!} hrefLang={locales[code].tag} lang={code}>{localeLinkText[code].readThisPage}</Link>
        </span>
      ))}
    </p>
  );
}
