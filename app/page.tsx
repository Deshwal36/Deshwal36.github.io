import Contact, { RecruiterFAQ } from "../components/Contact";
import EngineeringImpact from "../components/EngineeringImpact";
import Experience from "../components/Experience";
import Hero from "../components/Hero";
import {
  About,
  Architecture,
  KnowledgeHub,
  Philosophy,
} from "../components/HomeEditorial";
import Projects from "../components/Projects";
import SelectedSystems from "../components/SelectedSystems";
import Skills from "../components/Skills";
import { profile } from "../data/content";
import { absoluteUrl } from "../lib/site-url";
import "./home.css";

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/"),
  mainEntity: {
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: absoluteUrl("/"),
    sameAs: [profile.linkedin, profile.github],
  },
};

export default function Home() {
  return (
    <main className="editorial-home" id="main-content" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <Philosophy />
      <EngineeringImpact />
      <SelectedSystems />
      <Projects />
      <KnowledgeHub />
      <Architecture />
      <Skills />
      <Experience />
      <About />
      <RecruiterFAQ />
      <Contact />
    </main>
  );
}
