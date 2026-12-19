import Link from "next/link";
import { toolCategories, toolPath, toolsIn } from "@/lib/tools";

type Props = {
  /** Leave this tool out of the list (on its own page). */
  exclude?: string;
  /** "links" is a compact list for the home page and tool pages; "cards" adds the one-line description. */
  variant?: "links" | "cards";
  headingLevel?: "h2" | "h3";
  /** Off outside /tools, so other pages don't prefetch the tools' JavaScript and CSS. */
  prefetch?: boolean;
};

/** Every free tool, grouped by category. Server-rendered links only, no JavaScript. */
export function ToolsDirectory({ exclude, variant = "links", headingLevel = "h3", prefetch }: Props) {
  const Heading = headingLevel;
  return (
    <div className={`tools-directory tools-directory-${variant}`}>
      {toolCategories.map((category) => {
        const list = toolsIn(category.id).filter((tool) => tool.slug !== exclude);
        if (list.length === 0) return null;
        return (
          <section key={category.id} className="tools-directory-group" aria-label={category.heading}>
            <Heading>{category.heading}</Heading>
            {variant === "cards" ? (
              <div className="seo-index-grid">
                {list.map((tool) => (
                  <article className="seo-index-card" key={tool.slug}>
                    <h3>
                      <Link href={toolPath(tool.slug)} prefetch={prefetch}>
                        {tool.name}
                      </Link>
                    </h3>
                    <p>{tool.card}</p>
                  </article>
                ))}
              </div>
            ) : (
              <ul>
                {list.map((tool) => (
                  <li key={tool.slug}>
                    <Link href={toolPath(tool.slug)} prefetch={prefetch}>
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
