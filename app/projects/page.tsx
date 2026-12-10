import {
  EditorialBand,
  EditorialIntro,
  editorialMetadata,
} from "../../components/EditorialPage";
import { ProjectEntry } from "../../components/ProjectEntry";
import { projects } from "../../data/content";

const description =
  "Public repositories for algorithm implementation, data structures and coding practice.";
export const metadata = editorialMetadata(
  "Personal projects",
  description,
  "/projects/",
);

export default function ProjectsPage() {
  return (
    <main id="main-content" className="publication-page" tabIndex={-1}>
      <EditorialIntro
        label="Personal work"
        title="Open source and coding practice"
        description={description}
      >
        <a href="/work/">Browse professional engineering work ↗</a>
      </EditorialIntro>
      <EditorialBand>
        <h2>Algorithm and coding practice</h2>
        <ul className="publication-list">
          {projects.map((project) => (
            <ProjectEntry key={project.href} project={project} />
          ))}
        </ul>
      </EditorialBand>
    </main>
  );
}
