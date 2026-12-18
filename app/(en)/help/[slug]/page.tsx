import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HelpArticleView } from "@/components/help/HelpArticleView";
import { getHelpArticle, helpArticlesFor, helpPath } from "@/lib/help";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return helpArticlesFor("en").map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getHelpArticle(slug, "en");
  if (!article) return {};
  const path = helpPath(slug, "en");
  const metadata = pageMetadata(path, article.title, article.metaDescription, `${path}/opengraph-image`);
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: article.datePublished, modifiedTime: article.dateModified }
  };
}

export default async function HelpArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getHelpArticle(slug, "en");
  if (!article) notFound();
  return <HelpArticleView article={article} />;
}
