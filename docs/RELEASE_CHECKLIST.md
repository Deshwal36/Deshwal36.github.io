# Initial portfolio release checklist

## Publication authorization

- [x] The four scoped Engineering Impact figures are approved for publication.
- [x] The supplied résumé is approved byte for byte, including its existing
      contact information. The shorter résumé LinkedIn handle does not affect
      release approval.
- [x] The owner authorized use of GitHub Actions as the sole Pages publishing
      source and deployment after successful validation.

## Pre-deployment gates

- Confirm Pages uses GitHub Actions.
- Validate the fast-forward candidate and the production static export.

Review the figures with the displayed attribution.

| Figure                                  | Scope                                                                      |
| --------------------------------------- | -------------------------------------------------------------------------- |
| 150,000+ daily platform transactions    | Wider telecom platform. Shivam designed the archival framework             |
| 100,000+ monthly financial transactions | Billing platform volume. Shivam built invoice and credit-note capabilities |
| 29 backend components                   | Coverage of the deployment reporting Shivam built                          |
| 40+ engineering hours per month         | Reported operational savings from recurring work automated with Rundeck    |

Use the existing workflow after the source is changed.
[GitHub Pages publishing source guidance](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Recommended before release

- Review the Stage F captures, including the public Writing page and
  the mobile chapter and architecture behavior.
- Verify that the website uses the approved public LinkedIn handle.
- Confirm the intended Git author uses a public-safe email, such as the
  GitHub no-reply address. The checkout's current default address is
  different from the portfolio contact address.
- Read the Git diff and candidate file list. Keep local evidence, drafts,
  original assets, generated output, and review captures outside the push.

## Safe to complete after release

- Review measurement definitions for the archival, query, onboarding and
  reconciliation claims before adding exact percentages to the website.
- Review the older résumé and full-size photo revisions already present in
  public Git history. Any redaction or history rewrite is a separate decision.
- Publish the private draft through the existing editorial review process.
- Observe production routes and real-user performance after release, and
  obtain reviewed material for any later TCS or independent-project write-up.

## Deployment and rollback

The current published baseline is
`888637856f4e1389a4f7df6b2e1c2cf8de86054c`. The candidate consolidates
the approved redesign and final QA changes in one commit based on that
revision. The production release is a single fast-forward commit based on that revision.
The deployment workflow and production review record its exact SHA.
[Published baseline workflow run](https://github.com/Deshwal36/Deshwal36.github.io/actions/runs/48491684340)

1. After explicit authorization, select **GitHub Actions** as the Pages
   source and confirm there is no branch-based duplicate. Check that the
   remote `master` still matches the intended base and that the candidate
   contains only reviewed public-source files.
2. Update `master` with the approved candidate by a fast-forward change.
   The pinned workflow uses the configured Node version, runs static build
   and tests, uploads only `out/`, then deploys in the Pages environment.
   The production origin defaults to `https://deshwal36.github.io`.
3. Wait for a successful deployment of the exact approved SHA. Open the
   homepage, direct case study and architecture routes, the sitemap, RSS,
   optimized image assets and résumé. Confirm the draft route returns 404.
4. To roll back, create a revert of the single release commit on current
   `master` and review the revert for unrelated newer changes. After
   authorization, push the revert through the same Actions workflow.
   Verify the public routes against the baseline deployment. Preserve Git
   history and keep GitHub Actions as the sole publishing source.
