import { caseStudyPath } from "../data/case-studies";
import "./architecture-explorer.css";

const views = [
  {
    id: "transaction",
    title: "Transaction flow",
    paragraphs: [
      "Validate the business operation and commit the primary record. In this illustrative outbox option, the source transaction also saves an outbox entry in the same local database commit.",
      "A relay publishes committed outbox entries separately. The database commit and broker publish have separate failure windows.",
    ],
  },
  {
    id: "archival",
    title: "Asynchronous archival",
    paragraphs: [
      "A worker consumes eligible events and persists an archive result keyed by record identity and version. A durable uniqueness constraint or guarded write makes repeat processing safe.",
      "Acknowledge delivery after persistence. Cleanup verifies the archived version and retention conditions, then deletes only the source version it checked.",
    ],
  },
  {
    id: "recovery",
    title: "Failure and recovery",
    paragraphs: [
      "If a worker exits after committing but before acknowledging delivery, replay checks the durable archive result. For temporary failures, retry with bounded concurrency and backoff.",
      "Keep the source record while archive state is uncertain. Quarantine or reconcile work that stays unresolved, and keep version and retention guards in effect during replay.",
    ],
  },
] as const;

const nodes = [
  ["Transaction", "service", 10, 22, "transaction"],
  ["Primary record", "and outbox", 122, 22, "transaction archival recovery"],
  ["Cleanup", "guard", 234, 22, "archival recovery"],
  ["Event channel", "broker", 10, 134, "transaction archival recovery"],
  ["Archive", "worker", 122, 134, "archival recovery"],
  ["Durable", "archive", 234, 134, "archival recovery"],
] as const;

const paths = [
  ["M100 47 H121", "transaction", ""],
  ["M167 73 V99 H55 V133", "transaction archival", "async"],
  ["M100 159 H121", "archival", "async"],
  ["M212 159 H233", "archival recovery", ""],
  ["M279 134 V74", "archival", ""],
  ["M234 47 H213", "archival", ""],
  ["M167 185 V207 H55 V186", "recovery", "async"],
] as const;

export function ArchitectureExplorer({
  location,
}: {
  location: "home" | "docs";
}) {
  const prefix = `archive-${location}`;

  return (
    <div className="architecture-explorer" data-architecture-explorer>
      <fieldset className="explorer-controls">
        <legend className="visually-hidden">Archival architecture view</legend>
        {views.map(({ id, title }, index) => (
          <label key={id}>
            <input
              type="radio"
              name={prefix}
              value={id}
              defaultChecked={index === 0}
              aria-controls={`${prefix}-${id}`}
            />
            <span>{title}</span>
          </label>
        ))}
      </fieldset>
      <figure className="explorer-diagram">
        <svg
          viewBox="0 0 334 221"
          role="img"
          aria-label="Illustrative flow from the transaction service through source and outbox, the event channel, archive worker, durable archive and guarded source cleanup. A return arrow shows replay."
        >
          <defs>
            <marker
              id={`${prefix}-arrow`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path
                d="M1 1 L7 4 1 7"
                fill="none"
                stroke="context-stroke"
                strokeWidth="1.4"
              />
            </marker>
          </defs>
          {paths.map(([geometry, active, kind]) => (
            <path
              key={geometry}
              d={geometry}
              data-explorer-views={active}
              className={`explorer-path ${kind}`}
              markerEnd={`url(#${prefix}-arrow)`}
            />
          ))}
          {nodes.map(([title, subtitle, x, y, active]) => (
            <g
              key={title}
              className="explorer-node"
              data-explorer-views={active}
            >
              <rect x={x} y={y} width="90" height="50" rx="8" />
              <text x={x + 45} y={y + 22} textAnchor="middle">
                {title}
              </text>
              <text
                x={x + 45}
                y={y + 37}
                textAnchor="middle"
                className="explorer-node-caption"
              >
                {subtitle}
              </text>
            </g>
          ))}
        </svg>
        <figcaption>
          Illustrative architecture · Dashed paths show event delivery or
          replay.
        </figcaption>
      </figure>
      <div className="explorer-reading">
        {views.map(({ id, title, paragraphs }) => (
          <section
            key={id}
            id={`${prefix}-${id}`}
            className="explorer-panel"
            data-explorer-panel={id}
            aria-labelledby={`${prefix}-${id}-title`}
          >
            <h3 id={`${prefix}-${id}-title`}>{title}</h3>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </section>
        ))}
        <a
          href={
            location === "home"
              ? "/architecture/#explorer"
              : caseStudyPath("event-driven-archival")
          }
        >
          {location === "home"
            ? "Read the architecture notes"
            : "Read the professional archival case study"}{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
