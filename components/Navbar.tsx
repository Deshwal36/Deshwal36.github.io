import { profile } from "../data/content";
import { Container, Monogram } from "./Foundations";

const navigation = [
  ["Work", "/work/"],
  ["Projects", "/projects/"],
  ["Architecture", "/architecture/"],
  ["Experience", "/experience/"],
  ["Writing", "/blog/"],
  ["About", "/#about"],
  ["Contact", "/#contact"],
] as const;

function NavigationLinks() {
  return navigation.map(([label, href]) => (
    <li key={href}>
      <a href={href}>{label}</a>
    </li>
  ));
}

export default function Navbar() {
  return (
    <header className="site-header" data-site-header>
      <div
        className="scroll-progress"
        aria-hidden="true"
        data-scroll-progress
      />
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Container width="wide" className="header-inner">
        <a className="wordmark" href="/">
          <Monogram />
          <span className="wordmark-name">{profile.name}</span>
        </a>
        <nav className="desktop-navigation" aria-label="Primary">
          <ul>
            <NavigationLinks />
          </ul>
        </nav>
        <div className="header-actions">
          <details className="mobile-navigation" data-mobile-fallback>
            <summary>Menu</summary>
            <nav aria-label="Primary mobile">
              <ul>
                <NavigationLinks />
              </ul>
            </nav>
          </details>
          <button
            type="button"
            className="mobile-menu-trigger"
            aria-controls="mobile-menu"
            aria-expanded="false"
            data-menu-trigger
          >
            Menu
          </button>
          <label className="theme-control" hidden>
            <span className="visually-hidden">Color theme</span>
            <select
              defaultValue="dark"
              aria-label="Color theme"
              data-theme-picker
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
      </Container>
      <dialog
        id="mobile-menu"
        className="mobile-menu"
        aria-label="Site menu"
        data-mobile-menu
      >
        <div className="mobile-menu-bar">
          <a className="wordmark" href="/">
            <Monogram />
            <span className="visually-hidden">{profile.name}</span>
          </a>
          <form method="dialog">
            <button type="submit" autoFocus>
              Close menu
            </button>
          </form>
        </div>
        <nav aria-label="Primary mobile">
          <ul>
            <NavigationLinks />
          </ul>
        </nav>
      </dialog>
    </header>
  );
}
