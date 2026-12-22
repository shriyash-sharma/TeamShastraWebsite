import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { getGuide } from "../lib/blog";
import { getFeatureLanding } from "../lib/seo/landing/features";
import { EMOJI_PATTERN, emDashCount, styleHits } from "../lib/seo/style-rules";
import { getTool, toolPath, tools } from "../lib/tools";
import { checkGstin } from "../lib/tools/gst";
import { rupeesInWords } from "../lib/tools/format";
import { esiContribution, gratuity, newRegimeTax, pfContribution } from "../lib/tools/payroll";
import { isToolLeadSlug, normalizeIndianPhone, TOOL_LEAD_SLUGS } from "../lib/tool-lead";
import { captureToolLeads, dismissCookies, printCount, stubPrint, toolHydrated, type CapturedLead } from "./helpers";

const LEAD_KEYS = new Set([
  "tool_slug",
  "client_session_id",
  "business_name",
  "phone",
  "email",
  "gstin",
  "address",
  "state",
  "completed",
  "completed_action",
  "path",
  "locale"
]);
const leadName = (page: import("@playwright/test").Page) => page.locator('input[name="lead-business-name"]');
const leadPhone = (page: import("@playwright/test").Page) => page.locator('input[name="lead-phone"]');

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
    // In-scope tools ask for business name + phone first; the GSTIN checker and name ideas do not.
    if (isToolLeadSlug(tool.slug)) {
      await expect(leadName(page)).toBeVisible();
      await expect(leadPhone(page)).toBeVisible();
      await expect(leadName(page)).toHaveAttribute("required", "");
      await expect(leadPhone(page)).toHaveAttribute("required", "");
      const firstField = await page.locator(".tool-form").locator("input, select, textarea").first().getAttribute("name");
      expect(firstField).toBe("lead-business-name");
    } else {
      await expect(leadName(page)).toHaveCount(0);
      await expect(leadPhone(page)).toHaveCount(0);
    }
    const ld = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ld).toContain('"WebApplication"');
    expect(errors).toEqual([]);
  });
}

test("salary slip: four boxes make a slip, print shows only the document", async ({ page }) => {
  await dismissCookies(page);
  await captureToolLeads(page);
  await stubPrint(page);
  await page.goto("/tools/salary-slip-generator");
  await toolHydrated(page);
  // Extras start folded so a first-time visitor sees only the boxes that matter.
  await expect(page.getByLabel("UAN (PF)")).toBeHidden();
  await page.getByLabel("Business name").fill("Sharma AC Service");
  await leadPhone(page).fill("98765 43210");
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
  await toolHydrated(page);
  const fab = page.locator(".tool-fab");
  await expect(fab).toBeVisible();
  await page.locator(".tool-print-area").scrollIntoViewIfNeeded();
  await expect(fab).toBeHidden();
});

test("GST invoice: same state splits CGST and SGST, other state is IGST", async ({ page }) => {
  await dismissCookies(page);
  await page.goto("/tools/gst-invoice-generator");
  await toolHydrated(page);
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
  await toolHydrated(page);
  await expect(page.locator("svg.tool-qr")).toHaveCount(0);
  await page.getByLabel("Your UPI ID").fill("sharmaac@okaxis");
  await expect(page.locator("svg.tool-qr path")).toHaveCount(1);
});

test("due date calendar offers an .ics download", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await page.goto("/tools/gst-due-date-calendar");
  await toolHydrated(page);
  await expect(page.locator(".tool-calendar li").first()).toBeVisible();
  await expect(page.getByRole("button", { name: /Add all to my calendar/ })).toBeDisabled();
  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("9876543210");
  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: /Add all to my calendar/ }).click();
  expect((await download).suggestedFilename()).toBe("teamshastra-due-dates.ics");
  await expect.poll(() => leads.some((l) => l.completed === true && l.completed_action === "download")).toBe(true);
});

test("a guide links to its free tool", async ({ page }) => {
  await page.goto("/blog/salary-slip-format");
  await expect(page.locator('.guide-tools a[href="/tools/salary-slip-generator"]')).toBeVisible();
});

/* ------------------------------------------------------------------------------------------
 * Free-tool lead capture: business name + phone are required, saved as soon as both are valid
 * (no download needed), updated on edits, marked completed on download. Never document data.
 * ---------------------------------------------------------------------------------------- */

function expectOnlyLeadKeys(lead: CapturedLead) {
  expect(Object.keys(lead).filter((key) => !LEAD_KEYS.has(key))).toEqual([]);
}

test("phone rule: 10-digit Indian numbers with optional +91, 91 or 0", () => {
  for (const ok of ["9876543210", "+91 98765 43210", "91-9876543210", "09876543210", "(022) 2345 6789"]) {
    expect(normalizeIndianPhone(ok), ok).toMatch(/^\+91\d{10}$/);
  }
  for (const bad of ["12345", "0123456789", "+1 415 555 0101", "98765abc10", "987654321012", ""]) {
    expect(normalizeIndianPhone(bad), bad).toBeNull();
  }
  expect(TOOL_LEAD_SLUGS).not.toContain("gstin-validator");
  expect(TOOL_LEAD_SLUGS).not.toContain("business-name-generator");
  expect(TOOL_LEAD_SLUGS.length).toBe(tools.length - 2);
});

test("salary slip: download is locked until name and phone, the lead is saved without a download", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await stubPrint(page);
  await page.goto("/tools/salary-slip-generator");
  await toolHydrated(page);
  const download = page.locator(".tool-actions").getByRole("button", { name: "Download PDF" });

  // Live preview works before the required boxes are filled.
  await page.getByLabel("Employee name").fill("Ravi Kumar");
  await page.getByLabel("Monthly salary (₹)").fill("18000");
  await expect(page.locator(".tool-print-area")).toContainText("Ravi Kumar");

  await expect(download).toBeDisabled();
  await download.click({ force: true });
  await expect(page.locator(".tool-gate-error")).toContainText("business name and a 10-digit phone number");
  await expect(leadName(page)).toBeFocused();
  expect(await printCount(page)).toBe(0);

  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("12345");
  await expect(download).toBeDisabled();
  await leadPhone(page).fill("1234567890");
  await expect(page.getByText("Enter a 10-digit phone number")).toBeVisible();
  await expect(download).toBeDisabled();

  await leadPhone(page).fill("+91 98765 43210");
  await expect(download).toBeEnabled();
  // Saved without pressing Download.
  await expect.poll(() => leads.length).toBeGreaterThan(0);
  const first = leads[leads.length - 1];
  expect(first).toMatchObject({
    tool_slug: "salary-slip-generator",
    business_name: "Sharma AC Service",
    phone: "+919876543210",
    completed: false,
    path: "/tools/salary-slip-generator"
  });
  expect(String(first.client_session_id)).not.toBe("");
  expectOnlyLeadKeys(first);

  // Sensitive fields never leave the browser.
  await page.getByText("Employee ID, UAN, PAN, bank, payment").click();
  await page.getByLabel("UAN (PF)").fill("100200300400");
  await page.getByLabel("PAN", { exact: true }).fill("ABCDE1234F");
  await page.getByLabel("Bank account (last 4 digits)").fill("7788");

  await download.click();
  expect(await printCount(page)).toBe(1);
  await expect.poll(() => leads.some((l) => l.completed === true && l.completed_action === "download")).toBe(true);
  const sessions = new Set(leads.map((l) => l.client_session_id));
  expect(sessions.size).toBe(1);
  const everything = JSON.stringify(leads);
  for (const secret of ["Ravi", "18000", "100200300400", "ABCDE1234F", "7788"]) expect(everything).not.toContain(secret);
  for (const lead of leads) expectOnlyLeadKeys(lead);
});

test("edits update the same lead; a later edit keeps it completed", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await stubPrint(page);
  await page.goto("/tools/gst-invoice-generator");
  await toolHydrated(page);
  await leadName(page).fill("Mehta Electricals");
  await leadPhone(page).fill("9811122233");
  await expect.poll(() => leads.length).toBe(1);
  await page.getByText("Address, GSTIN, email, logo").click();
  await page.getByLabel("Email").first().fill("owner@mehta.in");
  await expect.poll(() => leads.some((l) => l.email === "owner@mehta.in")).toBe(true);
  await page.locator(".tool-actions").getByRole("button", { name: "Download PDF" }).click();
  await expect.poll(() => leads.some((l) => l.completed === true)).toBe(true);
  await leadName(page).fill("Mehta Electricals Pvt");
  await expect.poll(() => leads[leads.length - 1].business_name).toBe("Mehta Electricals Pvt");
  expect(leads[leads.length - 1]).toMatchObject({ completed: true, completed_action: "download" });
  expect(new Set(leads.map((l) => l.client_session_id)).size).toBe(1);
  expect(leads.every((l) => l.tool_slug === "gst-invoice-generator")).toBe(true);
});

test("a returning visitor's saved business details make a lead with no typing", async ({ page }) => {
  await dismissCookies(page);
  await page.addInitScript(() => {
    localStorage.setItem(
      "ts_tools_business_v1",
      JSON.stringify({ name: "Sharma AC Service", phone: "09876543210", email: "", address: "", gstin: "", state: "", logo: "" })
    );
  });
  const leads = await captureToolLeads(page);
  await page.goto("/tools/gst-calculator");
  await toolHydrated(page);
  await expect(leadName(page)).toHaveValue("Sharma AC Service");
  await expect.poll(() => leads.length).toBe(1);
  expect(leads[0]).toMatchObject({ tool_slug: "gst-calculator", business_name: "Sharma AC Service", phone: "+919876543210", completed: false });
  // Calculator numbers are not sent.
  await page.getByLabel(/Amount/).first().fill("123456");
  await page.waitForTimeout(1_200);
  expect(JSON.stringify(leads)).not.toContain("123456");
});

test("tools keep working when the lead API is down", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page, 500);
  await stubPrint(page);
  await page.goto("/tools/quotation-generator");
  await toolHydrated(page);
  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("9876543210");
  await expect.poll(() => leads.length).toBeGreaterThan(0);
  await page.locator(".tool-actions").getByRole("button", { name: "Download PDF" }).click();
  expect(await printCount(page)).toBe(1);
});

test("calculators show results before the lead, but copy waits for name and phone", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await page.goto("/tools/amount-in-words-converter");
  await toolHydrated(page);
  await expect(page.locator(".tool-result")).toContainText("Rupees");
  const copy = page.locator(".tool-result").getByRole("button", { name: "Copy" }).first();
  await expect(copy).toBeDisabled();
  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("9876543210");
  await expect(copy).toBeEnabled();
  await copy.click();
  await expect.poll(() => leads.some((l) => l.completed === true && l.completed_action === "copy")).toBe(true);
});

test("WhatsApp link: your number is the lead phone, opening waits for the business name", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await page.goto("/tools/whatsapp-link-generator");
  await toolHydrated(page);
  await leadPhone(page).fill("98765 43210");
  const open = page.getByRole("link", { name: "Test the link" });
  await expect(open).toHaveAttribute("aria-disabled", "true");
  expect(leads).toEqual([]);
  await leadName(page).fill("Sharma AC Service");
  await expect(open).not.toHaveAttribute("aria-disabled", "true");
  await expect.poll(() => leads.length).toBeGreaterThan(0);
  expect(leads[leads.length - 1]).toMatchObject({ tool_slug: "whatsapp-link-generator", phone: "+919876543210" });
});

test("payment reminders: the customer's number and name are not sent", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await page.goto("/tools/payment-reminder-message-templates");
  await toolHydrated(page);
  await page.getByLabel("Customer name").fill("Gupta Traders");
  await page.getByLabel("Customer WhatsApp").fill("9000000001");
  await page.getByLabel("UPI ID (optional)").fill("shop@okaxis");
  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("9876543210");
  await expect.poll(() => leads.length).toBeGreaterThan(0);
  const everything = JSON.stringify(leads);
  for (const secret of ["Gupta", "9000000001", "okaxis", "INV-104", "4500"]) expect(everything).not.toContain(secret);
});

test("UPI QR: PNG and print wait for name and phone; the UPI ID is not sent", async ({ page }) => {
  await dismissCookies(page);
  const leads = await captureToolLeads(page);
  await page.goto("/tools/upi-qr-code-generator");
  await toolHydrated(page);
  await page.getByLabel("Your UPI ID").fill("sharmaac@okaxis");
  await expect(page.locator("svg.tool-qr path")).toHaveCount(1);
  await expect(page.getByRole("button", { name: "Download PNG" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Print or save as PDF" })).toBeDisabled();
  await leadName(page).fill("Sharma AC Service");
  await leadPhone(page).fill("9876543210");
  await expect(page.getByRole("button", { name: "Download PNG" })).toBeEnabled();
  await expect(page.locator(".tool-qr-title")).toHaveText("Sharma AC Service");
  await expect.poll(() => leads.length).toBeGreaterThan(0);
  expect(JSON.stringify(leads)).not.toContain("okaxis");
});

test("out-of-scope tools never send a lead", async ({ page }) => {
  await dismissCookies(page);
  await page.addInitScript(() => {
    localStorage.setItem("ts_tools_business_v1", JSON.stringify({ name: "Sharma AC Service", phone: "9876543210" }));
  });
  const leads = await captureToolLeads(page);
  await page.goto("/tools/gstin-validator");
  await page.goto("/tools/business-name-generator");
  await page.waitForTimeout(1_500);
  expect(leads).toEqual([]);
});
