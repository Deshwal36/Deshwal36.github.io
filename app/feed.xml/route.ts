import { profile } from "../../data/content";
import {
  articlePath,
  blogDescription,
  blogPath,
  feedPath,
  publishedArticles,
} from "../../lib/blog";
import { absoluteUrl } from "../../lib/site-url";

export const dynamic = "force-static";

const entities: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

export function GET() {
  const articles = publishedArticles();
  const items = articles.map((article) => {
    const url = escapeXml(absoluteUrl(articlePath(article.slug)));
    return `<item>
<title>${escapeXml(article.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<description>${escapeXml(article.description)}</description>
<pubDate>${new Date(article.publishedAt).toUTCString()}</pubDate>
<category>${escapeXml(article.category)}</category>
</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${escapeXml(`${profile.name} | Engineering Blog`)}</title>
<link>${escapeXml(absoluteUrl(blogPath))}</link>
<atom:link href="${escapeXml(absoluteUrl(feedPath))}" rel="self" type="application/rss+xml"/>
<description>${escapeXml(blogDescription)}</description>
<language>en</language>
${items.join("\n")}
</channel></rss>\n`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
