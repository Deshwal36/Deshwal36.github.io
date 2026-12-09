import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogIndex, blogIndexMetadata } from "../index-page";
import { ArticlePage, articleMetadata } from "../article-page";
import { getArticles } from "../../../lib/blog";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: [] }, ...getArticles().map(({ slug }) => ({ slug: [slug] }))];
}

function findArticle(slug: string[]) {
  if (slug.length !== 1) notFound();
  const article = getArticles().find((entry) => entry.slug === slug[0]);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return slug?.length ? articleMetadata(findArticle(slug)) : blogIndexMetadata;
}

export default async function BlogPage({ params }: Props) {
  const { slug } = await params;
  return slug?.length ? (
    <ArticlePage article={findArticle(slug)} />
  ) : (
    <BlogIndex />
  );
}
