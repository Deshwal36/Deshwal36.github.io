import {
  EditorialBand,
  EditorialIntro,
  editorialMetadata,
} from "../../components/EditorialPage";
import { SystemDiagram } from "../../components/SystemDiagram";
import { caseStudies, caseStudyPath } from "../../data/case-studies";
import { studyDetails } from "../../data/case-study-details";
import { professionalChapters } from "../../data/professional-work";

const description =
  "Six engineering case studies across fulfillment, financial services, async processing and workforce operations.";
export const metadata = editorialMetadata(
  "Engineering case studies",
  description,
  "/work/",
);

export default function WorkDirectory() {
  return (
    <main id="main-content" className="publication-page" tabIndex={-1}>
      <EditorialIntro
        label="Selected professional systems"
        title="Engineering case studies"
        description={description}
      >
        <a href="/architecture/">Explore the architecture notes ↗</a>
      </EditorialIntro>
      {professionalChapters
        .filter(({ studies }) => studies.length > 0)
        .map((chapter) => {
          const studies = caseStudies.filter(({ slug }) =>
            (chapter.studies as readonly string[]).includes(slug),
          );
          return (
            <EditorialBand key={chapter.employer}>
              <h2>{chapter.employer}</h2>
              <ul
                className="publication-list work-studies"
                aria-label={chapter.employer}
              >
                {studies.map((study) => {
                  const detail = studyDetails[study.slug];
                  return (
                    <li key={study.slug}>
                      <div>
                        <p className="eyebrow">{study.domain}</p>
                        <h3>
                          <a href={caseStudyPath(study.slug)}>{study.title}</a>
                        </h3>
                        <p>{study.summary}</p>
                        {detail && (
                          <ul
                            className="publication-tags"
                            aria-label="Technologies"
                          >
                            {detail.technologies.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                      {detail && (
                        <SystemDiagram kind={detail.diagram} compact />
                      )}
                    </li>
                  );
                })}
              </ul>
            </EditorialBand>
          );
        })}
    </main>
  );
}
