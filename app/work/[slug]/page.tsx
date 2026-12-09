import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  caseStudies,
  caseStudyPath,
  caseStudySections,
} from "../../../data/case-studies";

import { ArticleList } from "../../../components/ArticleList";
import { getArticles } from "../../../lib/blog";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((entry) => entry.slug === slug);
  if (!study) return {};
  const url = caseStudyPath(slug);
  return {
    title: study.title,
    description: study.summary,
    alternates: { canonical: url },
    openGraph: {
      title: study.title,
      description: study.summary,
      url,
      type: "article",
      images: ["/social-preview.png"],
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((entry) => entry.slug === slug);
  if (!study) notFound();
  const articles = getArticles().filter((article) =>
    article.caseStudies.includes(slug),
  );

  return (
    <main className="shell article-shell" id="main-content" tabIndex={-1}>
      <article>
        <header className="article-intro">
          <a className="back-link" href="/#work">
            All case studies
          </a>
          <p className="eyebrow">{study.domain}</p>
          <h1>{study.title}</h1>
          <p className="article-summary">{study.summary}</p>
        </header>
        <div className="article-layout">
          <nav className="article-nav" aria-label="In this case study">
            <p>On this page</p>
            <ul>
              {caseStudySections.map(([key, title]) => (
                <li key={key}>
                  <a href={`#${key}`}>{title}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="article-body">
            {caseStudySections.map(([key, title]) => (
              <section key={key} id={key} aria-labelledby={`${key}-title`}>
                <h2 id={`${key}-title`}>{title}</h2>
                <p>{study.sections[key]}</p>
                {key === "approach" && study.flow && (
                  <figure className="concept-flow">
                    <figcaption>Conceptual workflow</figcaption>
                    <ol>
                      {study.flow.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  </figure>
                )}
              </section>
            ))}
            {articles.length > 0 && (
              <section
                className="blog-related"
                aria-labelledby="related-writing"
              >
                <h2 id="related-writing">Related writing</h2>
                <ArticleList articles={articles} />
              </section>
            )}
          </div>
        </div>
      </article>
    </main>
  );
}
