import type { FaqItem } from "../seo/types";

export type ToolCategory = "documents" | "hr" | "salary" | "gst" | "money" | "marketing";

export type ToolSection = { heading: string; paragraphs?: string[]; list?: string[] };

export type Tool = {
  slug: string;
  category: ToolCategory;
  /** Short label for link lists ("Salary slip generator"). */
  name: string;
  /** <title>, under 580 px at Arial 20 px including " | TeamShastra". */
  title: string;
  /** 158 characters or less. */
  metaDescription: string;
  h1: string;
  /** One or two sentences under the H1. */
  intro: string;
  /** One line for cards on /tools and the home page. */
  card: string;
  /** How to use the tool, in order. */
  steps: string[];
  sections: ToolSection[];
  faqs: FaqItem[];
  /** What the TeamShastra app does for this job, shown next to the Play Store link. */
  app: string;
  /** Feature page (slug under /features) that the app box links to. */
  feature: string;
  relatedGuides: string[];
  relatedTools: string[];
  /** Tax, labour or legal numbers: shows the "check with your CA" note. */
  legal?: boolean;
  datePublished: string;
  dateModified: string;
};
