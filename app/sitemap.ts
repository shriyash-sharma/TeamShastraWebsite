import type { MetadataRoute } from "next";
import { marketingUrl, pages, siteContentUpdatedAt } from "@/lib/site";
import { featureLandingPath, featureLandings } from "@/lib/seo/landing/features";
import { industryLandingPath, industryLandings } from "@/lib/seo/landing/industries";
import { compareHub, comparePages } from "@/lib/seo/compare";
import { guidePath, guides } from "@/lib/blog";
import { helpArticlesFor, helpPath } from "@/lib/help";
import { hreflangFor } from "@/lib/i18n/paths";
import { allLocalizedPages } from "@/lib/seo/landing/localized";
import { getAllSeoSlugs } from "@/lib/seo/slugs";
import { toolPath, tools, toolsHubPath, toolsUpdatedAt } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteContentUpdatedAt);

  const staticPages: MetadataRoute.Sitemap = pages.map((page) => ({
    url: `${marketingUrl}${page.path === "/" ? "" : page.path}`,
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority
  }));

  const seoPages: MetadataRoute.Sitemap = getAllSeoSlugs().map((slug) => ({
    url: `${marketingUrl}/${slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: slug.endsWith("-india") ? 0.8 : 0.75
  }));

  const landingPages: MetadataRoute.Sitemap = [
    ...featureLandings.map((page) => ({ path: featureLandingPath(page.slug), lastUpdated: page.lastUpdated })),
    ...industryLandings.map((page) => ({ path: industryLandingPath(page.slug), lastUpdated: page.lastUpdated }))
  ].map((page) => ({
    url: `${marketingUrl}${page.path}`,
    lastModified: new Date(page.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: 0.8
  }));

  // /vyapar-alternative is already in `pages`; the hub and the /compare/* pages are added here.
  const comparisonPages: MetadataRoute.Sitemap = [compareHub, ...comparePages.filter((page) => page.path.startsWith("/compare/"))].map(
    (page) => ({
      url: `${marketingUrl}${page.path}`,
      lastModified: new Date(page.lastChecked),
      changeFrequency: "monthly" as const,
      priority: 0.7
    })
  );

  const translated: MetadataRoute.Sitemap = allLocalizedPages().map(({ page }) => ({
    url: `${marketingUrl}${page.path}`,
    lastModified: new Date(page.lastUpdated),
    changeFrequency: "monthly" as const,
    priority: page.kind === "home" ? 0.8 : 0.7
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${marketingUrl}${guidePath(guide.slug)}`,
    lastModified: new Date(guide.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.6
  }));

  const helpPages: MetadataRoute.Sitemap = [
    { url: `${marketingUrl}/help`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 },
    ...helpArticlesFor("en").map((article) => ({
      url: `${marketingUrl}${helpPath(article.slug, "en")}`,
      lastModified: new Date(article.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.7
    }))
  ];

  const toolPages: MetadataRoute.Sitemap = [
    { url: `${marketingUrl}${toolsHubPath}`, lastModified: new Date(toolsUpdatedAt), changeFrequency: "weekly" as const, priority: 0.85 },
    ...tools.map((tool) => ({
      url: `${marketingUrl}${toolPath(tool.slug)}`,
      lastModified: new Date(tool.dateModified),
      changeFrequency: "monthly" as const,
      priority: 0.75
    }))
  ];

  // Every version of a translated page (English and each language) lists all versions as hreflang
  // alternates (xhtml:link), the same map its <head> carries.
  return [...staticPages, ...seoPages, ...landingPages, ...comparisonPages, ...translated, ...guidePages, ...helpPages, ...toolPages].map((entry) => {
    const languages = hreflangFor(entry.url.slice(marketingUrl.length) || "/", marketingUrl);
    return languages ? { ...entry, alternates: { languages } } : entry;
  });
}
