import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import { z } from "zod";
import { caseStudies } from "../data/case-studies";
import { articleReadingMinutes } from "./article-markdown";

export const blogPath = "/blog/";
export const feedPath = "/feed.xml";
export const blogDescription =
  "Notes from building and running backend systems. I write about architectural decisions, production failures and the trade-offs behind reliable software.";

const label = z.string().trim().min(1);
const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const labels = z
  .array(label)
  .refine(
    (items) =>
      new Set(items.map((item) => item.toLowerCase())).size === items.length,
    "Duplicate values",
  );
const coverPath = z
  .string()
  .regex(/^\/(?:[\w-]+\/)*[\w.-]+\.(?:png|jpe?g|webp|avif)$/i);
const repositoryUrl = z.url().refine((value) => {
  const url = new URL(value);
  return (
    url.protocol === "https:" &&
    url.host === "github.com" &&
    !url.username &&
    !url.password &&
    !url.search &&
    !url.hash &&
    /^\/[\w.-]+\/[\w.-]+\/?$/.test(url.pathname)
  );
}, "Use the HTTPS URL of a GitHub repository.");
const fields = {
  title: label,
  slug: slugSchema,
  description: label,
  subtitle: label.optional(),
  category: label,
  tags: labels,
  caseStudies: labels,
  cover: z
    .strictObject({
      src: coverPath,
      alt: label,
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })
    .optional(),
  seo: z
    .strictObject({ title: label.optional(), description: label.optional() })
    .optional(),
  repositories: z
    .array(z.strictObject({ name: label, url: repositoryUrl }))
    .optional(),
};

const metadata = z
  .discriminatedUnion("status", [
    z.strictObject({ ...fields, status: z.literal("draft") }),
    z.strictObject({
      ...fields,
      status: z.literal("published"),
      publishedAt: z.iso.date(),
      updatedAt: z.iso.date().optional(),
    }),
  ])
  .superRefine((value, context) => {
    if (
      value.status === "published" &&
      value.updatedAt &&
      value.updatedAt < value.publishedAt
    ) {
      context.addIssue({
        code: "custom",
        path: ["updatedAt"],
        message: "Updated date must be on or after publication.",
      });
    }
    for (const slug of value.caseStudies) {
      if (!caseStudies.some((study) => study.slug === slug)) {
        context.addIssue({
          code: "custom",
          path: ["caseStudies"],
          message: `Unknown case study: ${slug}`,
        });
      }
    }
  });

export type Article = z.infer<typeof metadata> & {
  markdown: string;
  readingMinutes: number;
};

export function articlePath(slug: string) {
  return `${blogPath}${slug}/`;
}

export function parseArticle(
  source: string,
  filename: string,
  status: Article["status"],
): Article {
  const frontMatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
  if (!frontMatter) throw new Error(`${filename}: missing YAML front matter`);
  const values = metadata.safeParse(parse(frontMatter[1]));
  if (!values.success) throw new Error(`${filename}: ${values.error.message}`);
  if (filename !== `${values.data.slug}.md`)
    throw new Error(`${filename}: filename and slug must match`);
  if (values.data.status !== status)
    throw new Error(`${filename}: article status must match its directory`);
  const markdown = source.slice(frontMatter[0].length).trim();
  if (!markdown) throw new Error(`${filename}: empty article`);
  if (
    values.data.cover &&
    !existsSync(join(process.cwd(), "public", values.data.cover.src.slice(1)))
  ) {
    throw new Error(`${filename}: cover image is missing from public/`);
  }
  return {
    ...values.data,
    markdown,
    readingMinutes: articleReadingMinutes(markdown),
  };
}

function readArticles(folder: string, status: Article["status"]) {
  const directory = join(process.cwd(), "content", folder);
  if (!existsSync(directory)) return [];
  return readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map(({ name }) =>
      parseArticle(readFileSync(join(directory, name), "utf8"), name, status),
    );
}

export function publishedArticles(articles?: Article[]) {
  return (articles ?? readArticles("blog", "published"))
    .filter((article) => article.status === "published")
    .sort(
      (a, b) =>
        b.publishedAt.localeCompare(a.publishedAt) ||
        a.slug.localeCompare(b.slug),
    );
}

export function getArticles(): Article[] {
  const published = publishedArticles();
  if (process.env.BLOG_PREVIEW !== "1") return published;
  if (process.env.GITHUB_ACTIONS === "true")
    throw new Error("BLOG_PREVIEW is local only.");
  const drafts = readArticles("drafts", "draft").sort((a, b) =>
    a.slug.localeCompare(b.slug),
  );
  const slugs = new Set(published.map(({ slug }) => slug));
  for (const draft of drafts) {
    if (slugs.has(draft.slug))
      throw new Error(`Duplicate article slug: ${draft.slug}`);
  }
  return [...published, ...drafts];
}

export function relatedArticles(article: Article, articles: Article[]) {
  const tags = new Set(article.tags.map((tag) => tag.toLowerCase()));
  return publishedArticles(articles)
    .filter((candidate) => candidate.slug !== article.slug)
    .map((candidate) => ({
      candidate,
      matches: candidate.tags.filter((tag) => tags.has(tag.toLowerCase()))
        .length,
    }))
    .filter(
      ({ candidate, matches }) =>
        matches || candidate.category === article.category,
    )
    .sort((a, b) => b.matches - a.matches)
    .slice(0, 3)
    .map(({ candidate }) => candidate);
}

const articleDate = new Intl.DateTimeFormat("en", {
  dateStyle: "long",
  timeZone: "UTC",
});

export function formatArticleDate(date: string) {
  return articleDate.format(new Date(date));
}
