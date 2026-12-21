import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { locales } from "../lib/i18n/locales";
import { liveLocales } from "../lib/i18n/paths";
import { dismissCookies, mockSupport } from "./helpers";

// Header language menu (components/LanguageMenu.tsx) and the hreflang rules behind it.

const origin = "https://teamshastra.com";

function alternatesOf(html: string): Record<string, string> {
  const head = html.split("</head>")[0];
  const map: Record<string, string> = {};
  for (const m of head.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"\/>/g)) map[m[1]] = m[2];
  return map;
}

test("hreflang is reciprocal: every version of a page carries the same map, x-default is English", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const paths = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(origin.length) || "/");
  const problems: string[] = [];
  for (const path of paths) {
    const map = alternatesOf(await (await request.get(path)).text());
    if (!Object.keys(map).length) continue;
    if (map["x-default"] !== map["en-IN"]) problems.push(`${path}: x-default is not the English page`);
    const self = `${origin}${path === "/" ? "" : path}`;
    if (!Object.values(map).includes(self)) problems.push(`${path}: its own URL is missing from its hreflang map`);
    for (const [tag, url] of Object.entries(map)) {
      if (tag === "x-default" || url === self) continue;
      const other = alternatesOf(await (await request.get(url.slice(origin.length) || "/")).text());
      if (JSON.stringify(other) !== JSON.stringify(map)) problems.push(`${path} → ${tag}: maps differ`);
    }
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("the menu is plain links in the served HTML, once per page", async ({ request }) => {
  for (const path of ["/", "/pricing", "/features/gps-attendance-app", "/hi", "/hi/features/gps-attendance-app"]) {
    const html = await (await request.get(path)).text();
    expect(html.match(/<details class="lang-menu"/g), path).toHaveLength(1);
    for (const code of liveLocales) expect(html, `${path} lists ${code}`).toContain(`hrefLang="${locales[code].tag}" lang="${code}"`);
  }
});

test.describe("in the browser", () => {
  test.beforeEach(async ({ page }) => {
    await dismissCookies(page);
    await mockSupport(page);
  });

  test("switching language keeps the page and translates the header", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/features/gps-attendance-app", { waitUntil: "networkidle" });
    const menu = page.locator(".lang-menu");
    await menu.locator("summary").click();
    await expect(menu.getByRole("link", { name: "English", exact: true })).toHaveAttribute("aria-current", "true");
    await menu.getByRole("link", { name: /हिन्दी/ }).click();
    await expect(page).toHaveURL(/\/hi\/features\/gps-attendance-app$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "hi-IN");
    await expect(page.locator(".nav-links").getByRole("link", { name: "कीमत" })).toBeVisible();
    await expect(page.locator(".site-footer")).toContainText("सर्वाधिकार सुरक्षित");
    await expect(menu).not.toHaveAttribute("open", "");
    await menu.locator("summary").click();
    await menu.getByRole("link", { name: "English", exact: true }).click();
    await expect(page).toHaveURL(/\/features\/gps-attendance-app$/);
    await expect(page).not.toHaveURL(/\/hi\//);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
  });

  test("a page without a translation offers that language's home page, marked", async ({ page }) => {
    await page.goto("/pricing");
    const menu = page.locator(".lang-menu");
    await menu.locator("summary").click();
    const hindi = menu.getByRole("link", { name: /हिन्दी/ });
    await expect(hindi).toHaveAttribute("href", "/hi");
    await expect(hindi).toContainText("होम");
  });

  test("works by keyboard and closes on Escape and outside click", async ({ page }) => {
    await page.goto("/");
    const summary = page.locator(".lang-menu summary");
    await summary.focus();
    await page.keyboard.press("Enter");
    await expect(page.locator(".lang-menu")).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(page.locator(".lang-menu")).not.toHaveAttribute("open", "");
    await expect(summary).toBeFocused();
    await summary.click();
    await page.locator("main h1").first().click();
    await expect(page.locator(".lang-menu")).not.toHaveAttribute("open", "");
  });

  // 1279/1280 is where the header switches between the menu button and the full row of links.
  for (const width of [360, 961, 1279, 1280, 1440]) {
    for (const path of ["/", "/hi", "/hi/features/gps-attendance-app"]) {
      test(`header fits at ${width} px on ${path}`, async ({ page }) => {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(path);
        const overflow = await page.evaluate(() => {
          const links = document.querySelector(".nav-links")!.getBoundingClientRect();
          const clipped = [...document.querySelectorAll(".nav-links a")].filter((a) => a.getBoundingClientRect().right > links.right + 0.5).length;
          return { page: document.documentElement.scrollWidth - window.innerWidth, clippedLinks: clipped };
        });
        expect(overflow).toEqual({ page: 0, clippedLinks: 0 });
        await expect(page.locator(".lang-menu summary")).toBeVisible();
      });
    }
  }

  test("open menu passes axe at 360 px", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/hi");
    await page.locator(".lang-menu summary").click();
    await expect(page.locator(".lang-menu-panel")).toBeVisible();
    const violations = (await new AxeBuilder({ page }).include(".site-header").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze()).violations;
    expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 2).join(" | ")}`)).toEqual([]);
  });
});

test("the menu opens and its links work without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/features/gps-attendance-app");
  await page.locator(".lang-menu summary").click();
  await page.locator(".lang-menu").getByRole("link", { name: /हिन्दी/ }).click();
  await expect(page).toHaveURL(/\/hi\/features\/gps-attendance-app$/);
  await context.close();
});
