import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { comparePages } from "../lib/seo/compare";
import { dismissCookies } from "./helpers";
import { keyPages } from "./key-pages";

test.beforeEach(async ({ page }) => {
  await dismissCookies(page);
});

async function axeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
    .analyze();
  return results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
}

for (const path of keyPages) {
  test(`no axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const violations = await axeViolations(page);
    expect(violations, violations.join("\n")).toEqual([]);
  });
}

// Prompt 16: phone width too, where wide tables scroll sideways (scrollable-region-focusable).
const comparisonPaths = ["/compare", ...comparePages.filter((page) => page.path.startsWith("/compare/")).map((page) => page.path)];

for (const path of [...keyPages, ...comparisonPaths]) {
  test(`no axe violations on ${path} at 360px`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(path);
    await page.waitForLoadState("networkidle");
    const violations = await axeViolations(page);
    expect(violations, violations.join("\n")).toEqual([]);
  });
}

for (const width of [320, 412, 1366]) {
  test(`no axe violations on /vyapar-alternative at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/vyapar-alternative");
    await page.waitForLoadState("networkidle");
    const violations = await axeViolations(page);
    expect(violations, violations.join("\n")).toEqual([]);
  });
}

test("comparison table on /vyapar-alternative scrolls with the keyboard at 360px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/vyapar-alternative");
  const heading = page.locator("#comparison-heading");
  const region = page.getByRole("region", { name: await heading.innerText() });
  await expect(region).toHaveCount(1);
  // Tab from the heading area: the table region is the next stop.
  await heading.click();
  await page.keyboard.press("Tab");
  await expect(region).toBeFocused();
  const outline = await region.evaluate((el) => getComputedStyle(el).outlineStyle);
  expect(outline).toBe("solid");
  expect(await region.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => region.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});

test("footer YouTube link is named by its visible text", async ({ page }) => {
  await page.goto("/");
  const link = page.locator("footer a.support-channel[href*='youtube']");
  await expect(link).not.toHaveAttribute("aria-label", /.*/);
  await expect(link).toHaveAccessibleName(/YouTube/);
});

for (const path of ["/features", "/pricing"]) {
  test(`headings never skip a level on ${path}`, async ({ page }) => {
    await page.goto(path);
    const levels = await page.locator("main h1, main h2, main h3, main h4, main h5, main h6").evaluateAll((nodes) =>
      nodes.map((node) => Number(node.tagName.slice(1)))
    );
    expect(levels[0]).toBe(1);
    for (let i = 1; i < levels.length; i += 1) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  });
}

test("WhatsApp button on contact has at least 4.5:1 contrast", async ({ page }) => {
  await page.goto("/contact");
  const ratio = await page.locator("a.operator-phone-action.is-whatsapp").evaluate((el) => {
    const parse = (value: string) => (value.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
    const luminance = ([r, g, b]: number[]) => {
      const channel = (c: number) => {
        const s = c / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    };
    const style = getComputedStyle(el);
    const fg = luminance(parse(style.color));
    const bg = luminance(parse(style.backgroundColor));
    return (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
  });
  expect(ratio).toBeGreaterThanOrEqual(4.5);
});

// Keyboard users can jump past the header straight to the page content.
test("skip link is the first tab stop and moves focus to main content", async ({ page }) => {
  await page.goto("/pricing");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main-content")).toBeFocused();
  await expect(page.locator("main#main-content")).toHaveCount(1);
});
