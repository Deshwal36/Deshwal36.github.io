import Contact from "../components/Contact";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import { caseStudies, caseStudyPath } from "../data/case-studies";

export default function Home() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Hero />
      <section
        className="shell page-section work-section"
        id="work"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <h2 id="work-title">Engineering case studies</h2>
          <p>
            How I approached service boundaries, data consistency and production
            reliability.
          </p>
        </div>
        <ul className="work-grid">
          {caseStudies.map((study) => (
            <li className="case-card" key={study.slug}>
              <p className="eyebrow">{study.domain}</p>
              <h3>
                <a href={caseStudyPath(study.slug)}>{study.title}</a>
              </h3>
              <p>{study.summary}</p>
            </li>
          ))}
        </ul>
      </section>
      <Experience />
      <section
        className="shell page-section section-layout"
        id="about"
        aria-labelledby="about-title"
      >
        <div className="section-heading">
          <h2 id="about-title">About</h2>
        </div>
        <div className="prose">
          <p>
            My background spans trade settlement, workforce scheduling, telecom
            billing and retail fulfillment. Across those domains, I’ve built
            backend services and supported the systems through releases and
            production incidents.
          </p>
          <p>
            I favor explicit service boundaries, strong consistency for
            money-sensitive work and asynchronous processing when the workflow
            can tolerate it. I measure bottlenecks before optimizing and
            consider how the team will diagnose a failure when designing a
            change.
          </p>
          <p>
            I’m looking for roles with deeper ownership of backend architecture
            and production engineering, including international remote and
            relocation opportunities.
          </p>
        </div>
      </section>
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}
