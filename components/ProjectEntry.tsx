type Project = {
  title: string;
  description: string;
  href: string;
  evidence?: readonly { label: string; href: string }[];
};

export function ProjectEntry({ project }: { project: Project }) {
  return (
    <li>
      <h3>
        <a href={project.href}>
          {project.title} <span aria-hidden="true">↗</span>
        </a>
      </h3>
      <p>{project.description}</p>
      {!!project.evidence?.length && (
        <ul aria-label="Project evidence">
          {project.evidence.map(({ label, href }) => (
            <li key={href}>
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
