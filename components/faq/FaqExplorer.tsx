"use client";

import { useEffect, useMemo, useState } from "react";
import type { FaqCategoryId, FaqEntry } from "@/lib/faq/entries";

type Props = {
  entries: FaqEntry[];
  categories: Array<{ id: FaqCategoryId; label: string }>;
};

/**
 * Searchable FAQ. Every answer is rendered into the page (so search engines and
 * no-JavaScript visitors see all of it); the search and category filter only
 * hide rows. Each question is a native <details>, so it works without JS too.
 */
export function FaqExplorer({ entries, categories }: Props) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<"all" | FaqCategoryId>("all");

  const labelFor = useMemo(() => new Map(categories.map((c) => [c.id, c.label])), [categories]);

  const haystacks = useMemo(
    () =>
      new Map(
        entries.map((entry) => [
          entry.id,
          [entry.question, entry.answer, (entry.keywords ?? []).join(" "), labelFor.get(entry.category) ?? ""]
            .join(" ")
            .toLowerCase()
        ])
      ),
    [entries, labelFor]
  );

  const tokens = useMemo(() => query.toLowerCase().trim().split(/\s+/).filter(Boolean), [query]);

  const visible = (entry: FaqEntry) => {
    if (active !== "all" && entry.category !== active) return false;
    if (tokens.length === 0) return true;
    const text = haystacks.get(entry.id) ?? "";
    return tokens.every((token) => text.includes(token));
  };

  const matches = entries.filter(visible);

  // Open a question when the page is loaded with its anchor, e.g. /faq#gps-tracking.
  useEffect(() => {
    const openFromHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const node = document.getElementById(id);
      if (node instanceof HTMLDetailsElement) {
        node.open = true;
        node.scrollIntoView({ block: "start" });
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  return (
    <section className="section faq-explorer" aria-label="Search frequently asked questions">
      <div className="section-inner">
        <div className="faq-search">
          <label htmlFor="faq-search-input">Search questions</label>
          <input
            id="faq-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try: invoice, GST, attendance, price, Vyapar"
            autoComplete="off"
          />
        </div>

        <div className="faq-chips" role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={active === "all"} onClick={() => setActive("all")}>
            All topics
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={active === category.id}
              onClick={() => setActive(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <p className="faq-count" aria-live="polite">
          {matches.length === entries.length
            ? `Showing all ${entries.length} questions`
            : matches.length === 0
              ? "No questions match. Try fewer or different words, or contact support below."
              : `${matches.length} of ${entries.length} questions match`}
        </p>

        {categories.map((category) => {
          const group = entries.filter((entry) => entry.category === category.id);
          const shown = group.filter(visible);
          return (
            <div key={category.id} className="faq-group" hidden={shown.length === 0}>
              <h2 id={`faq-${category.id}`}>{category.label}</h2>
              {group.map((entry) => (
                <details key={entry.id} id={entry.id} className="faq-item" hidden={!visible(entry)}>
                  <summary>
                    <h3>{entry.question}</h3>
                  </summary>
                  <p>{entry.answer}</p>
                </details>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
