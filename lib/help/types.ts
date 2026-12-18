/** Product help: how to use TeamShastra. Separate from the blog's tax guides. */

export type HelpLang = "en" | "hi";

export type HelpTable = {
  caption: string;
  head: string[];
  rows: string[][];
};

export type HelpBlock = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  ordered?: boolean;
  table?: HelpTable;
};

/** An H2 section. `id` is the anchor used by the table of contents. */
export type HelpSection = HelpBlock & {
  id: string;
  subsections?: HelpBlock[];
};

export type HelpArticle = {
  slug: string;
  lang: HelpLang;
  /** Browser title and search result title. */
  title: string;
  metaDescription: string;
  /** Visible H1. */
  h1: string;
  /** Short intro under the H1. */
  summary: string;
  sections: HelpSection[];
  /** Who can use this feature, shown near the top. */
  whoCanUse?: string;
  datePublished: string;
  dateModified: string;
  /** Slugs of other help articles in the same language. */
  relatedArticles: string[];
};
