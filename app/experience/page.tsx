import {
  EditorialBand,
  EditorialIntro,
  editorialMetadata,
} from "../../components/EditorialPage";
import { ButtonLink } from "../../components/Foundations";
import { caseStudies, caseStudyPath } from "../../data/case-studies";
import { education, experience, profile } from "../../data/content";
import { professionalChapters } from "../../data/professional-work";

const description =
  "More than seven years of backend engineering across retail supply chain, telecom billing, workforce management and capital markets.";
export const metadata = editorialMetadata(
  "Professional experience",
  description,
  "/experience/",
);

export default function ExperiencePage() {
  return (
    <main id="main-content" className="publication-page" tabIndex={-1}>
      <EditorialIntro
        label="Career and education"
        title="Building and operating backend systems"
        description={description}
      >
        <ButtonLink variant="primary" href={profile.resume} download>
          Download résumé
        </ButtonLink>
      </EditorialIntro>
      <EditorialBand>
        <h2>Professional experience</h2>
        <ol className="publication-career">
          {experience.map((job) => {
            const chapter = professionalChapters.find(
              ({ employer }) => employer === job.company,
            );
            const studies = caseStudies.filter(({ slug }) =>
              (chapter?.studies as readonly string[] | undefined)?.includes(
                slug,
              ),
            );
            return (
              <li key={job.company} id={chapter?.diagram}>
                <p className="eyebrow">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="career-role">{job.role}</p>
                <p>{chapter?.contribution ?? job.description}</p>
                {chapter && (
                  <>
                    <p>
                      <strong>Outcome</strong> {chapter.outcome}
                    </p>
                    <ul className="publication-tags" aria-label="Technologies">
                      {chapter.technologies.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
                {studies.length > 0 && (
                  <ul aria-label="Related case studies">
                    {studies.map((study) => (
                      <li key={study.slug}>
                        <a href={caseStudyPath(study.slug)}>{study.title}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ol>
      </EditorialBand>
      <EditorialBand>
        <h2>Education</h2>
        <p className="publication-lead">
          <strong>{education.qualification}</strong>
          <br />
          {education.institution}
          <br />
          {education.period} · {education.location}
        </p>
      </EditorialBand>
    </main>
  );
}
