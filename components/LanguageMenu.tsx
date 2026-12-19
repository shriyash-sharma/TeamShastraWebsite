"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/i18n/locales";
import { liveLocales, versionsOf } from "@/lib/i18n/paths";
import { localeLinkText, t } from "@/lib/i18n/ui";

/**
 * Header language picker. A native <details> menu, so it opens without JavaScript and every option
 * is a plain link in the page HTML that crawlers follow. Each option opens the same page in that
 * language, or that language's home page (marked) when the page has no translation. It never
 * redirects anyone on its own.
 */
export function LanguageMenu({ locale }: { locale: Locale }) {
  const pathname = usePathname() || locales[locale].homePath;
  const menuRef = useRef<HTMLDetailsElement>(null);

  // Close on navigation, outside click and Escape (focus goes back to the button).
  useEffect(() => {
    menuRef.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const onPointer = (event: PointerEvent) => {
      const menu = menuRef.current;
      if (menu?.open && !menu.contains(event.target as Node)) menu.removeAttribute("open");
    };
    const onKey = (event: KeyboardEvent) => {
      const menu = menuRef.current;
      if (event.key !== "Escape" || !menu?.open) return;
      menu.removeAttribute("open");
      menu.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  if (liveLocales.length < 2) return null;

  const versions = versionsOf(pathname);
  const current = locales[locale];

  return (
    <details className="lang-menu" ref={menuRef}>
      <summary className="lang-menu-button">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3C9.5 5.6 8.2 8.6 8.2 12s1.3 6.4 3.8 9" />
        </svg>
        <span aria-hidden="true" lang={current.code}>{current.shortName}</span>
        <span className="visually-hidden">
          {t(locale, "Language")}: {current.nativeName}
        </span>
        <svg className="lang-menu-caret" aria-hidden="true" viewBox="0 0 12 12" width="10" height="10" fill="currentColor">
          <path d="M2 4l4 4 4-4z" />
        </svg>
      </summary>
      <nav className="lang-menu-panel" aria-label={t(locale, "Choose language")}>
        <ul>
          {liveLocales.map((code: Locale) => {
            const info = locales[code];
            const translated = versions[code];
            const href = translated ?? info.homePath;
            const isCurrent = code === locale;
            return (
              <li key={code}>
                <Link
                  href={href}
                  hrefLang={info.tag}
                  lang={code}
                  aria-current={isCurrent ? "true" : undefined}
                  className={isCurrent ? "is-current" : undefined}
                  onClick={() => menuRef.current?.removeAttribute("open")}
                >
                  <span>{info.nativeName}</span>
                  {translated || isCurrent ? null : <small>{localeLinkText[code].home}</small>}
                  {code === "en" ? null : <small className="lang-menu-english" lang="en">{info.englishName}</small>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </details>
  );
}
