import type { MetadataRoute } from "next";
import { caseStudies, caseStudyPath } from "../data/case-studies";
import { articlePath, blogPath, publishedArticles } from "../lib/blog";
import { absoluteUrl } from "../lib/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...[
      "/",
      "/work/",
      "/projects/",
      "/architecture/",
      "/experience/",
      blogPath,
      ...caseStudies.map(({ slug }) => caseStudyPath(slug)),
    ].map((path) => ({ url: absoluteUrl(path) })),
    ...publishedArticles().map((article) => ({
      url: absoluteUrl(articlePath(article.slug)),
      lastModified: article.updatedAt ?? article.publishedAt,
    })),
  ];
}
