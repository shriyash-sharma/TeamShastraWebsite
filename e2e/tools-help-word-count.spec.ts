import { expect, test } from "@playwright/test";
import { helpArticlesFor, helpPath } from "../lib/help";
import { toolPath, tools } from "../lib/tools";
import { words } from "./seo-text";

// Body copy on every /tools/* and /help/* page, read from the server-rendered <main>. Left out: the tool widget,
// the shared AppPromo box, related-tool cards, the all-tools directory, related help links and the install slot.
// What is left is the page's own guide and FAQ copy.
const MIN_WORDS = 300;

const paths = [...tools.map((tool) => toolPath(tool.slug)), ...helpArticlesFor("en").map((article) => helpPath(article.slug))];

test("every tool and help page has 300+ words of its own copy and a unique title and H1", async ({ page, request }) => {
  test.setTimeout(600_000);
  const problems: string[] = [];
  const rows: string[] = [];
  const titles = new Map<string, string>();
  const h1s = new Map<string, string>();

  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    const html = (await response.text()).replace(/<script[\s\S]*?<\/script>/g, "");
    await page.setContent(html, { waitUntil: "domcontentloaded" });
    const page_ = await page.evaluate(() => {
      const main = document.querySelector("main")!;
      main.querySelectorAll(".tool-section, #app, #app-install-inline-slot, svg, style").forEach((el) => el.remove());
      for (const heading of [...main.querySelectorAll("h2")]) {
        const label = heading.textContent?.trim();
        if (label === "Try these next" || label === "All free tools") heading.closest("section")?.remove();
        if (label === "Related guides") {
          heading.nextElementSibling?.remove();
          heading.remove();
        }
      }
      [...main.querySelectorAll("p")].filter((p) => p.textContent?.startsWith("Last updated")).forEach((p) => p.remove());
      main.querySelectorAll("p, li, h1, h2, h3, summary, div, td, th").forEach((el) => el.append(" "));
      return {
        text: main.textContent ?? "",
        title: document.title,
        h1: document.querySelector("h1")?.textContent?.trim() ?? ""
      };
    });

    const count = words(page_.text).length;
    rows.push(`${path.padEnd(52)} ${String(count).padStart(5)}`);
    if (count < MIN_WORDS) problems.push(`${path}: ${count} words (min ${MIN_WORDS})`);
    for (const [key, seen, label] of [
      [page_.title, titles, "title"],
      [words(page_.h1).join(" "), h1s, "H1"]
    ] as const) {
      if (seen.has(key)) problems.push(`${path}: ${label} also on ${seen.get(key)}`);
      seen.set(key, path);
    }
  }

  console.log(`${"page".padEnd(52)} words\n${rows.join("\n")}`);
  expect(problems, problems.join("\n")).toEqual([]);
});
