import { ArchitectureExplorer } from "./ArchitectureExplorer";
import { profile } from "../data/content";
import { caseStudyPath } from "../data/case-studies";
import { Container } from "./Foundations";

const technologies = [
  ["Java", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "SQL"],
  [
    "Kubernetes",
    "Docker",
    "Azure",
    "Microservices",
    "Distributed Systems",
    "Event-Driven Architecture",
  ],
];

export function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="editorial-heading" data-reveal>
      <div>
        <p className="eyebrow">{label}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

export function Philosophy() {
  return (
    <>
      <section
        className="editorial-section philosophy"
        aria-labelledby="philosophy-title"
      >
        <Container width="wide" className="philosophy-inner">
          <p className="eyebrow" id="philosophy-title">
            Engineering philosophy
          </p>
          <div className="philosophy-copy">
            <div data-reveal>
              <p>Design for failure.</p>
              <p>Draw clear service boundaries.</p>
              <p>Keep systems simple.</p>
            </div>
            <p className="philosophy-note" data-reveal>
              Measure the bottleneck before optimizing. Build in the signals
              you’ll need when the system fails in production.
            </p>
          </div>
        </Container>
      </section>
      <div
        className="technology-marquee"
        aria-label="Core technology areas"
        role="group"
      >
        <label className="marquee-control">
          <input type="checkbox" /> Pause technology motion
        </label>
        {technologies.map((row) => (
          <div className="marquee-window" key={row[0]}>
            <div className="marquee-track">
              <ul>
                {row.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              <ul aria-hidden="true">
                {row.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export function KnowledgeHub() {
  const destinations = [
    {
      title: "Case studies",
      href: "/work/",
      description:
        "Professional systems, individual contributions and the decisions behind them.",
    },
    {
      title: "Architecture",
      href: "/architecture/",
      description:
        "An illustrative event-driven archival flow, from transaction through recovery.",
    },
    {
      title: "Technical articles",
      href: "/blog/",
      description:
        "Engineering writing on backend architecture, distributed systems and production reliability.",
    },
  ];

  return (
    <section
      className="editorial-section knowledge-hub"
      id="knowledge-hub"
      aria-labelledby="hub-title"
    >
      <Container width="wide">
        <SectionHeading
          id="hub-title"
          label="Engineering knowledge hub"
          title="Go deeper into the work."
          description="Explore the context, system boundaries and trade-offs behind the work."
        />
        <ul className="hub-links">
          {destinations.map(({ title, href, description }) => (
            <li key={href} data-reveal>
              <a href={href}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function Architecture() {
  return (
    <section
      className="editorial-section architecture-showcase"
      id="architecture"
      aria-labelledby="architecture-title"
    >
      <Container width="wide" className="architecture-layout">
        <div className="architecture-copy">
          <SectionHeading
            id="architecture-title"
            label="Architecture"
            title="Keep the transaction path focused."
            description="A conceptual workflow that separates transaction processing from retried background archival."
          />
          <a
            className="editorial-link"
            href={caseStudyPath("event-driven-archival")}
          >
            Read the transaction archival case study{" "}
            <span aria-hidden="true">↗</span>
          </a>
        </div>
        <ArchitectureExplorer location="home" />
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section
      className="editorial-section editorial-paper about-editorial"
      id="about"
      aria-labelledby="about-title"
    >
      <Container width="wide" className="about-layout">
        <div className="about-portrait">
          {/* The generated WebP is served directly by the static export. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/shivam-about.webp"
            alt="Shivam Deshwal smiling, wearing glasses"
            width={820}
            height={820}
            loading="lazy"
            decoding="async"
          />
        </div>
        <div data-reveal>
          <p className="eyebrow">About Shivam</p>
          <h2 id="about-title">Build for the people who run it.</h2>
          <p>
            I’ve worked on trade settlement, workforce scheduling, telecom
            billing and retail fulfillment. In each domain, the job has included
            caring for the code through releases and production incidents.
          </p>
          <p>
            I’m drawn to questions about which service should own a decision,
            where consistency is essential and what evidence a teammate will
            have when a workflow stalls.
          </p>
          <div className="inline-editorial-links">
            <a className="editorial-link" href={profile.linkedin}>
              LinkedIn ↗
            </a>
            <a className="editorial-link" href={profile.github}>
              GitHub ↗
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
