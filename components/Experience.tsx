import { experience } from "../data/content";

export default function Experience() {
  return (
    <section
      className="shell page-section section-layout"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="section-heading">
        <h2 id="experience-title">Experience</h2>
        <p>
          Backend engineering across retail, telecom, workforce management and
          capital markets.
        </p>
      </div>
      <ol className="experience-list">
        {experience.map((job) => (
          <li key={job.company}>
            <div className="experience-title">
              <h3>{job.company}</h3>
              <p className="date">{job.period}</p>
            </div>
            <p className="job-role">{job.role}</p>
            <p>{job.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
