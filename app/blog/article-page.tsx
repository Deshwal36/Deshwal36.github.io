import type { Metadata } from "next";
import Image from "next/image";
import { EditorialBand, EditorialIntro } from "../../components/EditorialPage";
import { ArticleList, ArticleTags } from "../../components/ArticleList";
import { caseStudies, caseStudyPath } from "../../data/case-studies";
import { profile } from "../../data/content";
import { renderArticle } from "../../lib/article-markdown";
import {
  articlePath,
  blogPath,
  feedPath,
  formatArticleDate,
  getArticles,
  relatedArticles,
  type Article,
} from "../../lib/blog";

export function articleMetadata(article: Article): Metadata {
  const url = articlePath(article.slug);
  const title = article.seo?.title ?? article.title;
  const description = article.seo?.description ?? article.description;
  const cover = article.cover;
  return {
    title,
    description,
    alternates: { canonical: url, types: { "application/rss+xml": feedPath } },
    robots:
      article.status === "draft" ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      url,
      images: cover
        ? [
            {
              url: cover.src,
              alt: cover.alt,
              width: cover.width,
              height: cover.height,
            },
          ]
        : ["/social-preview.png"],
      authors: [profile.name],
      section: article.category,
      tags: article.tags,
      publishedTime:
        article.status === "published" ? article.publishedAt : undefined,
      modifiedTime:
        article.status === "published" ? article.updatedAt : undefined,
    },
  };
}

export function ArticlePage({ article }: { article: Article }) {
  const { html, headings } = renderArticle(article.markdown);
  const studies = caseStudies.filter((study) =>
    article.caseStudies.includes(study.slug),
  );
  const related = relatedArticles(article, getArticles());

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="publication-page blog-article"
    >
      <article>
        <EditorialIntro
          label={article.category}
          title={article.title}
          description={article.subtitle ?? article.description}
          parent={{ label: "All articles", href: blogPath }}
        >
          <div className="story-meta">
            <span>{profile.name}</span>
            {article.status === "published" ? (
              <>
                <time dateTime={article.publishedAt}>
                  {formatArticleDate(article.publishedAt)}
                </time>
                {article.updatedAt && (
                  <span>
                    Updated{" "}
                    <time dateTime={article.updatedAt}>
                      {formatArticleDate(article.updatedAt)}
                    </time>
                  </span>
                )}
              </>
            ) : (
              <span>Draft for review</span>
            )}
            <span>{article.readingMinutes} min read</span>
          </div>
          <ArticleTags tags={article.tags} />
        </EditorialIntro>
        <EditorialBand>
          {article.cover && <Image {...article.cover} className="blog-cover" />}
          <div className="blog-reading-layout">
            {headings.length >= 3 && (
              <nav
                className="article-nav blog-toc"
                aria-label="In this article"
              >
                <p>On this page</p>
                <ul>
                  {headings.map(({ id, title, level }) => (
                    <li
                      key={id}
                      className={level === 3 ? "blog-toc-sub" : undefined}
                    >
                      <a href={`#${id}`}>{title}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className="blog-reading-column">
              <div
                className="article-body blog-prose"
                dangerouslySetInnerHTML={{ __html: html }}
              />
              {studies.length > 0 && (
                <section
                  className="blog-related"
                  aria-labelledby="case-study-links"
                >
                  <h2 id="case-study-links">Related case studies</h2>
                  <ul>
                    {studies.map((study) => (
                      <li key={study.slug}>
                        <a href={caseStudyPath(study.slug)}>{study.title}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {related.length > 0 && (
                <section
                  className="blog-related"
                  aria-labelledby="related-articles"
                >
                  <h2 id="related-articles">Related articles</h2>
                  <ArticleList articles={related} />
                </section>
              )}
              {!!article.repositories?.length && (
                <section
                  className="blog-related"
                  aria-labelledby="supporting-repositories"
                >
                  <h2 id="supporting-repositories">Supporting repositories</h2>
                  <ul>
                    {article.repositories.map((repository) => (
                      <li key={repository.url}>
                        <a href={repository.url}>{repository.name}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </EditorialBand>
      </article>
    </main>
  );
}
