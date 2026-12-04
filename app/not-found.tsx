export default function NotFound() {
  return (
    <main
      className="shell article-shell article-intro"
      id="main-content"
      tabIndex={-1}
    >
      <h1>Page not found</h1>
      <p className="article-summary">The page may have moved.</p>
      <a className="button button-primary" href="/">
        Back to the portfolio
      </a>
    </main>
  );
}
