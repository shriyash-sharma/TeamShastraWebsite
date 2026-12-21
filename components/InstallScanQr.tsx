"use client";

import { useEffect, useState } from "react";
import { getPageHref, referralChangedEvent, srcForPath } from "@/lib/referral";
import { currentReferral } from "@/lib/referral-browser";
import styles from "./InstallScanQr.module.css";

function scanLabel() {
  return document.documentElement.lang.toLowerCase().startsWith("hi")
    ? "फ़ोन पर इंस्टॉल करने के लिए स्कैन करें"
    : "Scan to install on your phone";
}

/** Desktop QR that opens /get with the kept code (if any) and this page's SRC. Hidden on small screens. */
export function InstallScanQr() {
  const [href, setHref] = useState<string | null>(null);
  const [svg, setSvg] = useState<{ viewBox: string; d: string } | null>(null);
  const [label, setLabel] = useState("Scan to install on your phone");
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 921px)");
    const syncMedia = () => setDesktop(media.matches);
    syncMedia();
    media.addEventListener("change", syncMedia);

    const pageGetUrl = () => getPageHref(currentReferral()?.code ?? null, srcForPath(window.location.pathname));

    const syncHref = () => {
      setHref(pageGetUrl());
      setLabel(scanLabel());
    };
    syncHref();
    window.addEventListener(referralChangedEvent, syncHref);
    window.addEventListener("ts-cookie-consent", syncHref);

    let cancelled = false;
    const draw = async () => {
      const { encodeQr, qrPath } = await import("@/lib/tools/qr");
      if (cancelled) return;
      const url = pageGetUrl();
      try {
        const matrix = encodeQr(url, "M");
        setSvg({ viewBox: `0 0 ${matrix.length + 8} ${matrix.length + 8}`, d: qrPath(matrix) });
      } catch {
        setSvg(null);
      }
    };

    const idleId = window.setTimeout(() => {
      void draw();
    }, 1);

    return () => {
      cancelled = true;
      media.removeEventListener("change", syncMedia);
      window.removeEventListener(referralChangedEvent, syncHref);
      window.removeEventListener("ts-cookie-consent", syncHref);
      window.clearTimeout(idleId);
    };
  }, []);

  if (!desktop || !href) return null;

  return (
    <a className={styles.scan} href={href} data-testid="install-scan-qr" data-get-url={href}>
      {svg ? (
        <svg className={styles.qr} role="img" aria-label={label} viewBox={svg.viewBox} width={112} height={112} shapeRendering="crispEdges">
          <rect width="100%" height="100%" fill="#ffffff" />
          <path d={svg.d} fill="#17201c" />
        </svg>
      ) : (
        <span className={styles.placeholder} aria-hidden="true" />
      )}
      <span>{label}</span>
    </a>
  );
}
