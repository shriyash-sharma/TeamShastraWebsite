import { expect, test, type Page } from "@playwright/test";
import { dismissCookies, mockSupport } from "./helpers";

// A visit is logged only after 4 seconds of visible time.

async function setVisibility(page: Page, state: "visible" | "hidden") {
  await page.evaluate((value) => {
    Object.defineProperty(document, "visibilityState", { configurable: true, get: () => value });
    document.dispatchEvent(new Event("visibilitychange"));
  }, state);
}

async function openPage(page: Page) {
  const dwells: number[] = [];
  await dismissCookies(page);
  await mockSupport(page);
  page.on("request", (request) => {
    if (request.url().endsWith("/visitor/presence")) dwells.push(request.postDataJSON().dwell_seconds);
  });
  await page.goto("/");
  // The lazy chat widget starts the visible clock when it loads.
  await page.getByTestId("visitor-chat-launch").waitFor();
  return dwells;
}

test("leaving before 4 seconds logs nothing", async ({ page }) => {
  const dwells = await openPage(page);
  await page.waitForTimeout(1_000);
  await setVisibility(page, "hidden");
  await page.waitForTimeout(5_000);
  expect(dwells).toEqual([]);
});

test("hidden time does not count, and returning resumes the clock", async ({ page }) => {
  const dwells = await openPage(page);
  await page.waitForTimeout(1_000);
  await setVisibility(page, "hidden");
  await page.waitForTimeout(5_000);
  await setVisibility(page, "visible");
  await page.waitForTimeout(1_000);
  expect(dwells).toEqual([]);
  await expect.poll(() => dwells, { timeout: 5_000 }).toEqual([4]);
});

test("a later page load in the same tab starts a new visit", async ({ page }) => {
  const sessions: string[] = [];
  await dismissCookies(page);
  await mockSupport(page);
  page.on("request", (request) => {
    if (!request.url().endsWith("/visitor/presence")) return;
    const sessionId = request.postDataJSON().session_id as string | undefined;
    if (sessionId) sessions.push(sessionId);
  });

  await page.goto("/");
  await page.getByTestId("visitor-chat-launch").waitFor();
  await expect.poll(() => sessions.length, { timeout: 8_000 }).toBeGreaterThan(0);
  const first = sessions[0];

  await page.goto("/tools/salary-slip-generator");
  await page.getByTestId("visitor-chat-launch").waitFor();
  await expect.poll(() => sessions.some((id) => id !== first), { timeout: 8_000 }).toBe(true);
});
