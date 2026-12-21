import Link from "next/link";
import { PageBreadcrumbs } from "@/components/seo/PageBreadcrumbs";
import { getHelpArticle, helpPath, type HelpArticle, type HelpBlock } from "@/lib/help";
import { marketingUrl } from "@/lib/site";

function Block({ block, level }: { block: HelpBlock; level: 2 | 3 }) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <>
      <Heading>{block.heading}</Heading>
      {block.paragraphs?.map((text) => (
        <p key={text}>{text}</p>
      ))}
      {block.list && block.ordered ? (
        <ol>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      ) : block.list ? (
        <ul>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {block.table ? (
        <div className="help-table-wrap">
          <table>
            <caption>{block.table.caption}</caption>
            <thead>
              <tr>
                {block.table.head.map((cell) => (
                  <th key={cell} scope="col">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.table.rows.map((row) => (
                <tr key={row.join("|")}>
                  {row.map((cell) => (
                    <td key={cell}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </>
  );
}

/** Renders one product help article: H1, summary, a section per feature step, and related links. */
export function HelpArticleView({ article }: { article: HelpArticle }) {
  const path = helpPath(article.slug, article.lang);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.h1,
    description: article.metaDescription,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    inLanguage: article.lang,
    mainEntityOfPage: `${marketingUrl}${path}`,
    publisher: { "@type": "Organization", name: "TeamShastra", url: marketingUrl }
  };
  const related = article.relatedArticles
    .map((slug) => getHelpArticle(slug, article.lang))
    .filter((item): item is HelpArticle => Boolean(item));

  return (
    <main id="main-content" tabIndex={-1}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <section className="page-hero">
        <div className="section-inner">
          <PageBreadcrumbs label={article.h1} path={path} />
          <span className="eyebrow">Help</span>
          <h1>{article.h1}</h1>
          <p className="page-lead">{article.summary}</p>
          {article.whoCanUse ? (
            <p>
              <strong>Who can use this:</strong> {article.whoCanUse}
            </p>
          ) : null}
        </div>
      </section>
      <section className="section">
        <div className="section-inner help-article">
          {article.sections.map((section) => (
            <section key={section.id} id={section.id}>
              <Block block={section} level={2} />
              {section.subsections?.map((sub) => (
                <Block key={sub.heading} block={sub} level={3} />
              ))}
            </section>
          ))}
          {related.length > 0 ? (
            <>
              <h2>Related guides</h2>
              <ul>
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link href={helpPath(item.slug, item.lang)}>{item.h1}</Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <div id="app-install-inline-slot" />
          <p>
            Last updated {article.dateModified}. Found something that doesn&apos;t match the app?{" "}
            <Link href="/contact">Tell us</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
