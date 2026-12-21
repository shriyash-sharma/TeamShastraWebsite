"use client";

import { useEffect, useState } from "react";
import { playStoreUrl } from "@/lib/site";
import { TOOL_COMPLETE_EVENT } from "./ui";

/** Shown after a free tool is used, so /tools visitors can install the app. */
export function ToolInstallPrompt() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const onComplete = () => setReady(true);
    window.addEventListener(TOOL_COMPLETE_EVENT, onComplete);
    return () => window.removeEventListener(TOOL_COMPLETE_EVENT, onComplete);
  }, []);

  return (
    <aside className={`tool-install-prompt${ready ? " is-ready" : ""}`} data-testid="tool-install-prompt">
      <p>Save this customer &amp; send automatic WhatsApp AMC reminders in the TeamShastra App</p>
      <a className="button primary" href={playStoreUrl}>
        Install Free App on Google Play
      </a>
    </aside>
  );
}
