"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LanguageMenu } from "@/components/LanguageMenu";
import { locales, type Locale } from "@/lib/i18n/locales";
import { englishPathOf } from "@/lib/i18n/paths";
import { t, type ChromeKey } from "@/lib/i18n/ui";
import { loginUrl, navItems, playStoreUrl, signupUrl } from "@/lib/site";

export function Header({ locale = "en" }: { locale?: Locale }) {
  const pathname = usePathname() || locales[locale].homePath;
  const [open, setOpen] = useState(false);
  // The drawer's links mount on first open, so the page HTML lists each nav link once (Prompt 18). They stay mounted
  // afterwards so the close animation still has content.
  const [drawerReady, setDrawerReady] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const label = (item: { label: string }) => t(locale, item.label as ChromeKey);
  const homePath = locales[locale].homePath;
  const currentEnglish = englishPathOf(pathname) ?? pathname;
  const isCurrent = (href: string) =>
    href === "/"
      ? currentEnglish === "/"
      : currentEnglish === href || currentEnglish.startsWith(`${href}/`);

  return (
    <header className={`site-header${open ? " is-menu-open" : ""}`}>
      <nav className="nav-shell" aria-label={t(locale, "Primary navigation")}>
        <Link className="brand" href={homePath} aria-label={t(locale, "TeamShastra home")} onClick={() => setOpen(false)}>
          <Image src="/brand/teamshastra_header_logo.svg" width={240} height={50} alt="TeamShastra" priority />
        </Link>
        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(item.href) ? "page" : undefined}
            >
              {label(item)}
            </Link>
          ))}
        </div>
        <div className="nav-actions">
          <a className="nav-text-link" href={loginUrl}>
            {t(locale, "Login")}
          </a>
          <a className="nav-text-link" href={signupUrl}>
            {t(locale, "Create company")}
          </a>
          <a className="button primary" href={playStoreUrl}>
            {t(locale, "Install Free App on Google Play")}
          </a>
        </div>
        <a className="button primary nav-compact-install" href={playStoreUrl}>
          {t(locale, "Install app")}
        </a>
        <LanguageMenu locale={locale} />
        <button
          type="button"
          className={`nav-toggle${open ? " is-open" : ""}`}
          aria-label={t(locale, open ? "Close menu" : "Open menu")}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => {
            setDrawerReady(true);
            setOpen((value) => !value);
          }}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      <div
        id="mobile-nav"
        className={`nav-drawer${open ? " is-open" : ""}`}
        aria-hidden={!open}
        inert={!open}
      >
        {drawerReady ? (
          <>
            <div className="nav-drawer-links">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isCurrent(item.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {label(item)}
                </Link>
              ))}
            </div>
            <div className="nav-drawer-actions">
              <a className="button primary" href={playStoreUrl} onClick={() => setOpen(false)}>
                {t(locale, "Install Free App on Google Play")}
              </a>
              <div className="nav-drawer-web">
                <a className="button secondary" href={loginUrl} onClick={() => setOpen(false)}>
                  {t(locale, "Login")}
                </a>
                <a className="button secondary" href={signupUrl} onClick={() => setOpen(false)}>
                  {t(locale, "Create company")}
                </a>
              </div>
            </div>
          </>
        ) : null}
      </div>
      {open ? <button type="button" className="nav-scrim" aria-label={t(locale, "Close menu")} onClick={() => setOpen(false)} /> : null}
    </header>
  );
}
