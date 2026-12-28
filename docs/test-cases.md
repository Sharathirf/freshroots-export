# Daily QA traceability matrix

Only the `tests/daily` suite is scheduled. The legacy suite is not safe to run against shared data and is excluded. BLOCKED means not implemented or unavailable; it is not a passing result. No account, payment, quotation, or production write is performed.

| Test ID | Module | Scenario | Priority | Type | Automated or Blocked | Spec file |
|---|---|---|---|---|---|---|
| SM-01 | Home | Home and catalog load | P0 | Read-only smoke | Automated | tests/daily/smoke/storefront.spec.ts |
| SM-02 | Search | Search coconut | P0 | Read-only smoke | Automated | tests/daily/smoke/storefront.spec.ts |
| SM-03 | Product | Mature coconut product details and visible price | P0 | Read-only smoke | Automated | tests/daily/smoke/storefront.spec.ts |
| SM-04 | Pincode | Invalid pincode rejected | P1 | Read-only API | Automated | tests/daily/smoke/storefront.spec.ts |
| SM-05 | Login | Login dialog opens, no OTP | P0 | Read-only smoke | Automated | tests/daily/smoke/storefront.spec.ts |
| RFQ-01 | Quotation | Buyer and supplier forms and empty-field validation | P0 | UI smoke | Automated, no submit | tests/daily/quotation/form.spec.ts |
| CART-01 | Cart | Add, adjust and remove a locally stored cart item | P0 | Functional | Automated on staging/local, browser state only | tests/daily/retail/cart.spec.ts |
| A11Y-01 | Accessibility | Critical axe violations on home/product/RFQ | P1 | Accessibility | Automated on staging/local | tests/daily/accessibility/pages.spec.ts |
| AUTH-01 | Auth and accounts | Retail, bulk, admin sign-in, wrong OTP, permissions, sessions, reorder | P0 | E2E/security | BLOCKED: dedicated accounts, safe authentication and authorization not configured | — |
| RFQ-02 | Quotation | Real submission, notifications, quote ID, SLA, status, quote to order | P0 | E2E/API | BLOCKED: isolated staging, test recipient and cleanup contract not supplied | — |
| RFQ-03 | Quotation | Multi-SKU basket, BOQ upload, valid/wrong/large files | P1 | Functional | BLOCKED: feature existence not established | — |
| BULK-01 | Bulk | MOQ, quantity boundaries, tier and landed prices, GST, credit | P0 | Functional | BLOCKED: approved pricing rules and test fixture not supplied | — |
| ORD-01 | Checkout | Address, GSTIN, coupons, sandbox payment success/failure and duplicate submission | P0 | E2E | BLOCKED: isolated staging and payment sandbox not supplied; never submit payment | — |
| SEARCH-01 | Discovery | Typos, synonyms, filters, sorting, pagination, substitutes, compare, share | P1 | Functional | BLOCKED: requirements and deterministic catalog fixtures not supplied | — |
| API-01 | APIs | Search, pricing, quote creation/status, authentication | P1 | API | BLOCKED: documented contracts and staging credentials absent | — |
| SECURITY-01 | Security | XSS/SQL-like inputs, cross-user access and negative authorization | P0 | Security | BLOCKED: isolated staging and test identities absent | — |
| TRUST-01–03 | Trust claims | Bulk price, delivery, reservation, testimonials | P0 | Regression | Automated on staging/local | tests/daily/trust/trust-claims.spec.ts |
| SEC-TS-01 | Quotation protection | Missing, invalid, replayed token and provider failure | P0 | Unit | Automated with mocked provider and isolated database | scripts/qa/test-turnstile.ts |
| DATA-01 | User metrics | Aggregate snapshot, prior-day comparisons, funnel and alerts | P1 | Analytics | BLOCKED: authorized read-only metrics source and exclusion contract not connected | scripts/qa/fetch-user-metrics.ts |

A `@prod-smoke` test is limited to home, search, product, invalid pincode validation, and login dialog. Browser-side telemetry is blocked in these tests to avoid production writes.
