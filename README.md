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
