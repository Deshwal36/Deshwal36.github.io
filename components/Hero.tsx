import Image from "next/image";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section className="shell hero" aria-labelledby="intro-title">
      <div>
        <p className="eyebrow">{profile.role}</p>
        <h1 id="intro-title">
          Backend systems
          <br className="hero-break" /> for production.
        </h1>
        <p className="hero-intro">
          I’m Shivam Deshwal. I build distributed Java services, event-driven
          workflows, and the tools and practices that keep them running in
          production.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore case studies
          </a>
          <a className="button button-secondary" href={profile.resume}>
            View résumé
          </a>
        </div>
      </div>
      <figure className="portrait">
        <div className="portrait-frame">
          <Image
            src="/Deshwal.jpg"
            alt="Shivam Deshwal"
            width={176}
            height={176}
            unoptimized
          />
        </div>
        <figcaption>
          <strong>{profile.location}</strong>
          <span>Open to international remote and relocation opportunities</span>
        </figcaption>
      </figure>
    </section>
  );
}
