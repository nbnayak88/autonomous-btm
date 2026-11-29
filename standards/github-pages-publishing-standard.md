# SuccessLabs Academy — GitHub Pages Publishing Standard

Status: Approved operating standard (30 November 2026). Benchmark: [Paperless Architecture Initiative workflow](https://github.com/nbnayak88/paperless-architecture-initiative/blob/main/.github/workflows/pages.yml).

## Scope
All new and revised learning labs, product tours, simulators and public sites. Apply per repository without overwriting existing deployment configurations.

## Required lifecycle
1. Discover repository default branch, Pages source, existing workflows, build output, base path and branding rules. Preserve existing URLs and content.
2. Author accessible responsive pages with explicit index.html or equivalent generated output; use relative links compatible with project Pages base paths.
3. Build on push to the publishing branch and support manual dispatch where Actions-based Pages is configured. For branch-based Pages retain its configured source unless migration is approved.
4. Validate HTML, internal links, assets, navigation, interactive behavior, and sensitive/client terms before publishing. Validate branding and honor time-limited promotional blackouts (BTM through 6 December 2026 IST inclusive).
5. For Actions-based Pages, use least-privilege permissions, configure-pages, upload-pages-artifact and deploy-pages, with concurrency control. Adapt the benchmark build commands to the repository; do not blindly copy Python or CTA injection scripts.
6. Verify deployment run success and public HTTP response, expected page title/content, assets and interactions. A successful commit is not proof of publication. Record failures and remediate before declaring published.
7. Record source path, commit SHA, deployment status, public URL, verification timestamp and outstanding blockers in delivery report. Update learning index only with verified links or explicitly marked pending links.

## Acceptance gate
Source committed; build passed; deployment passed; public URL verified; core interactions tested; existing pages preserved. If any check cannot be performed, report it as pending, not passed.

## Benchmark adaptation
Paperless Architecture Initiative builds from docs/data, checks links/client terms, injects and checks CTA, uploads site artifact and deploys. These controls are reusable; repository-specific scripts and branding policies are not automatically portable.

## Pilot
BTM Process Semantic Views lab: learning/signavio-process-semantic-views/index.html. Source verified; deployment verification outstanding. Do not claim live until confirmed.
