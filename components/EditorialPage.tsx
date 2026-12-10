import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "../data/content";
import { Container } from "./Foundations";
import "../app/editorial.css";

export function editorialMetadata(
  title: string,
  description: string,
  url: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${profile.name}`,
      description,
      url,
      type: "website",
      images: ["/social-preview.png"],
    },
  };
}

export function EditorialIntro({
  label,
  title,
  description,
  parent,
  children,
  facts,
}: {
  label: string;
  title: string;
  description: string;
  parent?: { label: string; href: string };
  children?: ReactNode;
  facts?: readonly { label: string; value: string }[];
}) {
  return (
    <header className="publication-hero">
      <Container width="wide" className="publication-hero-inner">
        <nav className="publication-crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <a href={parent.href}>{parent.label}</a>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <div className="publication-split">
          <div>
            <p className="eyebrow">{label}</p>
            <h1>{title}</h1>
          </div>
          <div className="publication-summary">
            <p>{description}</p>
            {children}
          </div>
        </div>
        {facts && (
          <dl className="publication-facts">
            {facts.map(({ label: term, value }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </Container>
    </header>
  );
}

export function EditorialBand({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`publication-band ${className}`}>
      <Container width="wide">{children}</Container>
    </div>
  );
}

export function PageContents({
  sections,
  label,
}: {
  sections: readonly (readonly [string, string])[];
  label: string;
}) {
  return (
    <nav className="publication-toc" aria-label={label}>
      <p className="eyebrow">On this page</p>
      <ul>
        {sections.map(([id, title]) => (
          <li key={id}>
            <a href={`#${id}`}>{title}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
