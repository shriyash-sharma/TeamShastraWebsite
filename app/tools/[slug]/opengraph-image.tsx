import { ogContentType, ogSize, renderOgImage } from "@/lib/og";
import { getTool, tools } from "@/lib/tools";

export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getTool(slug);
  return renderOgImage("Free tool", tool?.h1 ?? "Free tools for Indian service businesses");
}
