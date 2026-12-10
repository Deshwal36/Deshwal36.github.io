import { profile } from "../data/content";

export default function Contact() {
  return (
    <section
      className="shell page-section section-layout"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="section-heading">
        <h2 id="contact-title">Contact</h2>
      </div>
      <div className="contact-content">
        <p>
          Get in touch about Senior Backend Engineer, Lead Engineer or Staff
          Engineer opportunities. I’m open to international remote work and
          relocation.
        </p>
        <ul className="contact-links">
          <li>
            <a
              className="button button-primary"
              href={`mailto:${profile.email}`}
            >
              Email me
            </a>
          </li>
          <li>
            <a className="button button-secondary" href={profile.linkedin}>
              LinkedIn
            </a>
          </li>
          <li>
            <a className="button button-secondary" href={profile.github}>
              GitHub
            </a>
          </li>
          <li>
            <a
              className="button button-secondary"
              href={profile.resume}
              download
            >
              Download résumé
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
