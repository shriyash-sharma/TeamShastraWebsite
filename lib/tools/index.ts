import { documentTools } from "./content/documents";
import { hrTools } from "./content/hr";
import { gstTools } from "./content/gst";
import { marketingTools } from "./content/marketing";
import { moneyTools } from "./content/money";
import { salaryTools } from "./content/salary";
import type { Tool, ToolCategory } from "./types";

export type { Tool, ToolCategory } from "./types";

export const tools: Tool[] = [...documentTools, ...salaryTools, ...hrTools, ...gstTools, ...moneyTools, ...marketingTools];

/** Groups on /tools, the home page and every tool page, in display order. */
export const toolCategories: Array<{ id: ToolCategory; heading: string; blurb: string }> = [
  { id: "documents", heading: "Bills, quotations and job papers", blurb: "Fill in a form, see the document, save it as a PDF." },
  { id: "salary", heading: "Salary and payroll calculators", blurb: "Per-day pay, overtime, PF, ESI, gratuity and more." },
  { id: "hr", heading: "Staff letters and sheets", blurb: "Offer, appointment, experience and relieving letters." },
  { id: "gst", heading: "GST and tax tools", blurb: "GST maths, GSTIN checks, due dates and amounts in words." },
  { id: "money", heading: "Pricing and money calculators", blurb: "Price jobs and AMCs, check margins, break-even and EMIs." },
  { id: "marketing", heading: "Get paid and get customers", blurb: "UPI QR, Google review QR, WhatsApp links and reminders." }
];

export const toolsHubPath = "/tools";
/** Bump when tool copy changes; used for the sitemap entry of /tools. */
export const toolsUpdatedAt = "2026-12-22";

const toolMap = new Map(tools.map((tool) => [tool.slug, tool]));

export function getTool(slug: string): Tool | undefined {
  return toolMap.get(slug);
}

export function toolPath(slug: string): string {
  return `/tools/${slug}`;
}

export function toolsIn(category: ToolCategory): Tool[] {
  return tools.filter((tool) => tool.category === category);
}

/** Tools that build on a guide, for the "Free tool" box on /blog pages. */
export function toolsForGuide(guideSlug: string): Tool[] {
  return tools.filter((tool) => tool.relatedGuides.includes(guideSlug));
}
