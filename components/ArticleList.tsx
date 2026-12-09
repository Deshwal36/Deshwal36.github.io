import { articlePath, formatArticleDate, type Article } from "../lib/blog";

export function ArticleTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return (
    <ul className="blog-tags" aria-label="Article tags">
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function ArticleMeta({ article }: { article: Article }) {
  return (
    <div className="story-meta">
      <span>{article.category}</span>
      {article.status === "published" ? (
        <time dateTime={article.publishedAt}>
          {formatArticleDate(article.publishedAt)}
        </time>
      ) : (
        <span>Draft for review</span>
      )}
      <span>{article.readingMinutes} min read</span>
    </div>
  );
}

export function ArticleList({ articles }: { articles: Article[] }) {
  return (
    <ul className="blog-list">
      {articles.map((article) => (
        <li key={article.slug} data-article-category={article.category}>
          <ArticleMeta article={article} />
          <h3>
            <a href={articlePath(article.slug)}>{article.title}</a>
          </h3>
          <p>{article.description}</p>
          <ArticleTags tags={article.tags} />
        </li>
      ))}
    </ul>
  );
}
