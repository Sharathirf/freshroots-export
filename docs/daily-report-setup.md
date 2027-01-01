# Daily FreshRoots QA and email

## Current coverage and safety

The dedicated configuration is `playwright.daily.config.ts` and only runs `tests/daily`. See [test-cases.md](test-cases.md) for implemented and blocked scenarios. No test suite is complete: checkout, real quotation delivery, authenticated roles, cross-user authorization, live metrics and payment are blocked pending isolated staging, disposable identities, and a documented test-data lifecycle. No automation submits an order, RFQ, payment, phone number, or OTP. The daily suite blocks browser POST/PUT/PATCH/DELETE and has no cleanup hooks. Its tests use synthetic data only and run in fresh browser contexts. Existing legacy tests and their optional cleanup are not run in CI.

Production mode is restricted to known production hostnames and `@prod-smoke` tests. Staging and local mode explicitly reject production hostnames; use a genuinely isolated staging deployment, not a production alias. CI has no application credentials. Do not add production database credentials or real customer information to test fixtures. Failure artifacts can contain page content; restrict repository Actions permissions and retention to seven days, and review artifacts before sharing.

## Local setup

Use Node 24 and `npm ci`, then `npx playwright install chromium firefox webkit`. Run `npm run test:smoke -- --project=chromium` for the local read-only smoke. `npm run test:daily -- --project=chromium` runs local tests, including accessibility. `npm run test:mobile` tests the Pixel/iPhone profiles; `npm run test:ui` opens the Playwright UI. Local tests start a dev server on port 3017 and require the port to be free. The dedicated suite does not run database cleanup. Run a preview after tests:

```sh
REPORT_ENVIRONMENTS=local npm run report:daily
npm run email:dry-run
```

Open `qa-results/report/email-preview.html`. A missing results file produces FAIL, never PASS. A GitHub run links to its access-controlled run and artifacts; reports are not public web pages. Allure needs Java on the runner and `npm run allure:generate` generates the local report; `npm run report` opens Playwright HTML.

To run read-only production checks deliberately:

```sh
QA_ENV=production PRODUCTION_URL=https://freshrootsexport.com npm run test:daily -- --grep @prod-smoke --project=chromium
```

For staging set `QA_ENV=staging` and `STAGING_URL` to the isolated staging URL. Never target production via staging or a production alias. Tests only exercise no-submit flows until safe test accounts and API contracts are implemented.

## GitHub setup

1. Push this branch and enable Actions for the repository. GitHub requires the connected authorization to have `workflow` scope for workflow-file pushes. Create repository **variable** `QA_STAGING_URL` with the isolated staging URL. If missing, the daily workflow reports staging as unavailable and fails after the email step.
2. In repository **Secrets and variables → Actions**, add `SMTP_HOST`, `SMTP_PORT` (465 or 587), `SMTP_USER`, `SMTP_PASS`, `REPORT_FROM`, and `REPORT_TO` (comma-separated addresses). Use provider-issued credentials/app password; keep them out of Git and chat. SMTP 465 uses TLS; 587 requires STARTTLS. The `REPORT_FROM` sender must be authorized by the SMTP provider.
3. The schedule `30 2 * * *` runs at 02:30 UTC = 08:00 India time throughout the year. Scheduled GitHub runs can be delayed; the email date records report generation, not a guaranteed 08:00 arrival. Change the cron to adjust the time. Manual workflow dispatch can select environments and suite.
4. Use Actions → Daily FreshRoots QA report → Run workflow, initially on staging after secrets are configured. The email step is `always()` and the job fails after reporting if tests or SMTP fail. Setup failures can prevent generation/sending when dependencies are unavailable, so use GitHub's own workflow-failure notifications as a separate operational safeguard.

The email contains only test IDs, status, environment, duration and run links; it deliberately excludes raw errors, page URLs, screenshots, video, traces, personal information and arbitrary user metrics. The attachment is the test summary CSV. Sensitive failure artifacts remain in GitHub's access-controlled artifact store. No analytics credentials should be added until a privacy-reviewed adapter exists.

## User metrics

`fetch-user-metrics.ts` currently returns **DATA SOURCE NOT CONNECTED**. It does not fabricate counts, comparisons, funnel, search terms, city, revenue, alerts, recent users or CSV metrics. Before implementation, select a read-only source and provide an explicit allowlisted aggregation contract, per-record `AUTO_TEST_` exclusion, privacy review, and scoped credentials. PostHog needs a project ID, a read-only personal/project API credential with query access, and host; GA4 needs property ID and read-only Analytics service-account access; an Admin API needs a HTTPS URL, read-only scoped token and aggregate-only endpoints. These are integration requirements, not currently supported environment variables. Raw recent users and free-text search terms are intentionally not included in email.

## Troubleshooting

- Missing report: check the workflow's test step and `QA_STAGING_URL`; never treat absence of data as zero.
- SMTP failure: confirm authorized sender, app password, network access, port 465/587 and the provider's security settings. No password appears in the generated report.
- Browser unavailable: run the Playwright install command; use the same Playwright package version as the lockfile.
- Timeout: inspect the private Actions artifact. Rerun in staging; do not work around failures by enabling live order/payment tests.
- Regression and E2E: blocked scenarios are tracked in the matrix; no skipped test is presented as a pass.
- The older cleanup command performs broad deletes and is guarded to run only against an explicitly authorized disposable local `freshroots_qa_*` database. Never use it against production, staging with real users, or the default local database.

## Trust hotfix release gate

See [trust-hotfix-release.md](trust-hotfix-release.md). A working production Turnstile secret, matching site key, hostname and staged browser test are required before deployment; otherwise genuine RFQs are blocked.
