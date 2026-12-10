import { caseStudyPath } from "../data/case-studies";
import { expertise } from "../data/content";
import { Container } from "./Foundations";
import { SectionHeading } from "./HomeEditorial";

export default function Skills() {
  return (
    <section
      className="editorial-section editorial-paper capability-index"
      id="skills"
      aria-labelledby="expertise-title"
    >
      <Container width="wide">
        <SectionHeading
          id="expertise-title"
          label="Engineering capabilities"
          title="What I bring to a system."
          description="Expand a capability to see where I’ve applied it."
        />
        <div className="disclosure-list">
          {expertise.map((item, index) => (
            <details key={item.title} name="capability" open={index === 0}>
              <summary>
                <span className="disclosure-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{item.title}</span>
                <span className="disclosure-sign" aria-hidden="true" />
              </summary>
              <div className="disclosure-content">
                <p>{item.description}</p>
                <div>
                  <ul
                    className="editorial-tags"
                    aria-label="Tools and practices"
                  >
                    {item.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                  {"study" in item && (
                    <a
                      className="editorial-link"
                      href={caseStudyPath(item.study)}
                    >
                      Read the related case study{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
