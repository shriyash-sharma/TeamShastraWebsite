"use client";

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import {
  appInstallCopyForPath,
  appInstallDismissLabel,
  appInstallKind
} from "@/lib/app-install-copy";
import { playStoreUrl } from "@/lib/site";
import { TOOL_COMPLETE_EVENT } from "@/components/tools/ui";
import { InstallScanQr } from "@/components/InstallScanQr";

export const APP_INSTALL_DISMISS_KEY = "ts_app_install_dismissed_v1";
const BAR_OFFSET_VAR = "--app-install-bar-offset";
const DELAY_MS = 30_000;
const MOBILE_QUERY = "(max-width: 920px)";
const INLINE_SLOT_ID = "app-install-inline-slot";

function isDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(APP_INSTALL_DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

function markDismissed() {
  try {
    window.sessionStorage.setItem(APP_INSTALL_DISMISS_KEY, "1");
  } catch {
    /* private mode: hide for this mount only */
  }
}

function isMobileViewport() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function scrolledHalfway() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 40 && window.scrollY / max >= 0.5;
}

function isToolActionControl(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  const control = target.closest("button, a");
  if (!(control instanceof HTMLElement)) return false;
  if (!control.closest(".tool-section, .tool-layout, .tool-fab")) return false;
  // Locked until the business name + phone are filled: the press shows that error, not the prompt.
  if (control.getAttribute("aria-disabled") === "true") return false;
  const label = `${control.getAttribute("aria-label") ?? ""} ${control.textContent ?? ""}`.toLowerCase();
  return /\b(download|generate|calculate|print)\b/.test(label);
}

/**
 * SEO-safe install prompt. Nothing is rendered on the server or on first paint.
 * Tools wait for Generate / Download / Calculate. Content pages wait for scroll,
 * 30s, or desktop exit intent. Help articles get an inline card only.
 */
export function AppInstallPrompt() {
  const pathname = usePathname() || "/";
  const kind = appInstallKind(pathname);
  const copy = appInstallCopyForPath(pathname);
  const dismissLabel = appInstallDismissLabel(pathname);
  const titleId = useId();
  const barRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [dismissed, setDismissed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [barVisible, setBarVisible] = useState(false);
  const [inlineVisible, setInlineVisible] = useState(false);
  const [inlineHost, setInlineHost] = useState<HTMLElement | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const dismiss = useCallback(() => {
    markDismissed();
    setDismissed(true);
    setBarVisible(false);
    setInlineVisible(false);
    setModalOpen(false);
  }, []);

  useLayoutEffect(() => {
    setDismissed(isDismissed());
    setEngaged(false);
    setBarVisible(false);
    setInlineVisible(false);
    setModalOpen(false);
    setInlineHost(document.getElementById(INLINE_SLOT_ID));
    const media = window.matchMedia(MOBILE_QUERY);
    const syncMobile = () => setMobile(media.matches);
    syncMobile();
    media.addEventListener("change", syncMobile);
    return () => media.removeEventListener("change", syncMobile);
  }, [pathname]);

  useEffect(() => {
    if (kind === "skip" || dismissed) return;

    const markEngaged = () => setEngaged(true);
    const onScroll = () => {
      if (window.scrollY > 24) markEngaged();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", markEngaged, { once: true });
    window.addEventListener("keydown", markEngaged, { once: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", markEngaged);
      window.removeEventListener("keydown", markEngaged);
    };
  }, [kind, dismissed, pathname]);

  useEffect(() => {
    if (kind !== "content" || dismissed || !engaged) return;
    if (mobile) setBarVisible(true);
  }, [kind, dismissed, engaged, mobile, pathname]);

  useEffect(() => {
    if ((kind !== "blog" && kind !== "help") || dismissed || !engaged) return;
    setInlineVisible(true);
    setInlineHost(document.getElementById(INLINE_SLOT_ID));
  }, [kind, dismissed, engaged, pathname]);

  useEffect(() => {
    if (!inlineVisible) return;
    setInlineHost(document.getElementById(INLINE_SLOT_ID));
  }, [inlineVisible, pathname]);

  useEffect(() => {
    if (kind !== "tool" || dismissed) return;

    const open = () => {
      if (isDismissed()) return;
      setModalOpen(true);
    };

    const onComplete = () => open();
    const onClick = (event: MouseEvent) => {
      if (isToolActionControl(event.target)) open();
    };
    const onCalcUse = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (!target.closest(".tool-layout-calc .tool-form")) return;
      // Typing the business name / phone is not using the calculator yet.
      if (target.closest(".tool-lead-fields")) return;
      open();
    };

    window.addEventListener(TOOL_COMPLETE_EVENT, onComplete);
    document.addEventListener("click", onClick, true);
    document.addEventListener("input", onCalcUse, true);
    document.addEventListener("change", onCalcUse, true);
    return () => {
      window.removeEventListener(TOOL_COMPLETE_EVENT, onComplete);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("input", onCalcUse, true);
      document.removeEventListener("change", onCalcUse, true);
    };
  }, [kind, dismissed, pathname]);

  useEffect(() => {
    if (kind !== "content" && kind !== "blog") return;
    if (dismissed || modalOpen) return;

    let opened = false;
    const openModal = () => {
      if (opened || isDismissed()) return;
      opened = true;
      setModalOpen(true);
      setBarVisible(false);
    };

    const timer = kind === "content" ? window.setTimeout(openModal, DELAY_MS) : 0;
    const onScroll = () => {
      if (scrolledHalfway()) openModal();
    };
    const onExit = (event: MouseEvent) => {
      if (kind === "content" && !isMobileViewport() && event.clientY <= 0) openModal();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("mouseleave", onExit);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onExit);
    };
  }, [kind, dismissed, modalOpen, pathname]);

  useEffect(() => {
    const root = document.documentElement;
    const bar = barRef.current;
    if (!barVisible || !bar) {
      root.style.removeProperty(BAR_OFFSET_VAR);
      return;
    }
    const update = () => root.style.setProperty(BAR_OFFSET_VAR, `${Math.ceil(bar.getBoundingClientRect().height)}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty(BAR_OFFSET_VAR);
    };
  }, [barVisible]);

  useEffect(() => {
    if (!modalOpen) return;
    const previous = document.activeElement;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismiss();
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [modalOpen, dismiss]);

  if (kind === "skip" || dismissed) return null;

  const modalTestId = kind === "tool" ? "tool-install-prompt" : "app-install-modal";

  return (
    <>
      {barVisible ? (
        <div ref={barRef} className="app-install-bar" data-testid="app-install-bar" role="region" aria-label={copy.benefit}>
          <p className="app-install-bar-copy">{copy.benefit}</p>
          <a className="button primary" href={playStoreUrl}>
            {copy.cta}
          </a>
          <button type="button" className="app-install-dismiss" aria-label={dismissLabel} onClick={dismiss}>
            ×
          </button>
        </div>
      ) : null}

      {inlineVisible && inlineHost
        ? createPortal(
            <aside className="app-install-inline" data-testid="app-install-inline">
              <p>{copy.benefit}</p>
              <a className="button primary" href={playStoreUrl}>
                {copy.cta}
              </a>
              <button type="button" className="app-install-dismiss" aria-label={dismissLabel} onClick={dismiss}>
                ×
              </button>
            </aside>,
            inlineHost
          )
        : null}

      {modalOpen ? (
        <div className="app-install-overlay" data-testid={modalTestId}>
          <div className="app-install-modal" role="dialog" aria-modal="true" aria-labelledby={titleId}>
            <button ref={closeRef} type="button" className="app-install-dismiss" aria-label={dismissLabel} onClick={dismiss}>
              ×
            </button>
            <div className="app-install-modal-copy">
              <p className="app-install-kicker">TeamShastra for Android</p>
              <h2 id={titleId}>{copy.benefit}</h2>
              <a className="button primary" href={playStoreUrl}>
                {copy.cta}
              </a>
            </div>
            {pathname === "/get" ? null : <InstallScanQr variant="panel" />}
          </div>
        </div>
      ) : null}
    </>
  );
}
