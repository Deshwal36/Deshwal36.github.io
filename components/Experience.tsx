import { education, experience, profile } from "../data/content";
import { Container } from "./Foundations";

export default function Experience() {
  return (
    <>
      <section
        className="editorial-section career-section"
        id="experience"
        aria-labelledby="experience-title"
      >
        <Container width="wide" className="career-layout">
          <div className="career-heading" data-reveal>
            <p className="eyebrow">Professional experience</p>
            <h2 id="experience-title">
              Building and operating backend systems.
            </h2>
            <div className="career-quicklinks">
              <a className="editorial-link" href="/experience/">
                View career details <span aria-hidden="true">↗</span>
              </a>
              <a className="editorial-link" href={profile.resume} download>
                Download résumé <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <ol className="career-timeline">
            {experience.map((job) => (
              <li key={job.company} data-reveal>
                <p className="career-date">{job.period}</p>
                <div>
                  <h3>{job.company}</h3>
                  <p className="career-role">{job.role}</p>
                  <p>{job.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section
        className="editorial-section education-section"
        id="education"
        aria-labelledby="education-title"
      >
        <Container width="wide" className="career-layout">
          <div data-reveal>
            <p className="eyebrow">Academic background</p>
            <h2 id="education-title">Education</h2>
          </div>
          <div className="education-entry" data-reveal>
            <p>
              {education.period} · {education.location}
            </p>
            <h3>{education.qualification}</h3>
            <p>{education.institution}</p>
          </div>
        </Container>
      </section>
    </>
  );
}
