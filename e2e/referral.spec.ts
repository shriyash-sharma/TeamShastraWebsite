import { expect, test, type Page } from "@playwright/test";
import {
  REFERRAL_TTL_MS,
  captureReferralFromSearch,
  cleanReferralCode,
  cleanReferralSrc,
  getPageHref,
  playStoreHref,
  readKeptReferral,
  signupHref,
  srcForPath,
  type KeyValueStore
} from "../lib/referral";
import { dismissCookies } from "./helpers";

function memoryStore(): KeyValueStore {
  const data = new Map<string, string>();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => {
      data.set(key, value);
    },
    removeItem: (key) => {
      data.delete(key);
    }
  };
}

async function acceptCookies(page: Page) {
  await page.addInitScript(() => {
    window.localStorage.setItem("ts_cookie_consent_v1", "accepted");
    window.localStorage.removeItem("ts_visitor_support_v1");
  });
}

async function ready(page: Page) {
  await expect(page.locator("html")).toHaveAttribute("data-ts-referral", "ready");
}

async function focusedHref(page: Page, name: string | RegExp) {
  await ready(page);
  const link = page.getByRole("link", { name }).first();
  await link.dispatchEvent("pointerdown");
  await link.focus();
  return link.getAttribute("href");
}

function playReferrer(href: string | null): string {
  expect(href).toBeTruthy();
  const raw = href!;
  expect(raw).toContain("play.google.com/store/apps/details?id=com.teamshastra.mobile");
  const marker = "referrer=";
  const index = raw.indexOf(marker);
  expect(index).toBeGreaterThan(-1);
  return decodeURIComponent(raw.slice(index + marker.length));
}

test("code and SRC cleaning", () => {
  expect(cleanReferralCode(" ab-cd_12 ")).toBe("ABCD12");
  expect(cleanReferralCode("wxyz")).toBe("WXYZ");
  expect(cleanReferralCode("ab")).toBeNull();
  expect(cleanReferralCode("abc!")).toBeNull();
  expect(cleanReferralCode("A".repeat(17))).toBeNull();
  expect(cleanReferralSrc(" QR ")).toBe("qr");
  expect(cleanReferralSrc("tool-salary-slip-generator")).toBe("tool-salary-slip-generator");
  expect(cleanReferralSrc("-home")).toBeNull();
  expect(cleanReferralSrc("Home!")).toBeNull();
  expect(srcForPath("/")).toBe("home");
  expect(srcForPath("/pricing")).toBe("pricing");
  expect(srcForPath("/hi")).toBe("home");
  expect(srcForPath("/hi/features/gps-attendance-app")).toBe("gps-attendance-app");
  expect(srcForPath("/tools/salary-slip-generator")).toBe("tool-salary-slip-generator");
  expect(playStoreHref("ABCD", "home")).toBe(
    "https://play.google.com/store/apps/details?id=com.teamshastra.mobile&referrer=" +
      encodeURIComponent("utm_source=share&utm_medium=web&utm_content=ABCD&utm_campaign=home")
  );
  expect(playStoreHref(null, "pricing")).toBe(
    "https://play.google.com/store/apps/details?id=com.teamshastra.mobile&referrer=" +
      encodeURIComponent("utm_source=website&utm_medium=web&utm_campaign=pricing")
  );
  expect(signupHref("ABCD", "qr")).toBe("https://app.teamshastra.com/signup?ref=ABCD&src=qr");
  expect(signupHref(null, "home")).toBe("https://app.teamshastra.com/signup?src=home");
  expect(getPageHref("ABCD", "home")).toBe("https://teamshastra.com/get?ref=ABCD&src=home");
});

test("30-day expiry, latest link wins, visit without ref keeps the code", () => {
  const local = memoryStore();
  const session = memoryStore();
  const stores = { local, session };
  const t0 = 1_700_000_000_000;

  captureReferralFromSearch("?ref=aa-aa", stores, { persist: true, now: t0 });
  expect(readKeptReferral(stores, true, t0)?.code).toBe("AAAA");

  captureReferralFromSearch("", stores, { persist: true, now: t0 + 1000 });
  expect(readKeptReferral(stores, true, t0 + 1000)?.code).toBe("AAAA");

  captureReferralFromSearch("?ref=bbbb&src=qr", stores, { persist: true, now: t0 + 2000 });
  expect(readKeptReferral(stores, true, t0 + 2000)).toMatchObject({ code: "BBBB", src: "qr" });

  captureReferralFromSearch("?ref=!!", stores, { persist: true, now: t0 + 3000 });
  expect(readKeptReferral(stores, true, t0 + 3000)?.code).toBe("BBBB");

  expect(readKeptReferral(stores, true, t0 + 2000 + REFERRAL_TTL_MS + 1)).toBeNull();
});

test("without consent the code stays in session only", () => {
  const local = memoryStore();
  const session = memoryStore();
  const stores = { local, session };
  captureReferralFromSearch("?ref=cccc", stores, { persist: false, now: Date.now() });
  expect(readKeptReferral(stores, false)?.code).toBe("CCCC");
  expect(local.getItem("ts_referral_v1")).toBeNull();
  expect(session.getItem("ts_referral_v1")).toContain("CCCC");
});

test("tagged Play and sign-up links on home, a tool page and a Hindi page", async ({ page }) => {
  await acceptCookies(page);

  await page.goto("/?ref=team-01&src=qr");
  await ready(page);
  expect(playReferrer(await focusedHref(page, "Install Free App on Google Play"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=TEAM01&utm_campaign=qr"
  );
  expect(await focusedHref(page, "Create company")).toBe("https://app.teamshastra.com/signup?ref=TEAM01&src=qr");

  await page.goto("/pricing");
  expect(playReferrer(await focusedHref(page, "Get it on Google Play"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=TEAM01&utm_campaign=qr"
  );

  await page.goto("/tools/salary-slip-generator");
  expect(playReferrer(await focusedHref(page, "Install Free App on Google Play"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=TEAM01&utm_campaign=qr"
  );

  await page.goto("/hi");
  expect(playReferrer(await focusedHref(page, "Google Play पर फ्री ऐप इंस्टॉल करें"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=TEAM01&utm_campaign=qr"
  );

  await page.goto("/");
  const html = await (await page.request.get("/")).text();
  expect(html).toContain("https://play.google.com/store/apps/details?id=com.teamshastra.mobile");
  expect(html).not.toContain("utm_content=TEAM01");
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1] ?? "";
  expect(ld).toContain("https://play.google.com/store/apps/details?id=com.teamshastra.mobile");
  expect(ld).not.toContain("referrer=");
});

test("a later page uses its own SRC when the kept link had no src", async ({ page }) => {
  await acceptCookies(page);
  await page.goto("/?ref=KEEP01");
  await ready(page);
  await page.goto("/pricing");
  expect(playReferrer(await focusedHref(page, "Get it on Google Play"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=KEEP01&utm_campaign=pricing"
  );
  await page.goto("/tools/salary-slip-generator");
  expect(playReferrer(await focusedHref(page, "Install Free App on Google Play"))).toBe(
    "utm_source=share&utm_medium=web&utm_content=KEEP01&utm_campaign=tool-salary-slip-generator"
  );
});

test("home without a code tags website SRC", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/");
  expect(playReferrer(await focusedHref(page, "Install Free App on Google Play"))).toBe(
    "utm_source=website&utm_medium=web&utm_campaign=home"
  );
  expect(await focusedHref(page, "Create company")).toBe("https://app.teamshastra.com/signup?src=home");
});

test("declined cookies keep the code for this visit only", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/?ref=SESS01");
  await ready(page);
  expect(playReferrer(await focusedHref(page, "Install Free App on Google Play"))).toContain("utm_content=SESS01");
  expect(await page.evaluate(() => window.localStorage.getItem("ts_referral_v1"))).toBeNull();
  expect(await page.evaluate(() => window.sessionStorage.getItem("ts_referral_v1"))).toContain("SESS01");
  await page.goto("/pricing");
  expect(playReferrer(await focusedHref(page, "Get it on Google Play"))).toContain("utm_content=SESS01");
});

test("desktop QR opens /get with the kept code and page SRC", async ({ page }) => {
  await acceptCookies(page);
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/?ref=QRCODE1");
  await ready(page);
  const qr = page.getByTestId("install-scan-qr").first();
  await expect(qr).toBeVisible();
  await expect(qr).toHaveAttribute("data-get-url", "https://teamshastra.com/get?ref=QRCODE1&src=home");
  await expect(qr.locator("svg")).toBeVisible();

  await page.goto("/tools/salary-slip-generator");
  await page.getByRole("button", { name: "Download PDF" }).first().click();
  const toolQr = page.getByTestId("tool-install-prompt").getByTestId("install-scan-qr");
  await expect(toolQr).toBeVisible();
  await expect(toolQr).toHaveAttribute(
    "data-get-url",
    "https://teamshastra.com/get?ref=QRCODE1&src=tool-salary-slip-generator"
  );
});

test("/get is noindex and absent from the sitemap", async ({ request }) => {
  const page = await request.get("/get?ref=ABCD");
  expect(page.status()).toBe(200);
  const html = await page.text();
  expect(html).toMatch(/noindex/i);
  expect(html).toContain("Install Free App on Google Play");
  expect(html).toContain("Create company");
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("https://teamshastra.com/get");
});

/** Keep /get on screen so both fallback buttons can be asserted after the auto-redirect is blocked. */
async function blockGetRedirect(page: Page) {
  await page.addInitScript(() => {
    (window as Window & { __tsHoldGetRedirect?: boolean }).__tsHoldGetRedirect = true;
  });
}

test.describe("/get on Android", () => {
  test.use({
    userAgent:
      "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
  });

  test("saves the code and sends Android to Play, with both buttons if redirect is blocked", async ({ page }) => {
    await acceptCookies(page);
    await blockGetRedirect(page);
    await page.goto("/get?ref=and-01&src=qr");
    await ready(page);
    const main = page.locator("#main-content");
    await Promise.all([
      expect(main.getByRole("link", { name: "Install Free App on Google Play" })).toBeVisible(),
      expect(main.getByRole("link", { name: "Create company" })).toBeVisible()
    ]);
    await expect(main.getByRole("link", { name: "Install Free App on Google Play" })).toHaveAttribute(
      "href",
      playStoreHref("AND01", "qr")
    );
    expect(await page.evaluate(() => window.sessionStorage.getItem("ts_referral_v1") || window.localStorage.getItem("ts_referral_v1"))).toContain(
      "AND01"
    );
  });

  test("Android redirect goes to the tagged Play Store URL", async ({ page }) => {
    await page.route("https://play.google.com/**", (route) => route.fulfill({ status: 200, body: "play", contentType: "text/plain" }));
    await page.goto("/get?ref=AND02&src=qr");
    await page.waitForURL(/play\.google\.com/);
    expect(page.url()).toContain("referrer=");
    expect(decodeURIComponent(page.url())).toContain("utm_content=AND02");
  });
});

test.describe("/get on iPhone", () => {
  test.use({
    userAgent:
      "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1"
  });

  test("sends iPhone to sign-up and still shows both buttons", async ({ page }) => {
    await blockGetRedirect(page);
    await page.goto("/get?ref=IOS01&src=qr");
    const main = page.locator("#main-content");
    await Promise.all([
      expect(main.getByRole("link", { name: "Install Free App on Google Play" })).toBeVisible(),
      expect(main.getByRole("link", { name: "Create company" })).toBeVisible()
    ]);
    await expect(main.getByRole("link", { name: "Create company" })).toHaveAttribute("href", signupHref("IOS01", "qr"));
  });

  test("iPhone redirect goes to tagged sign-up", async ({ page }) => {
    await page.route("https://app.teamshastra.com/**", (route) =>
      route.fulfill({ status: 200, body: "signup", contentType: "text/plain" })
    );
    await page.goto("/get?ref=IOS02&src=qr");
    await page.waitForURL(/app\.teamshastra\.com\/signup/);
    expect(page.url()).toContain("ref=IOS02");
    expect(page.url()).toContain("src=qr");
  });
});

test.describe("/get on desktop", () => {
  test("sends desktop to sign-up", async ({ page }) => {
    await page.route("https://app.teamshastra.com/**", (route) =>
      route.fulfill({ status: 200, body: "signup", contentType: "text/plain" })
    );
    await page.goto("/get?ref=DSK01&src=qr");
    await page.waitForURL(/app\.teamshastra\.com\/signup/);
    expect(page.url()).toContain("ref=DSK01");
  });

  test("an invalid code still works on /get", async ({ page }) => {
    await blockGetRedirect(page);
    await page.goto("/get?ref=!!&src=qr");
    await ready(page);
    const main = page.locator("#main-content");
    await Promise.all([
      expect(main.getByRole("link", { name: "Install Free App on Google Play" })).toBeVisible(),
      expect(main.getByRole("link", { name: "Create company" })).toBeVisible()
    ]);
    await expect(main.getByRole("link", { name: "Install Free App on Google Play" })).toHaveAttribute("href", playStoreHref(null, "qr"));
    await expect(main.getByRole("link", { name: "Create company" })).toHaveAttribute("href", signupHref(null, "qr"));
    expect(await page.evaluate(() => window.localStorage.getItem("ts_referral_v1") || window.sessionStorage.getItem("ts_referral_v1"))).toBeNull();
  });
});
