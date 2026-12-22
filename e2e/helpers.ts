import type { Page } from "@playwright/test";

export async function dismissCookies(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem("ts_cookie_consent_v1", "declined");
    window.localStorage.removeItem("ts_visitor_support_v1");
  });
}

export async function openVisitorChat(page: Page) {
  await page.goto("/");
  await page.getByTestId("visitor-chat-launch").click();
  await page.getByTestId("visitor-chat-panel").waitFor();
}

/**
 * Answers the website's support proxy (/api/support/visitor/*) inside the browser, so tests that
 * open or use the chat never start a real conversation or send a message to the support inbox.
 */
export async function mockSupport(page: Page) {
  const messages: Array<{ id: string; body: string; sender_kind: string; sender_is_staff: boolean; created_at: string }> = [];
  await page.route(/\/api\/support\/visitor\//, async (route) => {
    const request = route.request();
    const path = new URL(request.url()).pathname;
    if (path.endsWith("/visitor/presence") || path.endsWith("/visitor/tool-lead")) {
      await route.fulfill({ status: 204, body: "" });
      return;
    }
    if (path.endsWith("/visitor/start")) {
      await route.fulfill({ json: { conversation_id: "e2e-conversation", session_token: "e2e-session" } });
      return;
    }
    if (path.endsWith("/visitor/messages") && request.method() === "POST") {
      const { body } = request.postDataJSON() as { body: string };
      const saved = {
        id: `e2e-${messages.length + 1}`,
        body,
        sender_kind: "visitor",
        sender_is_staff: false,
        created_at: new Date().toISOString()
      };
      messages.push(saved);
      await route.fulfill({ json: saved });
      return;
    }
    await route.fulfill({ json: { items: messages } });
  });
}

export type CapturedLead = Record<string, unknown>;

/**
 * Answers the free-tool lead endpoint in the browser and records every body, so tests never
 * write a lead to a real backend. `status` lets a test pretend the API is down.
 */
export async function captureToolLeads(page: Page, status = 204): Promise<CapturedLead[]> {
  const leads: CapturedLead[] = [];
  await page.route(/\/api\/support\/visitor\/tool-lead$/, async (route) => {
    try {
      leads.push(route.request().postDataJSON() as CapturedLead);
    } catch {
      leads.push({ unreadable: route.request().postData() });
    }
    await route.fulfill(status === 204 ? { status: 204, body: "" } : { status, json: { detail: "down" } });
  });
  return leads;
}

/** Replaces window.print so a test can count Download PDF / Print presses without a dialog. */
export async function stubPrint(page: Page) {
  await page.addInitScript(() => {
    (window as unknown as { __prints: number }).__prints = 0;
    window.print = () => {
      (window as unknown as { __prints: number }).__prints += 1;
    };
  });
}

export async function printCount(page: Page): Promise<number> {
  return page.evaluate(() => (window as unknown as { __prints: number }).__prints);
}

/** Waits until React has hydrated the tool form, so typed text is not reset by hydration. */
export async function toolHydrated(page: Page) {
  await page.waitForFunction(() => {
    const input = document.querySelector(".tool-form input");
    return !!input && Object.keys(input).some((key) => key.startsWith("__reactFiber"));
  });
  // Saved details load in an effect right after hydration.
  await page.waitForTimeout(150);
}
