import Link from "next/link";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { ShareLinks } from "@/components/seo/ShareLinks";
import { getGuide, guidePath } from "@/lib/blog";
import { marketingUrl, organizationSchema } from "@/lib/site";
import { getTool, toolPath, toolsHubPath, type Tool } from "@/lib/tools";
import type { ToolSectionLink } from "@/lib/tools/types";
import { AppPromo } from "./AppPromo";
import { ToolsDirectory } from "./ToolsDirectory";
import { ToolWidget } from "./ToolWidget";

export function toolBreadcrumbs(tool: Tool) {
  return [{ label: "Home", href: "/" }, { label: "Free tools", href: toolsHubPath }, { label: tool.name }];
}

/** One @graph per tool page. Every string is also visible on the page. */
function ToolStructuredData({ tool }: { tool: Tool }) {
  const url = `${marketingUrl}${toolPath(tool.slug)}`;
  const graph = [
    organizationSchema,
    { "@type": "WebSite", "@id": `${marketingUrl}/#website`, url: `${marketingUrl}/`, name: "TeamShastra" },
    {
      "@type": "WebApplication",
      "@id": `${url}#app`,
      name: tool.h1,
      description: tool.metaDescription,
      url,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Any (web browser)",
      browserRequirements: "Requires JavaScript",
      inLanguage: "en-IN",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      publisher: { "@id": organizationSchema["@id"] },
      datePublished: tool.datePublished,
      dateModified: tool.dateModified
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: toolBreadcrumbs(tool).map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.label,
        item: crumb.href ? `${marketingUrl}${crumb.href}` : url
      }))
    },
    {
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } }))
    }
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}

function SectionLink({ link }: { link: ToolSectionLink }) {
  const at = link.text.indexOf(link.label);
  return (
    <p>
      {link.text.slice(0, at)}
      <Link href={link.href}>{link.label}</Link>
      {link.text.slice(at + link.label.length)}
    </p>
  );
}

export function ToolPage({ tool }: { tool: Tool }) {
  const guides = tool.relatedGuides.flatMap((slug) => {
    const guide = getGuide(slug);
    return guide ? [guide] : [];
  });
  const related = tool.relatedTools.flatMap((slug) => {
    const other = getTool(slug);
    return other ? [other] : [];
  });

  return (
    <main id="main-content" tabIndex={-1}>
      <ToolStructuredData tool={tool} />
      <section className="page-hero tool-hero">
        <div className="section-inner">
          <SeoBreadcrumbs items={toolBreadcrumbs(tool)} />
          <span className="eyebrow">Free tool · No sign-up</span>
          <h1>{tool.h1}</h1>
          <p className="page-lead">{tool.intro}</p>
        </div>
      </section>

      <section className="section tool-section" aria-label={tool.name}>
        <div className="section-inner">
          <ToolWidget slug={tool.slug} />
        </div>
      </section>

      <section className="section alt">
        <div className="section-inner seo-prose">
          <h2>How to use the {tool.name.toLowerCase()}</h2>
          <ol className="tool-steps">
            {tool.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          {tool.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
              {section.list ? (
                <ul className="compare-list">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.link ? <SectionLink link={section.link} /> : null}
            </div>
          ))}
          {tool.legal ? (
            <p className="compare-disclaimer">
              This tool gives general estimates, not tax or legal advice. Rules and rates change, so check the official source or ask your CA before you rely on a figure.
            </p>
          ) : null}
          <ShareLinks url={`${marketingUrl}${toolPath(tool.slug)}`} title={tool.h1} label="Share this tool" />
        </div>
      </section>

      <AppPromo text={tool.app} feature={tool.feature} />

      <SeoFaq items={tool.faqs} title="Questions people ask" id="faq" intro={`Short answers about the ${tool.name.toLowerCase()}.`} />

      <section className="section alt">
        <div className="section-inner">
          <h2>Try these next</h2>
          <div className="seo-index-grid">
            {related.map((other) => (
              <article className="seo-index-card" key={other.slug}>
                <h3>
                  <Link href={toolPath(other.slug)}>{other.name}</Link>
                </h3>
                <p>{other.card}</p>
              </article>
            ))}
          </div>
          {guides.length ? (
            <>
              <h2 className="tool-subhead">Read the guide</h2>
              <ul className="tool-guide-links">
                {guides.map((guide) => (
                  <li key={guide.slug}>
                    <Link href={guidePath(guide.slug)}>{guide.h1}</Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </div>
      </section>

      <section className="section">
        <div className="section-inner">
          <h2>All free tools</h2>
          <ToolsDirectory exclude={tool.slug} />
          <p className="seo-internal-links">
            <Link href={toolsHubPath}>See all free tools with descriptions</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
