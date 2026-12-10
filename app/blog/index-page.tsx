import type { Metadata } from "next";
import Image from "next/image";
import { EditorialBand, EditorialIntro } from "../../components/EditorialPage";
import {
  ArticleList,
  ArticleMeta,
  ArticleTags,
} from "../../components/ArticleList";
import {
  articlePath,
  blogDescription,
  blogPath,
  feedPath,
  getArticles,
  publishedArticles,
} from "../../lib/blog";

export const blogIndexMetadata: Metadata = {
  title: "Engineering Blog",
  description: blogDescription,
  alternates: {
    canonical: blogPath,
    types: { "application/rss+xml": feedPath },
  },
  robots:
    process.env.BLOG_PREVIEW === "1"
      ? { index: false, follow: false }
      : undefined,
  openGraph: {
    title: "Engineering Blog | Shivam Deshwal",
    description: blogDescription,
    url: blogPath,
    images: ["/social-preview.png"],
  },
};

export function BlogIndex() {
  const articles = getArticles();
  const published = publishedArticles(articles);
  const [featured, ...archive] = published;
  const categories = [
    ...new Set(archive.map(({ category }) => category)),
  ].sort();
  const drafts = articles.filter((article) => article.status === "draft");
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="publication-page blog-index"
    >
      <EditorialIntro
        label="Technical writing"
        title="Engineering Blog"
        description={blogDescription}
      >
        <a href={feedPath}>RSS feed</a>
      </EditorialIntro>
      <EditorialBand>
        {featured && (
          <section className="blog-featured" aria-labelledby="featured-label">
            <h2 id="featured-label" className="eyebrow">
              Featured article
            </h2>
            <ArticleMeta article={featured} />
            <h3>
              <a href={articlePath(featured.slug)}>{featured.title}</a>
            </h3>
            <p>{featured.description}</p>
            <ArticleTags tags={featured.tags} />
            {featured.cover && (
              <Image {...featured.cover} className="blog-cover" />
            )}
          </section>
        )}
        <section
          aria-labelledby="articles-title"
          className="blog-archive"
          data-blog-archive
        >
          <h2 id="articles-title">Published articles</h2>
          {archive.length >= 6 && categories.length > 1 && (
            <>
              <label className="blog-filter" data-blog-filter hidden>
                <span>Category</span>
                <select defaultValue="">
                  <option value="">All categories</option>
                  {categories.map((category) => (
                    <option value={category} key={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </label>
              <p
                className="visually-hidden"
                role="status"
                data-blog-filter-status
              />
            </>
          )}
          {archive.length ? (
            <ArticleList articles={archive} />
          ) : (
            <p>
              {featured
                ? "The first published article is featured above."
                : "No articles have been published yet."}
            </p>
          )}
        </section>
        {drafts.length > 0 && (
          <section aria-labelledby="drafts-title" className="blog-review">
            <h2 id="drafts-title">Private review</h2>
            <ArticleList articles={drafts} />
          </section>
        )}
      </EditorialBand>
    </main>
  );
}
