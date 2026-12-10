import { projects } from "../data/content";
import { Container } from "./Foundations";

export default function Projects() {
  return (
    <section
      className="editorial-section independent-projects practice-summary"
      id="projects"
      aria-labelledby="projects-title"
    >
      <Container width="wide" className="career-layout">
        <h2 id="projects-title">Open source and coding practice</h2>
        <div>
          <ul className="practice-links">
            {projects.map((project) => (
              <li key={project.href}>
                <a href={project.href}>{project.title}</a>
              </li>
            ))}
          </ul>
          <a className="editorial-link" href="/projects/">
            View project directory <span aria-hidden="true">↗</span>
          </a>
        </div>
      </Container>
    </section>
  );
}
