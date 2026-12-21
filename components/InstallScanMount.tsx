"use client";

import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { InstallScanQr } from "@/components/InstallScanQr";
import { isSignupHref, isTeamShastraPlayHref } from "@/lib/referral";

const GROUP_SELECTOR = ".hero-actions, .seo-cta-actions, .cta-actions, [data-testid='tool-install-prompt'] .app-install-modal, [data-testid='app-install-modal'] .app-install-modal";

function groupHasInstallLink(group: Element): boolean {
  return [...group.querySelectorAll("a[href]")].some((node) => {
    const href = node.getAttribute("href") ?? "";
    return isTeamShastraPlayHref(href) || isSignupHref(href);
  });
}

function collectHosts(): HTMLElement[] {
  const hosts: HTMLElement[] = [];
  document.querySelectorAll(GROUP_SELECTOR).forEach((group) => {
    if (!(group instanceof HTMLElement) || !groupHasInstallLink(group)) return;
    const inside = group.classList.contains("app-install-modal");
    const parent = inside ? group : group.parentElement;
    if (!parent) return;
    const marker = inside ? "tool" : "cta";
    let host = parent.querySelector<HTMLElement>(`:scope > [data-ts-install-qr="${marker}"]`);
    if (!host) {
      host = document.createElement("div");
      host.dataset.tsInstallQr = marker;
      if (inside) group.appendChild(host);
      else group.insertAdjacentElement("afterend", host);
    }
    hosts.push(host);
  });
  return hosts;
}

/** Places the desktop scan QR next to install CTAs without editing Header.tsx. */
export function InstallScanMount() {
  const pathname = usePathname();
  const [hosts, setHosts] = useState<HTMLElement[]>([]);

  useEffect(() => {
    if (pathname === "/get") {
      setHosts([]);
      return;
    }
    let cancelled = false;
    const place = () => {
      if (!cancelled) setHosts(collectHosts());
    };
    place();
    const frame = window.requestAnimationFrame(place);
    window.addEventListener("ts-app-install-visible", place);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("ts-app-install-visible", place);
      document.querySelectorAll("[data-ts-install-qr]").forEach((node) => node.remove());
    };
  }, [pathname]);

  return (
    <>
      {hosts.map((host, index) => createPortal(<InstallScanQr key={index} />, host))}
    </>
  );
}
