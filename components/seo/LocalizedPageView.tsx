import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { SeoFaq } from "@/components/seo/SeoFaq";
import { locales, localeOfPath, type TranslatedLocale } from "@/lib/i18n/locales";
import { localizedPageStrings } from "@/lib/i18n/ui";
import type { HindiSection } from "@/lib/seo/landing/hi/types";
import { getLocalizedPageBySlug, type LocalizedPage } from "@/lib/seo/landing/localized";
import { loginUrl, marketingUrl, organizationSchema, playStoreUrl, signupUrl, supportWhatsAppDemoUrl } from "@/lib/site";
import { AppProofSection } from "@/components/AppScreenshots";

type Props = {
  page: LocalizedPage;
};

/** The language of a translated page, from its path prefix. */
function localeOf(page: LocalizedPage): TranslatedLocale {
  return localeOfPath(page.path) as TranslatedLocale;
}

type Crumb = { label: string; href?: string };

export function localizedBreadcrumbs(page: LocalizedPage): Crumb[] {
  const locale = localeOf(page);
  const text = localizedPageStrings[locale];
  if (page.kind === "home") return [{ label: text.home }];
  const hub = page.kind === "feature" ? { label: text.features, href: "/features" } : { label: text.industries, href: "/industries" };
  return [{ label: text.home, href: locales[locale].homePath }, hub, { label: page.name }];
}

/** One @graph per translated page. Every string here is also visible on the page. */
function LocalizedStructuredData({ page }: Props) {
  const pageUrl = `${marketingUrl}${page.path}`;
  const websiteId = `${marketingUrl}/#website`;
  const graph = [
    organizationSchema,
    { "@type": "WebSite", "@id": websiteId, url: `${marketingUrl}/`, name: "TeamShastra" },
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: page.title,
      description: page.metaDescription,
      inLanguage: locales[localeOf(page)].tag,
      dateModified: page.lastUpdated,
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationSchema["@id"] }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: localizedBreadcrumbs(page).map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.label,
        item: crumb.href ? `${marketingUrl}${crumb.href}` : pageUrl
      }))
    },
    {
      "@type": "SoftwareApplication",
      name: "TeamShastra",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Android, Web",
      featureList: page.featureList,
      downloadUrl: playStoreUrl,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }
    },
    {
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer }
      }))
    }
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}

function SectionBody({ section }: { section: HindiSection }) {
  const ListTag = section.ordered ? "ol" : "ul";
  return (
    <>
      {section.paragraphs?.map((paragraph) => <p key={paragraph.slice(0, 48)}>{paragraph}</p>)}
      {section.list ? (
        <ListTag className="list">
          {section.list.map((item) => <li key={item}>{item}</li>)}
        </ListTag>
      ) : null}
      {section.links ? (
        <div className="seo-index-grid">
          {section.links.map((link) => (
            <article className="seo-index-card" key={link.href}>
              <h3><Link href={link.href}>{link.label}</Link></h3>
              <p>{link.text}</p>
            </article>
          ))}
        </div>
      ) : null}
    </>
  );
}

export function LocalizedPageView({ page }: Props) {
  const locale = localeOf(page);
  const text = localizedPageStrings[locale];
  const related = page.related.flatMap((slug) => {
    const target = getLocalizedPageBySlug(locale, slug);
    return target ? [target] : [];
  });

  return (
    <main id="main-content" tabIndex={-1}>
      <LocalizedStructuredData page={page} />
      <section className="page-hero">
        <div className="section-inner">
          {page.kind === "home" ? null : <SeoBreadcrumbs items={localizedBreadcrumbs(page)} />}
          <LanguageSwitch translatedPath={page.path} englishPath={page.enPath} />
          <span className="eyebrow">{page.eyebrow}</span>
          <h1>{page.h1}</h1>
          <p className="page-lead">{page.intro}</p>
          <div className="hero-actions">
            {page.kind === "home" ? (
              <a className="button primary" href={playStoreUrl}>{text.installApp}</a>
            ) : (
              <>
                <a className="button primary" href={playStoreUrl}>{text.getApp}</a>
                <a className="button secondary" href={signupUrl}>{text.startTrial}</a>
              </>
            )}
          </div>
          {page.kind === "home" ? (
            <p className="hero-web-links">
              {text.useWeb}: <a href={loginUrl}>{text.login}</a>
              {" · "}
              <a href={signupUrl}>{text.createCompany}</a>
            </p>
          ) : null}
        </div>
      </section>

      {page.kind === "home" ? <AppProofSection locale={locale === "hi" ? "hi" : "en"} /> : null}

      {page.sections.map((section, index) => (
        <section className={index % 2 === 0 ? "section" : "section alt"} key={section.heading}>
          <div className="section-inner seo-prose">
            <h2>{section.heading}</h2>
            <SectionBody section={section} />
          </div>
        </section>
      ))}

      <SeoFaq
        items={page.faqs}
        title={text.faqTitle}
        id="faq"
        intro={text.faqIntro}
        questionHeadings
      />

      {related.length ? (
        <section className="section alt">
          <div className="section-inner seo-prose">
            <h2>{text.moreInLanguage}</h2>
            <p className="seo-internal-links">
              {related.map((target) => <Link key={target.path} href={target.path}>{target.name}</Link>)}
              <Link href={locales[locale].homePath}>{text.languageHome}</Link>
              <Link href="/pricing">{text.pricingInEnglish}</Link>
            </p>
          </div>
        </section>
      ) : null}

      <section className="section alt">
        <div className="section-inner banner">
          <div>
            <h2>{text.bannerTitle}</h2>
            <p>{text.bannerText}</p>
          </div>
          <div className="seo-cta-actions">
            <a className="button primary" href={playStoreUrl}>{text.getApp}</a>
            <a className="button secondary" href={supportWhatsAppDemoUrl} target="_blank" rel="noopener noreferrer">{text.askOnWhatsApp}</a>
          </div>
        </div>
      </section>
    </main>
  );
}
