import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import { profile } from "../data/content";
import { feedPath } from "../lib/blog";
import { siteUrl } from "../lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.description,
  alternates: { canonical: "/", types: { "application/rss+xml": feedPath } },
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    type: "website",
    images: [
      {
        url: "/social-preview.png",
        width: 1200,
        height: 630,
        alt: `${profile.name}, ${profile.role}`,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

const initializeTheme = `try{const theme=localStorage.getItem("portfolio-color-theme");if(theme==="light"||theme==="dark"||theme==="system")document.documentElement.dataset.theme=theme}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initializeTheme }} />
      </head>
      <body>
        <Navbar />
        {children}
        <footer className="site-footer">
          <div className="shell shell-wide footer-inner">
            <a href="/">{profile.name}</a>
            <p>{profile.location}</p>
            <nav aria-label="Footer">
              <a href="/work/">Work</a>
              <a href="/blog/">Writing</a>
              <a href={profile.github}>GitHub</a>
            </nav>
          </div>
        </footer>
        <script async src="/portfolio.js" />
      </body>
    </html>
  );
}
