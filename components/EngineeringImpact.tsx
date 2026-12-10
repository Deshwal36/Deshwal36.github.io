import { caseStudyPath } from "../data/case-studies";
import { Container } from "./Foundations";
import { SectionHeading } from "./HomeEditorial";

const outcomes = [
  {
    value: "150,000+",
    title: "Daily platform transactions",
    context: "Publicis Sapient · Platform scale",
    detail:
      "I designed the workflow that separated archival from live processing on the wider telecom platform.",
    study: "event-driven-archival",
  },
  {
    value: "100,000+",
    title: "Monthly financial transactions",
    context: "Publicis Sapient · Billing platform",
    detail:
      "I built invoice and credit-note capabilities for the platform handling this volume.",
    study: "invoicing-and-credit-notes",
  },
  {
    value: "29",
    title: "Backend components covered",
    context: "Walmart Global Tech · Reporting scope",
    detail:
      "I built automated deployment reporting that reconciled deployed versions and helped investigate release issues.",
    study: "retail-supply-chain",
  },
  {
    value: "40+",
    title: "Engineering hours saved per month",
    context: "Mtree Software · Reported operational savings",
    detail: "I automated recurring workforce operations with Rundeck.",
    study: "workforce-management",
  },
];

export default function EngineeringImpact() {
  return (
    <section
      className="editorial-section impact-section"
      id="impact"
      aria-labelledby="impact-title"
    >
      <Container width="wide">
        <SectionHeading
          id="impact-title"
          label="Production engineering"
          title="Engineering impact"
          description="Platform volumes, deployment coverage and operational savings from specific systems I worked on."
        />
        <ol className="impact-ledger">
          {outcomes.map(({ value, title, context, detail, study }) => (
            <li key={study} data-reveal>
              <p className="impact-value">{value}</p>
              <h3>{title}</h3>
              <p className="impact-context">{context}</p>
              <p>{detail}</p>
              <a
                className="editorial-link"
                href={caseStudyPath(study)}
                aria-label={`Read the case study for ${title.toLowerCase()}`}
              >
                Case study <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
