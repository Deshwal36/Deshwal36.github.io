import { professionalChapters } from "../data/professional-work";
import { caseStudies, caseStudyPath } from "../data/case-studies";
import { Container } from "./Foundations";
import { SectionHeading } from "./HomeEditorial";
import { SystemDiagram } from "./SystemDiagram";

export default function SelectedSystems() {
  return (
    <section
      className="editorial-section selected-systems"
      id="work"
      aria-labelledby="work-title"
    >
      <Container width="wide">
        <SectionHeading
          id="work-title"
          label="Selected professional systems"
          title="Engineering case studies"
          description="Four chapters in backend engineering across retail, telecom, workforce management and capital markets."
        />
      </Container>
      <div className="chapter-scroll" data-chapter-scroll>
        <div className="chapter-viewport" data-chapter-viewport>
          <ol className="chapter-track" data-chapter-track>
            {professionalChapters.map((chapter, index) => (
              <li
                className="system-chapter"
                key={chapter.employer}
                data-chapter
              >
                <div className="chapter-copy">
                  <p className="eyebrow">
                    <span>{String(index + 1).padStart(2, "0")}</span>{" "}
                    {chapter.employer}
                  </p>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.contribution}</p>
                  <p className="chapter-outcome">
                    <strong>Outcome</strong> {chapter.outcome}
                  </p>
                  <ul className="editorial-tags" aria-label="Technologies">
                    {chapter.technologies.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  {chapter.studies.length > 0 ? (
                    <ul
                      className="chapter-links"
                      aria-label="Related case studies"
                    >
                      {caseStudies
                        .filter((study) =>
                          (chapter.studies as readonly string[]).includes(
                            study.slug,
                          ),
                        )
                        .map((study) => (
                          <li key={study.slug}>
                            <a
                              className="editorial-link"
                              href={caseStudyPath(study.slug)}
                            >
                              {study.title} <span aria-hidden="true">↗</span>
                            </a>
                          </li>
                        ))}
                    </ul>
                  ) : (
                    <a
                      className="editorial-link"
                      href="/experience/#settlement"
                    >
                      View capital markets experience{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
                <SystemDiagram kind={chapter.diagram} compact />
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Container width="wide" className="chapter-index-link">
        <a className="editorial-link" href="/work/">
          Browse all case studies <span aria-hidden="true">↗</span>
        </a>
      </Container>
    </section>
  );
}
