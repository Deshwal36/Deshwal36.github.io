# Shivam Deshwal · Engineering portfolio

A static Next.js portfolio for backend architecture, distributed systems and production engineering. [View the portfolio](https://deshwal36.github.io/).

## Develop and verify

Use Node 24 and install the locked dependencies.

```sh
npm ci
npm run dev
```

```sh
npm run lint
npm run format:check
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

Use `npm start` to preview the production export at `http://127.0.0.1:4173`.

## Content and deployment

- `data/content.ts` contains the experience timeline, expertise and public project links.
- `data/case-studies.ts` drives the homepage work section, article routes and sitemap.
- `public/Shivam_Deshwal_Resume.pdf` is the public résumé. Keep source résumés and internal experience notes outside the repository.
- GitHub Actions validates pull requests and builds and uploads `out/` for GitHub Pages on `master`.

## Engineering blog

Keep drafts under the ignored `content/drafts/` directory with `status: draft`.
Use `BLOG_PREVIEW=1 npm run build` to build a private local review, followed by
`npm start`. Open `http://127.0.0.1:4173/blog/`. GitHub Actions disables the
preview, and a standard build reads only published articles.

After editorial approval, move the Markdown file into `content/blog/`, change
its status to `published`, and set `publishedAt` to the release date. Set
`updatedAt` for substantive revisions. Dates use `YYYY-MM-DD`. The kebab-case
`slug` must match the filename and stays stable after release.

Front matter requires `title`, `slug`, `description`, `category`, `tags`,
`caseStudies` and `status`. Optional fields include `subtitle`,
`cover: { src, alt, width, height }`, `seo: { title, description }`, and
`repositories` (a list of `{ name, url }` entries for supporting GitHub
repositories). Cover files live under `public/`. Use case-study slugs from
`data/case-studies.ts`. Start the Markdown body with level 2 headings or prose.
Use a `flow` or `sequence` fence for a diagram, with a caption on the first
line. For a sequence, use `Sender -> Receiver | Message` on each subsequent
line. For a callout, start a blockquote with `[!NOTE]` or `[!IMPORTANT]`.

### Publishing and distribution

`SITE_URL` accepts an HTTPS origin and defaults to the GitHub Pages domain.
Set it consistently in build and validation environments. The setting controls
canonical URLs, Open Graph, RSS, the sitemap and robots.txt.

After verifying the public article URL, link to it from the GitHub profile
README, related project READMEs and LinkedIn. When mirroring the full article
on Medium or DEV, set its canonical URL to the original portfolio article.
Use a short takeaway or excerpt with the original link for LinkedIn. Keep
supporting examples in public repositories only when they are independently
developed and ready to share.
