import { projects } from "../data/content";

export default function Projects() {
  return (
    <section
      className="shell page-section section-layout"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="section-heading">
        <h2 id="projects-title">Public repositories</h2>
        <p>Personal work in algorithms and data structures.</p>
      </div>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.href}>
            <h3>
              <a href={project.href}>{project.title}</a>
            </h3>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
