import { profile } from "../data/content";
import { ButtonLink, Container, Monogram } from "./Foundations";

const portraitSrc = "/shivam-hero-768.webp";
const portraitSources =
  "/shivam-hero-480.webp 480w, /shivam-hero-768.webp 768w";
const portraitSizes =
  "(max-width: 760px) 100vw, (max-width: 1000px) 82vw, 56vw";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="intro-title">
      <link
        rel="preload"
        as="image"
        imageSrcSet={portraitSources}
        imageSizes={portraitSizes}
        fetchPriority="high"
      />
      {/* The local variants provide a static srcset without an image optimizer. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="hero-media"
        src={portraitSrc}
        srcSet={portraitSources}
        sizes={portraitSizes}
        width={768}
        height={960}
        fetchPriority="high"
        alt="Portrait of Shivam Deshwal"
      />
      <div className="hero-light" aria-hidden="true" />
      <Container width="wide" className="hero-inner">
        <p className="hero-identity">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </p>
        <h1 id="intro-title">
          <span>Building reliable</span>{" "}
          <span>
            <em>distributed systems.</em>
          </span>
        </h1>
        <div className="hero-details">
          <div>
            <p className="hero-intro">
              I design, build and operate distributed backend systems, with a
              focus on scalability, reliability and production ownership.
            </p>
            <p className="hero-location">
              {profile.location} <span aria-hidden="true">·</span> Open to
              global opportunities
            </p>
          </div>
          <div className="hero-actions">
            <ButtonLink variant="primary" href={profile.resume} download>
              Download résumé
            </ButtonLink>
            <ButtonLink variant="secondary" href="#work">
              Explore work
            </ButtonLink>
          </div>
        </div>
        <div className="hero-end">
          <ul className="hero-technologies" aria-label="Core technologies">
            <li>Java</li>
            <li>Spring Boot</li>
            <li>Kafka</li>
            <li>Azure</li>
          </ul>
          <a className="hero-scroll" href="#work">
            Scroll to work
          </a>
        </div>
      </Container>
      <div className="hero-intro-mark" aria-hidden="true">
        <Monogram />
      </div>
    </section>
  );
}
