import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { getGuide } from "../lib/blog";
import { getFeatureLanding } from "../lib/seo/landing/features";
import { EMOJI_PATTERN, emDashCount, styleHits } from "../lib/seo/style-rules";
import { getTool, toolPath, tools } from "../lib/tools";
import { checkGstin } from "../lib/tools/gst";
import { rupeesInWords } from "../lib/tools/format";
import { esiContribution, gratuity, newRegimeTax, pfContribution } from "../lib/tools/payroll";
import { dismissCookies } from "./helpers";

// Free tools under /tools: data rules (no browser), then every page renders with its widget,
// links to every other tool and the Play Store, and the document tools print only the document.

function toolText(slug: string): string {
  const tool = getTool(slug)!;
  return [
    tool.h1,
    tool.intro,
    tool.card,
    tool.app,
    ...tool.steps,
    ...tool.sections.flatMap((s) => [s.heading, ...(s.paragraphs ?? []), ...(s.list ?? []), s.link?.text ?? ""]),
    ...tool.faqs.flatMap((f) => [f.question, f.answer])
  ].join("\n");
}

test("llms.txt lists the tools hub and every tool", () => {
  const llms = readFileSync("public/llms.txt", "utf8");
  const missing = ["/tools", ...tools.map((tool) => toolPath(tool.slug))].filter((path) => !llms.includes(`https://teamshastra.com${path}\n`));
  expect(missing).toEqual([]);
});

test("tool data: unique, linked and within the SEO limits", () => {
  expect(tools.length).toBe(40);
  const seen = { slug: new Set<string>(), title: new Set<string>(), h1: new Set<string>(), description: new Set<string>() };
  const problems: string[] = [];
  for (const tool of tools) {
    for (const key of ["slug", "title", "h1"] as const) {
      if (seen[key].has(tool[key])) problems.push(`${tool.slug}: duplicate ${key}`);
      seen[key].add(tool[key]);
    }
    if (seen.description.has(tool.metaDescription)) problems.push(`${tool.slug}: duplicate description`);
    seen.description.add(tool.metaDescription);
    if ([...tool.metaDescription].length > 158) problems.push(`${tool.slug}: description ${[...tool.metaDescription].length} chars`);
    if (!tool.title.endsWith("| TeamShastra")) problems.push(`${tool.slug}: title suffix`);
    if (!getFeatureLanding(tool.feature)) problems.push(`${tool.slug}: unknown feature ${tool.feature}`);
    for (const guide of tool.relatedGuides) if (!getGuide(guide)) problems.push(`${tool.slug}: unknown guide ${guide}`);
    for (const other of tool.relatedTools) if (!getTool(other) || other === tool.slug) problems.push(`${tool.slug}: bad related tool ${other}`);
    for (const { link } of tool.sections) {
      if (!link) continue;
      if (!link.text.includes(link.label)) problems.push(`${tool.slug}: link label "${link.label}" not in its text`);
      const target = link.href.match(/^\/(tools|features)\/([a-z0-9-]+)$/);
      const known = target && (target[1] === "tools" ? getTool(target[2]) && target[2] !== tool.slug : getFeatureLanding(target[2]));
      if (!known) problems.push(`${tool.slug}: bad section link ${link.href}`);
    }
    const text = toolText(tool.slug);
    const hits = styleHits(`${text}\n${tool.title}\n${tool.metaDescription}`);
    if (hits.length) problems.push(`${tool.slug}: banned ${hits.join(", ")}`);
    if (EMOJI_PATTERN.test(text)) problems.push(`${tool.slug}: emoji`);
    if (emDashCount(text) > 0) problems.push(`${tool.slug}: em dash`);
  }
  expect(problems, problems.join("\n")).toEqual([]);
});

test("tool maths matches the guides", () => {
  // /blog/pf-esi-rules-for-small-business worked example on ₹20,000.
  const pf = pfContribution(20000);
  expect([pf.employee, pf.employerEps, pf.edli, pf.admin]).toEqual([2400, 1666, 100, 100]);
  expect(pfContribution(40000).pfWages).toBe(25000);
  expect(esiContribution(20000)).toMatchObject({ covered: true, employee: 150, employer: 650 });
  expect(esiContribution(22000).covered).toBe(false);
  expect(gratuity(25000, 7, 8)).toEqual({ serviceYears: 8, amount: 115385 });
  expect(newRegimeTax(1275000).tax).toBe(0);
  expect(newRegimeTax(1500000).tax).toBeGreaterThan(0);
  expect(rupeesInWords(125450.5)).toBe("Rupees One Lakh Twenty Five Thousand Four Hundred Fifty and Fifty Paise Only");
  expect(rupeesInWords(10000000)).toBe("Rupees One Crore Only");
  expect(checkGstin("27AAPFU0939F1ZV").valid).toBe(true);
  expect(checkGstin("27AAPFU0939F1ZX").valid).toBe(false);
});

test("/tools lists every tool and links to the Play Store", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools");
  await expect(page.locator("h1")).toHaveCount(1);
  for (const tool of tools) await expect(page.locator(`main a[href="${toolPath(tool.slug)}"]`).first()).toBeVisible();
  await expect(page.locator('main a[href*="play.google.com/store/apps/details?id=com.teamshastra.mobile"]').first()).toBeVisible();
});

test("the home page lists every tool", async ({ page }) => {
  await page.goto("/");
  for (const tool of tools) await expect(page.locator(`#free-tools a[href="${toolPath(tool.slug)}"]`)).toHaveCount(1);
});

for (const tool of tools) {
  test(`${toolPath(tool.slug)} renders, links every other tool and the app`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await dismissCookies(page);
    const response = await page.goto(toolPath(tool.slug));
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveText(tool.h1);
    await expect(page.locator(".tool-section .tool-layout")).toBeVisible();
    const hrefs = await page.locator("main a[href^='/tools/']").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
    for (const other of tools) if (other.slug !== tool.slug) expect(hrefs, other.slug).toContain(toolPath(other.slug));
    await expect(page.locator('#app a[href*="play.google.com"]')).toBeVisible();
    await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
    await expect(page.getByTestId("app-install-modal")).toHaveCount(0);
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain('"WebApplication"');
    expect(errors).toEqual([]);
  });
}

test("salary slip: four boxes make a slip, print shows only the document", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/salary-slip-generator");
  // Extras start folded so a first-time visitor sees only the boxes that matter.
  await expect(page.getByLabel("UAN (PF)")).toBeHidden();
  await page.getByLabel("Business name").fill("Sharma AC Service");
  await page.getByLabel("Employee name").fill("Ravi Kumar");
  await page.getByLabel("Monthly salary (₹)").fill("18000");
  await page.getByLabel(/^Days paid/).fill("24");
  const paper = page.locator(".tool-print-area");
  await expect(paper).toContainText("Sharma AC Service");
  await expect(paper).toContainText("Ravi Kumar");
  await expect(paper).toContainText("24 of 26");
  // 18,000 ÷ 26 × 24 = 16,615.38; no deductions unless the visitor adds them.
  await expect(paper).toContainText("₹16,615.38");
  await expect(paper.locator(".doc-net")).toContainText("₹16,615.38");
  await expect(paper).toContainText("Generated via TeamShastra — Field Operations & Billing App for Contractors");
  await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
  await page.getByRole("button", { name: "Download PDF" }).first().click();
  await expect(page.getByTestId("tool-install-prompt")).toContainText("Save this employee & auto-generate monthly payslips in the app.");
  await expect(page.getByTestId("tool-install-prompt").getByRole("link", { name: "Install App" })).toHaveAttribute(
    "href",
    "https://play.google.com/store/apps/details?id=com.teamshastra.mobile"
  );
  await page.getByRole("button", { name: "Dismiss install prompt" }).click();
  await expect(page.getByTestId("tool-install-prompt")).toHaveCount(0);
  // Opening "More options" reveals the extras, and PF/ESI still work.
  await page.getByText("Overtime, bonus, PF, ESI, deductions").click();
  await page.getByLabel("Work out ESI at 0.75% if gross is ₹21,000 or less").check();
  await expect(paper).toContainText("ESI (0.75%)");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".tool-form")).toBeHidden();
  await expect(page.locator(".tool-fab")).toBeHidden();
  await expect(paper).toBeVisible();
  // Saved for next time.
  await page.emulateMedia({ media: "screen" });
  await page.reload();
  await expect(page.getByLabel("Business name")).toHaveValue("Sharma AC Service");
});

test("on a phone, a Download PDF button stays in reach while filling the form", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await dismissCookies(page);
  await page.goto("/tools/gst-invoice-generator");
  const fab = page.locator(".tool-fab");
  await expect(fab).toBeVisible();
  await page.locator(".tool-print-area").scrollIntoViewIfNeeded();
  await expect(fab).toBeHidden();
});

test("GST invoice: same state splits CGST and SGST, other state is IGST", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/gst-invoice-generator");
  const paper = page.locator(".tool-print-area");
  await expect(paper).toContainText("CGST 9%");
  await expect(paper).toContainText("₹1,770.00");
  await page.getByText("Address, phone, GSTIN, state").click();
  await page.getByLabel("Place of supply (state)").selectOption("29");
  await expect(paper).toContainText("IGST 18%");
  await expect(paper).not.toContainText("CGST");
});

test("UPI QR: a valid UPI ID draws a QR code", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/upi-qr-code-generator");
  await expect(page.locator("svg.tool-qr")).toHaveCount(0);
  await page.getByLabel("Your UPI ID").fill("sharmaac@okaxis");
  await expect(page.locator("svg.tool-qr path")).toHaveCount(1);
});

test("due date calendar offers an .ics download", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/gst-due-date-calendar");
  await expect(page.locator(".tool-calendar li").first()).toBeVisible();
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /Add all to my calendar/ }).click();
  expect((await download).suggestedFilename()).toBe("teamshastra-due-dates.ics");
});

test("a guide links to its free tool", async ({ page }) => {
  await page.goto("/blog/salary-slip-format");
  await expect(page.locator('.guide-tools a[href="/tools/salary-slip-generator"]')).toBeVisible();
});
