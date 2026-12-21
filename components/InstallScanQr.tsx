"use client";

import { useEffect, useState } from "react";
import { getPageHref, referralChangedEvent, srcForPath } from "@/lib/referral";
import { currentReferral } from "@/lib/referral-browser";
import styles from "./InstallScanQr.module.css";

type ScanCopy = { label: string; title: string; hint: string };

const EN_COPY: ScanCopy = {
  label: "Scan to install on your phone",
  title: "Scan to install",
  hint: "Point your phone camera at the code"
};

const HI_COPY: ScanCopy = {
  label: "फ़ोन पर इंस्टॉल करने के लिए स्कैन करें",
  title: "इंस्टॉल करने के लिए स्कैन करें",
  hint: "फ़ोन का कैमरा कोड पर रखें"
};

function scanCopy(): ScanCopy {
  return document.documentElement.lang.toLowerCase().startsWith("hi") ? HI_COPY : EN_COPY;
}

type Props = {
  /** `row` sits beside install CTAs; `panel` is the larger stacked card used inside the install modal. */
  variant?: "row" | "panel";
};

/** Desktop QR that opens /get with the kept code (if any) and this page's SRC. Hidden on small screens. */
export function InstallScanQr({ variant = "row" }: Props) {
  const [href, setHref] = useState<string | null>(null);
  const [svg, setSvg] = useState<{ viewBox: string; d: string } | null>(null);
  const [copy, setCopy] = useState<ScanCopy>(EN_COPY);
  const [desktop, setDesktop] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 921px)");
    const syncMedia = () => setDesktop(media.matches);
    syncMedia();
    media.addEventListener("change", syncMedia);

    const pageGetUrl = () => getPageHref(currentReferral()?.code ?? null, srcForPath(window.location.pathname));

    const syncHref = () => {
      setHref(pageGetUrl());
      setCopy(scanCopy());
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
    <a
      className={variant === "panel" ? `${styles.scan} ${styles.panel}` : styles.scan}
      href={href}
      aria-label={copy.label}
      data-testid="install-scan-qr"
      data-get-url={href}
    >
      {svg ? (
        <svg className={styles.qr} aria-hidden="true" viewBox={svg.viewBox} width={132} height={132} shapeRendering="crispEdges">
          <rect width="100%" height="100%" fill="#ffffff" />
          <path d={svg.d} fill="#17201c" />
        </svg>
      ) : (
        <span className={styles.placeholder} aria-hidden="true" />
      )}
      <span className={styles.text}>
        <span className={styles.title}>{copy.title}</span>
        <span className={styles.hint}>{copy.hint}</span>
      </span>
    </a>
  );
}
