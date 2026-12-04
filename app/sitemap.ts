import type { MetadataRoute } from "next";
import { caseStudies, caseStudyPath } from "../data/case-studies";
import { profile } from "../data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...caseStudies.map(({ slug }) => caseStudyPath(slug))].map(
    (path) => ({
      url: new URL(path, profile.site).href,
    }),
  );
}
