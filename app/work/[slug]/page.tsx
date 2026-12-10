import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  caseStudies,
  caseStudyPath,
  caseStudySections,
} from "../../../data/case-studies";

import {
  EditorialBand,
  EditorialIntro,
  PageContents,
} from "../../../components/EditorialPage";
import { SystemDiagram } from "../../../components/SystemDiagram";
import { studyDetails } from "../../../data/case-study-details";
import { professionalChapters } from "../../../data/professional-work";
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

  const detail = studyDetails[study.slug];
  const chapter = professionalChapters.find(({ studies }) =>
    (studies as readonly string[]).includes(slug),
  );
  const related = caseStudies.filter(
    ({ slug: candidate }) =>
      candidate !== slug &&
      (chapter?.studies as readonly string[] | undefined)?.includes(candidate),
  );
  const nextIndex = (caseStudies.indexOf(study) + 1) % caseStudies.length;
  const next = caseStudies[nextIndex];

  return (
    <main className="publication-page" id="main-content" tabIndex={-1}>
      <article>
        <EditorialIntro
          label={study.domain}
          title={study.title}
          description={study.summary}
          parent={{ label: "Case studies", href: "/work/" }}
          facts={
            chapter && detail
              ? [
                  { label: "Employer", value: chapter.employer },
                  { label: "Engineering scope", value: detail.scope },
                  ...(detail.evidence
                    ? [{ label: "Reported outcome", value: detail.evidence }]
                    : []),
                ]
              : undefined
          }
        >
          {detail && (
            <ul className="publication-tags" aria-label="Technologies">
              {detail.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
        </EditorialIntro>
        <EditorialBand>
          <div className="publication-reading">
            <PageContents
              sections={[
                ["summary", "Executive summary"],
                ...caseStudySections,
              ]}
              label="In this case study"
            />
            <div className="publication-content">
              <section id="summary" className="publication-callout">
                <p className="eyebrow">Executive summary</p>
                <h2>{detail?.scope ?? study.domain}</h2>
                <p>{detail?.overview ?? study.sections.responsibility}</p>
              </section>
              {caseStudySections.map(([key, title]) => (
                <section key={key} id={key} aria-labelledby={`${key}-title`}>
                  <h2 id={`${key}-title`}>{title}</h2>
                  <p>{study.sections[key]}</p>
                  {key === "approach" && detail && (
                    <SystemDiagram kind={detail.diagram} />
                  )}
                  {key === "tradeoff" && detail?.analysis && (
                    <div
                      className="publication-table"
                      tabIndex={0}
                      role="region"
                      aria-label="Design alternatives"
                    >
                      <table>
                        <caption>
                          Design analysis using illustrative alternatives
                        </caption>
                        <thead>
                          <tr>
                            <th scope="col">Option</th>
                            <th scope="col">Strength</th>
                            <th scope="col">Cost</th>
                          </tr>
                        </thead>
                        <tbody>
                          {detail.analysis.decisions.map(
                            ([option, strength, cost]) => (
                              <tr key={option}>
                                <th scope="row">{option}</th>
                                <td>{strength}</td>
                                <td>{cost}</td>
                              </tr>
                            ),
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}
                  {key === "reliability" && detail?.analysis && (
                    <aside className="publication-callout">
                      <h3>Illustrative failure and recovery</h3>
                      <p>{detail.analysis.failure}</p>
                    </aside>
                  )}
                </section>
              ))}
              {related.length > 0 && (
                <section aria-labelledby="related-case-studies">
                  <h2 id="related-case-studies">Related engineering work</h2>
                  <ul>
                    {related.map((entry) => (
                      <li key={entry.slug}>
                        <a href={caseStudyPath(entry.slug)}>{entry.title}</a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
              {articles.length > 0 && (
                <section
                  className="blog-related"
                  aria-labelledby="related-writing"
                >
                  <h2 id="related-writing">Related writing</h2>
                  <ArticleList articles={articles} />
                </section>
              )}
              {slug === "event-driven-archival" && (
                <section aria-labelledby="archival-explorer-title">
                  <h2 id="archival-explorer-title">
                    Explore the conceptual design
                  </h2>
                  <p>
                    The architecture explorer walks through transaction
                    boundaries, repeat deliveries and guarded cleanup in a
                    public-safe example.
                  </p>
                  <a href="/architecture/#explorer">
                    Open the archival explorer <span aria-hidden="true">↗</span>
                  </a>
                </section>
              )}
              <div className="publication-crosslinks">
                <a href="/work/">All case studies</a>
                <a href={caseStudyPath(next.slug)}>
                  Next case study · {next.title} ↗
                </a>
              </div>
            </div>
          </div>
        </EditorialBand>
      </article>
    </main>
  );
}
