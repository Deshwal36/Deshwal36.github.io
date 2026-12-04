import { expertise } from "../data/content";

export default function Skills() {
  return (
    <section
      className="shell page-section section-layout"
      id="skills"
      aria-labelledby="expertise-title"
    >
      <div className="section-heading">
        <h2 id="expertise-title">Technical expertise</h2>
      </div>
      <dl className="expertise-list">
        {expertise.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
