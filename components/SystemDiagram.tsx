import {
  systemDiagrams,
  type SystemDiagramKind,
} from "../data/system-diagrams";

export function SystemDiagram({
  kind,
  compact = false,
}: {
  kind: SystemDiagramKind;
  compact?: boolean;
}) {
  const { description, nodes, paths } = systemDiagrams[kind];
  return (
    <figure
      className={compact ? "system-diagram diagram-compact" : "system-diagram"}
    >
      <svg viewBox="0 0 410 190" role="img" aria-label={description}>
        {paths.map(([path, asynchronous]) => (
          <path
            key={path}
            className={asynchronous ? "diagram-dashed" : undefined}
            d={path}
          />
        ))}
        {nodes.map(([label, x, y], index) => (
          <g
            key={label}
            className={index === 1 ? "diagram-key-node" : undefined}
          >
            <rect x={x} y={y} width="100" height="42" rx="7" />
            <circle cx={x + 11} cy={y + 10} r="2" />
            <text x={x + 50} y={y + 28} textAnchor="middle">
              {label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>Conceptual workflow</figcaption>
    </figure>
  );
}
