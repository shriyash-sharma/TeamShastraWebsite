import { expect, test, type Page } from "@playwright/test";
import { appInstallCopyByPath, appInstallCopyForPath, appInstallKind } from "../lib/app-install-copy";
import { guidePath, guides } from "../lib/blog";
import { helpArticlesFor, helpPath } from "../lib/help";
import { hindiPathByEnglishPath } from "../lib/seo/landing/hi/paths";
import { featureLandingPath, featureLandings } from "../lib/seo/landing/features";
import { industryLandingPath, industryLandings } from "../lib/seo/landing/industries";
import { comparePages } from "../lib/seo/compare";
import { getAllSeoSlugs } from "../lib/seo/slugs";
import { pages } from "../lib/site";
import { toolPath, tools, toolsHubPath } from "../lib/tools";
import { dismissCookies } from "./helpers";

const SKIP_PATHS = new Set(["/get", "/privacy", "/privacy-policy", "/terms", "/cookies", "/account-deletion"]);

function publicPromptPaths(): string[] {
  return [
    ...pages.map((page) => page.path).filter((path) => !SKIP_PATHS.has(path)),
    "/tools",
    "/help",
    "/compare",
    ...featureLandings.map((page) => featureLandingPath(page.slug)),
    ...industryLandings.map((page) => industryLandingPath(page.slug)),
    ...getAllSeoSlugs().map((slug) => `/${slug}`),
    ...comparePages.filter((page) => page.path.startsWith("/compare/")).map((page) => page.path),
    ...tools.map((tool) => toolPath(tool.slug)),
    toolsHubPath,
    ...guides.map((guide) => guidePath(guide.slug)),
    ...helpArticlesFor("en").map((article) => helpPath(article.slug, "en")),
    ...Object.values(hindiPathByEnglishPath)
  ];
}

async function engage(page: Page) {
  await page.mouse.wheel(0, 120);
  await page.evaluate(() => window.scrollBy(0, 80)).catch(() => undefined);
}

test("every public English and Hindi URL has unique install copy", () => {
  const paths = [...new Set(publicPromptPaths())];
  expect(paths.length).toBeGreaterThanOrEqual(174);
  const missing = paths.filter((path) => !appInstallCopyByPath[path]);
  expect(missing, missing.join(", ")).toEqual([]);
  expect(Object.keys(appInstallCopyByPath).sort()).toEqual(expect.arrayContaining(paths.sort()));

  expect(appInstallCopyForPath("/industries/cctv-installer-software").benefit).toBe(
    "Send CCTV service reports with camera photos & automate AMC renewals."
  );
  expect(appInstallCopyForPath("/hvac-service-management").benefit).toBe(
    "Run AC/HVAC repair jobs, gas-refill AMCs & GST billing in one app."
  );
  expect(appInstallCopyForPath("/tools/salary-slip-generator").benefit).toBe(
    "Save this employee & auto-generate monthly payslips in the app."
  );
  expect(appInstallCopyForPath("/tools/gst-invoice-generator").benefit).toBe(
    "Save this client & send GST invoices on WhatsApp in 10 seconds."
  );
  expect(appInstallCopyForPath("/hi/industries/cctv-installer-software").benefit).toBe(
    "CCTV जॉब फोटो, AMC रिमाइंडर और GST बिल एक ही ऐप में।"
  );
  expect(appInstallCopyForPath("/hi").cta).toBe("ऐप इंस्टॉल करें");
  expect(appInstallCopyForPath("/pricing").benefit).not.toMatch(/2 users/i);
  expect(appInstallKind("/tools/gst-calculator")).toBe("tool");
  expect(appInstallKind("/blog/salary-slip-format")).toBe("blog");
  expect(appInstallKind("/help/getting-started-with-teamshastra")).toBe("help");
  expect(appInstallKind("/help")).toBe("content");
  expect(appInstallKind("/privacy")).toBe("skip");
  expect(appInstallKind("/get")).toBe("skip");
});

test("legal and /get pages never show an install prompt", async ({ page }) => {
  await dismissCookies(page);
  await page.addInitScript(() => {
    (window as Window & { __tsHoldGetRedirect?: boolean }).__tsHoldGetRedirect = true;
  });
  for (const path of ["/privacy", "/terms", "/cookies", "/get"]) {
    await page.goto(path);
    if (path !== "/get") await engage(page);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
    await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
    await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
    await expect(page.getByTestId("app-install-inline")).toHaveCount(0);
  }
});

test("tool pages stay clear until Generate or Download", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/gst-invoice-generator");
  await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
  await page.getByRole("button", { name: "Download PDF" }).first().click();
  await expect(page.getByTestId("tool-install-prompt")).toContainText(
    "Save this client & send GST invoices on WhatsApp in 10 seconds."
  );
});

test("content pages keep a clean first paint, then show a slim mobile bar after engagement", async ({ page }) => {
  await dismissCookies(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/industries/cctv-installer-software");
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
  await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
  await engage(page);
  const bar = page.getByTestId("app-install-bar");
  await expect(bar).toBeVisible();
  await expect(bar).toContainText("Send CCTV service reports with camera photos & automate AMC renewals.");
  await expect(bar.getByRole("link", { name: "Install App" })).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.teamshastra.mobile"
  );
  const box = await bar.boundingBox();
  expect(box && box.height <= 64).toBeTruthy();
  await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
  await bar.getByRole("button", { name: "Dismiss install prompt" }).click();
  await expect(bar).toHaveCount(0);
  await page.goto("/hvac-service-management");
  await engage(page);
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
  await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
});

test("feature pages stay above the cookie banner and open the modal after half a scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/features/gst-billing-invoice");
  await expect(page.locator(".cookie-banner")).toBeVisible();
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
  await engage(page);
  const bar = page.getByTestId("app-install-bar");
  await expect(bar).toBeVisible();
  const cookie = page.locator(".cookie-banner");
  const barBox = await bar.boundingBox();
  const cookieBox = await cookie.boundingBox();
  expect(barBox && cookieBox && barBox.y + barBox.height <= cookieBox.y + 1).toBeTruthy();
  await page.getByTestId("cookie-decline").click();
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.getByTestId("app-install-modal")).toContainText(
    "Create GST tax invoices on-site and share PDFs on WhatsApp."
  );
});

test("blog pages show an inline card after engagement and a modal after half a scroll", async ({ page }) => {
  await dismissCookies(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/blog/salary-slip-format");
  await expect(page.getByTestId("app-install-inline")).toHaveCount(0);
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
  await engage(page);
  await expect(page.getByTestId("app-install-inline")).toContainText(
    "Generate & share clean staff salary slips on WhatsApp in 1 tap."
  );
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.getByTestId("app-install-modal")).toContainText(
    "Generate & share clean staff salary slips on WhatsApp in 1 tap."
  );
});

test("help articles show only a footer card, never a popup", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/help/getting-started-with-teamshastra");
  await engage(page);
  await expect(page.getByTestId("app-install-inline")).toContainText(
    "Ready to set up your company? Open or install TeamShastra on Android."
  );
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
  await expect(page.getByTestId("app-install-bar")).toHaveCount(0);
});

test("Hindi pages use the Hindi install line", async ({ page }) => {
  await dismissCookies(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/hi/industries/cctv-installer-software");
  await engage(page);
  await expect(page.getByTestId("app-install-bar")).toContainText("CCTV जॉब फोटो, AMC रिमाइंडर और GST बिल एक ही ऐप में।");
  await expect(page.getByTestId("app-install-bar").getByRole("link", { name: "ऐप इंस्टॉल करें" })).toBeVisible();
});

test("a tools calculator opens the modal after the visitor changes a field", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/gst-calculator");
  await expect(page.getByLabel("Amount (₹)")).toBeVisible();
  await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
  await page.getByLabel("Amount (₹)").fill("25000");
  await expect(page.getByTestId("tool-install-prompt")).toBeVisible();
});
