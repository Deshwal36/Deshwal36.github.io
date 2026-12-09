import { profile } from "../data/content";

const navigation = [
  ["Work", "/#work"],
  ["Blog", "/blog/"],
  ["Experience", "/#experience"],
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
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <div className="shell header-inner">
        <a className="wordmark" href="/">
          <span className="monogram" aria-hidden="true">
            SD
          </span>
          <span>{profile.name}</span>
        </a>
        <nav className="desktop-navigation" aria-label="Primary">
          <ul>
            <NavigationLinks />
          </ul>
        </nav>
        <div className="header-actions">
          <details className="mobile-navigation" data-mobile-navigation>
            <summary>Menu</summary>
            <nav aria-label="Primary mobile">
              <ul>
                <NavigationLinks />
              </ul>
            </nav>
          </details>
          <label className="theme-control" data-theme-control hidden>
            <span className="visually-hidden">Color theme</span>
            <select
              defaultValue="system"
              aria-label="Color theme"
              data-theme-picker
            >
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
      </div>
    </header>
  );
}
