import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// public/llms.txt is written by hand. Every page in the sitemap must be listed there (and nothing
// that isn't a live page), so AI crawlers see the same site Google does. Add new pages to both.

const origin = "https://teamshastra.com";

test("llms.txt lists every sitemap URL, and only sitemap URLs", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const sitemap = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
  const llms = new Set(
    [...readFileSync("public/llms.txt", "utf8").matchAll(/https:\/\/teamshastra\.com[^\s)>]*/g)].map((m) => m[0].replace(/[.,]$/, ""))
  );
  const missing = [...sitemap].filter((url) => !llms.has(url)).map((url) => url.slice(origin.length) || "/");
  const extra = [...llms].filter((url) => !sitemap.has(url)).map((url) => url.slice(origin.length) || "/");
  expect({ missing, extra }).toEqual({ missing: [], extra: [] });
});
