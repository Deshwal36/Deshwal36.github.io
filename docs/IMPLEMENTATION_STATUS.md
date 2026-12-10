# Portfolio V2 implementation status

## Stage B

The Stage A foundation has been implemented locally. It includes the shared
palette and typography, theme selection, responsive layout primitives, fixed
navigation, scroll progress, SD intro and full-bleed hero. Case studies, blog,
RSS, sitemap and the GitHub Pages static-export workflow continue to use the
existing content and routes.

## Review items before Stage C

- Approve the four hero and navigation comparisons, especially the tablet
  layout and mobile fold.
- Supply and approve the landscape portrait and mobile crop. The existing
  approved square photograph is used in the local preview.
- Confirm any impact metrics to feature and how each metric should be scoped.
- Stage C covers the remaining homepage sections after visual approval.

Stage A and Stage B screenshots are held in local review artifacts. The Kafka
article remains a local draft and is excluded from the public build.

## Validation

- Formatting, ESLint, TypeScript and both Next.js static builds passed on
  Node 24.
- Chromium Playwright passed 22 tests on the public export. Four
  article-only tests skipped because there are no published articles.
- Chromium Playwright passed all 26 tests on the private preview, including
  direct article URLs, case-study links, keyboard navigation, theme switching
  and Axe checks.
- Browser captures at 1440 × 900, 1280 × 800, 768 × 1024 and 390 × 844
  showed no horizontal overflow. The native mobile menu opened the blog at
  320 px with JavaScript disabled.
- The public export excluded the draft. The private preview serves it for local
  review with the existing draft safeguards.

## Visual comparison

| Viewport   | Header |    Hero |  Headline | Primary action |
| ---------- | -----: | ------: | --------: | -------------: |
| 1440 × 900 |  82 px |  930 px | 103.68 px |          52 px |
| 1280 × 800 |  82 px |  800 px |  92.16 px |          52 px |
| 768 × 1024 |  82 px | 1024 px |  60.83 px |          52 px |
| 390 × 844  |  70 px |  940 px |  54.60 px |          48 px |

The temporary square portrait crops tightly on tablet and mobile. The existing
headline wraps onto fewer lines than the reference on desktop and mobile.
The cool portrait treatment and SD monogram establish a distinct identity.
The navigation stays limited to available destinations, and the technology
strip uses the available space below the copy without unverified metrics.
The brief SD accent leaves the hero visible from the start.

## Stage C

Stage B was approved. Stage C implements the full editorial homepage, including
the revised portrait hero, philosophy and technology marquees, scroll-driven
professional chapters, personal practice repositories, knowledge hub,
illustrative architecture, eight capability disclosures, verified career and
education, About, recruiter FAQ and contact ledger. The original résumé is
served at its existing URL.

Desktop motion and full-page reading layouts are captured separately. Review
priorities are the colour portrait and crop, the desktop chapter rail, and the
LinkedIn URL discrepancy listed in the content inventory. Architecture
simulation, site search, the résumé graph, the assistant and the photography
gallery remain scheduled for later stages. Stage C stays local.

### Stage C validation

- Formatting, lint, TypeScript and both static exports passed. The public
  Chromium suite passed 28 tests with four draft-only checks skipped. The
  local draft suite passed all 32 tests.
- Browser validation included responsive layouts from 320 px to 1440 px,
  chapter scroll and keyboard focus, marquee pause, reduced motion, native
  disclosures, Axe in both themes, and static routes. No horizontal document
  overflow was observed at the five review widths.
- A byte comparison verified the supplied two-page résumé and the public
  export. The public export contains two derived hero WebPs and excludes the
  source portrait, draft article and reference assets.

#### Homepage benchmark

Five cold Chrome loads per device and stage. Both versions use the local
static server with 40 ms network latency and 5 Mbps download throughput.
The mobile profile uses 4× CPU throttling and a device scale factor of 2.
Payload size is the sum of encoded response bodies on the uncompressed local
server. Measurements are medians.

| Device  | Stage | First contentful paint | Largest contentful paint | Layout shift | Payload |
| ------- | ----- | ---------------------- | ------------------------ | ------------ | ------- |
| Desktop | B     | 232 ms                 | 232 ms                   | 0.002        | 604 KB  |
| Desktop | C     | 296 ms                 | 728 ms                   | 0.000        | 738 KB  |
| Mobile  | B     | 288 ms                 | 288 ms                   | 0.000        | 604 KB  |
| Mobile  | C     | 392 ms                 | 708 ms                   | 0.000        | 738 KB  |

The larger portrait and expanded homepage account for most of the payload
increase. These are local browser measurements.

## Stage D

Stage C is approved as the homepage foundation, including the colour hero.
Stage D refines the hero, the chapter rail, the technical illustrations, the
navigation and the presentation of coding-practice work. It adds
`/work/`, `/architecture/`, `/experience/` and `/projects/`, and updates the
existing case study and writing templates. Static export and the deployment
workflow are retained.

The hero prioritizes the name, professional designation and résumé. Location
and availability sit below the introduction. Profile links remain prominent
in About and Contact. The technical labels remain in the hero, while
employer, domain and outcome evidence is available in the chapters and
experience page.

Review items are the About photograph, canonical LinkedIn URL, and the
measurement context listed in the evidence register. The current About
illustration and LinkedIn link remain pending user input. Stage E features
are listed in the roadmap.

### Stage D validation

- Formatting, lint, TypeScript and both Next.js static exports passed. The
  public suite passed 35 tests with four draft-only checks and one desktop-only
  mobile check skipped. The local private suite passed 39 tests with the same
  desktop-only mobile check skipped.
- Chromium checks covered both themes, keyboard focus, reduced motion, the
  final desktop rail panel, new and preserved routes, canonical URLs, sitemap,
  RSS, résumé downloads and draft isolation. All pages tested at 320 px fit
  without horizontal document overflow.
- The review archive includes the homepage and secondary pages at 1440, 1280,
  768 and 390 px. Desktop comparisons use Stage A captures where available.
  Supplemental reference captures cover the mobile pages and the individual
  technical article.

#### Stage C and D homepage benchmark

Five cold loads per device and stage in the same local Chrome session. Network
conditions were 40 ms latency and 5 Mbps down. The mobile profile used 4× CPU
throttling at 2× device pixel ratio. Payload is the uncompressed local encoded
response size.

| Device  | Stage | First contentful paint | Largest contentful paint | Payload |
| ------- | ----- | ---------------------- | ------------------------ | ------- |
| Desktop | C     | 304 ms                 | 752 ms                   | 738 KB  |
| Desktop | D     | 320 ms                 | 424 ms                   | 696 KB  |
| Mobile  | C     | 384 ms                 | 760 ms                   | 738 KB  |
| Mobile  | D     | 404 ms                 | 420 ms                   | 696 KB  |

The LCP element was the 768 px hero image in both runs. The responsive preload
initiated a single image request. The 768 px asset fell from 92,206 B to
53,026 B, and the 480 px asset fell from 32,390 B to 19,072 B. Browser traces
showed about 15 KB less JavaScript on the home route. Inter continues to use
font swap. The SD intro leaves the hero visible, and the chapter diagrams use
inline SVG without separate image downloads. The modest first-paint increase
remains visible in the local measurements.

## Stage E

Stage E implements the revised engineering-credibility scope. The homepage
adds the selected About portrait, a supported impact ledger, and the focused
archival explorer. The flagship case studies use concise first-person
summaries and retain explicit framing for conceptual recovery examples.

The architecture page documents the outbox option, durable idempotency and
guarded cleanup. There is no browser-side simulation engine. The existing
GitHub Pages workflow and all public URLs are preserved. Search, graph,
assistant and gallery functionality are outside this release plan.

Recruiter refinements add direct paths from the homepage timeline and case
study FAQ to relevant sections. The Experience page gives the cumulative
career context. The résumé and confirmed public link configuration are
preserved.

### Stage E validation

- Formatting, lint, TypeScript, the public static export and the private build
  passed. Playwright passed 41 public checks and 45 private checks. Four
  article tests are private-preview only, and one chapter-rail test is
  desktop-only.
- Browser validation covered Axe in both themes, keyboard radio selection,
  diagram highlights, no-script operation, reduced motion, recruiter links,
  résumé downloads, all flagship cases and responsive widths down to 320 px.
  The last desktop chapter and its case links remain fully reachable.
- At 1440 px the desktop rail travelled 3,290 px horizontally over 2,863 px
  of vertical scroll. The generated exports preserve the route set and
  `.nojekyll`. The public output excluded the draft, original HEIC and
  reference captures.
- The résumé in the public output matches the supplied PDF byte for byte.
  The review includes all three architecture states and dark and light
  homepage screenshots.

#### Stage D and E homepage benchmark

Five cold Chrome loads per stage and device. The same local test profile
uses 40 ms latency and 5 Mbps down. Mobile uses 4× CPU throttling at 2×
device pixel ratio. The table reports fresh medians. Stage D's original
reported LCP was 424 ms desktop and 420 ms mobile.

| Device  | Stage | First contentful paint | Largest contentful paint | Payload |
| ------- | ----- | ---------------------- | ------------------------ | ------- |
| Desktop | D     | 316 ms                 | 412 ms                   | 696 KB  |
| Desktop | E     | 320 ms                 | 416 ms                   | 720 KB  |
| Mobile  | D     | 416 ms                 | 432 ms                   | 696 KB  |
| Mobile  | E     | 448 ms                 | 468 ms                   | 720 KB  |

The same responsive hero image remains the LCP element. The lazy About
portrait did not load during any measured cold start. Native lazy loading
avoided the roughly 16 KB image wrapper cost seen in the first measurement.
The remaining payload increase is primarily static markup for the impact
section and diagram. Layout shift remained effectively zero. The mobile
benchmark showed a 36 ms LCP increase. These are local test results.

## Stage F

Stage F leaves the approved page layouts unchanged. It improves the home
metadata and profile structured data, aligns the social image and favicon
with the approved design, and makes the archival recovery explanation
explicit about guarded deletion of the checked source version. The public
website uses qualitative wording for the archival, query, onboarding, and
reconciliation improvements while their measurement context is reviewed.

The release candidate retains the verified website LinkedIn handle and the
original supplied résumé bytes. The private draft and evidence register are
excluded from the candidate commit and public export. The public Writing
empty state is retained. No remote setting or deployment changed.

### Build and privacy checks

- Formatting, ESLint, TypeScript, public static export and private preview
  build passed. Chromium Playwright passed 41 public and 45 private tests.
  Public checks skip four draft-only tests. One desktop rail check is
  skipped on mobile in both suites.
- The npm runtime dependency audit reported zero advisories. The reachable
  repository history scan covered 61 commits and 348 text blobs. Targeted
  searches found no high-confidence credential signatures or private source
  files. This scan cannot establish that every historical file is safe.
- Two previously committed résumé versions contain phone-like contact
  information. Two historical full-size photos retain EXIF. No GPS metadata
  was detected in the checked photos. The three current hero and About WebPs
  contain no GPS or EXIF metadata.
- The PDF downloaded from the candidate matches the latest supplied résumé.
  Publication requires review of the exact PDF's contact, client and
  quantitative details. Its shorter LinkedIn handle remains unconfirmed.
- The current GitHub Pages baseline is `8886378`. GitHub reports legacy
  branch publishing alongside a successful custom Actions deployment. The
  release checklist records the source selection, authorization and rollback
  procedure.

### Stage E and F homepage benchmark

Five cold Chrome loads per device and build. Both use the local static server
with 40 ms latency and 5 Mbps download. Mobile uses 4× CPU slowdown and a
device scale factor of 2. Figures are local medians. Stage E's prior
reported LCP was 416 ms desktop and 468 ms mobile.

| Device  | Stage | First contentful paint | Largest contentful paint | Response payload |
| ------- | ----- | ---------------------- | ------------------------ | ---------------- |
| Desktop | E     | 324 ms                 | 416 ms                   | 720 KB           |
| Desktop | F     | 328 ms                 | 424 ms                   | 721 KB           |
| Mobile  | E     | 444 ms                 | 452 ms                   | 720 KB           |
| Mobile  | F     | 452 ms                 | 464 ms                   | 721 KB           |

The portrait remained the LCP element during both runs. The About image was
absent from the cold-load requests and layout shift remained effectively
zero. These measurements are a targeted local browser benchmark.

### Full browser and SEO audit

The supplemental Chrome sweep visited all 12 canonical pages at 1440 × 900,
1280 × 800, 768 × 1024, 390 × 844 and 320 × 650. It verified 89 distinct
internal destinations including fragments. Forty-eight Axe scans covered
all pages in Dark and Light at desktop and mobile with zero violations.
System mode followed the OS setting and persisted after reload. The two
journeys exercised the résumé and contact path, and the case-study,
architecture and project path. A touch check also reached the recovery view
through the mobile navigation. Automated semantics checks supplemented the
keyboard and reduced-motion tests.

The browser verified titles, descriptions, canonical and Open Graph URLs,
the share asset, RSS discovery on the homepage and Writing page, and the
homepage profile schema. Sitemap and RSS exclude the private draft. The
public export has 99 files and retains direct static route files, asset URLs
and the Pages marker. The share image and favicon use the current SD brand.

GitHub's API confirmed both public practice repositories. The email matches
the supplied résumé. The mail link was verified without sending a message.
LinkedIn declined the direct automated request. The site uses the
previously verified indexed profile. A live assistive-technology session
and production Core Web Vitals are outside the measured evidence.
