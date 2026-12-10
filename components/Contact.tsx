import { profile } from "../data/content";
import { Container } from "./Foundations";

const questions = [
  [
    "What experience do you bring?",
    "My backend engineering experience spans retail supply chain, telecom billing, workforce management and capital markets.",
  ],
  [
    "Where is your technical focus?",
    "Java and Spring Boot services, distributed systems, Kafka workflows, SQL performance and production reliability.",
  ],
  [
    "What roles are you considering?",
    "Senior Backend Engineer, Lead Software Engineer and Staff Software Engineer opportunities.",
  ],
  [
    "Are you open to remote work or relocation?",
    "I’m based in Noida, India and open to international remote work and relocation.",
  ],
] as const;

export function RecruiterFAQ() {
  return (
    <section
      className="editorial-section recruiter-faq"
      id="faq"
      aria-labelledby="faq-title"
    >
      <Container width="wide" className="career-layout">
        <div data-reveal>
          <p className="eyebrow">For recruiters</p>
          <h2 id="faq-title">Frequently asked questions</h2>
        </div>
        <div className="disclosure-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                <span>{question}</span>
                <span className="disclosure-sign" aria-hidden="true" />
              </summary>
              <div className="disclosure-content">
                <p>{answer}</p>
              </div>
            </details>
          ))}
          <details>
            <summary>
              <span>Where can I review your work and résumé?</span>
              <span className="disclosure-sign" aria-hidden="true" />
            </summary>
            <div className="disclosure-content">
              <p>
                See my <a href="/work/">engineering case studies</a> or{" "}
                <a href={profile.resume} download>
                  download my résumé
                </a>
                .
              </p>
            </div>
          </details>
        </div>
      </Container>
    </section>
  );
}

export default function Contact() {
  const links = [
    { label: "Email", text: profile.email, href: `mailto:${profile.email}` },
    { label: "LinkedIn", text: "Connect on LinkedIn", href: profile.linkedin },
    { label: "GitHub", text: "View GitHub profile", href: profile.github },
    {
      label: "Résumé",
      text: "Download résumé",
      href: profile.resume,
      download: true,
    },
  ];

  return (
    <section
      className="editorial-section contact-editorial"
      id="contact"
      aria-labelledby="contact-title"
    >
      <Container width="wide" className="career-layout">
        <div data-reveal>
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title">Let’s talk about backend engineering.</h2>
          <p>Noida, India · Open to global opportunities</p>
        </div>
        <ul className="contact-ledger">
          {links.map(({ label, text, href, download }) => (
            <li key={label}>
              <a href={href} download={download}>
                <span>{label}</span>
                <span>{text}</span>
                <span aria-hidden="true">{download ? "↓" : "↗"}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
