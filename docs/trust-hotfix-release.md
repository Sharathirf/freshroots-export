# Trust hotfix release notes

This change removes the calculated 15% reference price and the derived wholesale estimate; it does not assert that a historical reference price existed. There is no 30-day price ledger yet. Do not restore crossed-out prices or percentage-off claims until actual historical prices and the applicable rules have been verified.

The retail product template and cart describe free courier only for serviceable PIN codes and bulk freight as quoted. The existing pincode endpoint may use an optimistic heuristic, so this wording does not establish actual carrier serviceability. Other site pages and product descriptions may still have legacy shipping, dispatch, certification or 12+/15+ country claims; a complete claims audit remains outstanding.

The static homepage testimonial panel is hidden. Product cards and product headers no longer assert fallback rating counts or verified status. New review submissions are not marked verified and the public reviews GET response excludes phone and email. Historical verification flags have not been audited, and verification should only be added after a server-side order match. Do not claim that existing testimonials are fabricated without evidence.

Product and cart WhatsApp links now use the same number as the existing FreshRoots support header. Confirm this number is monitored before release. The quoted response SLA remains unspecified until operations approves it. The timer is labelled as a cart session, not an inventory reservation.

## Critical deployment gate: quotation protection

The RFQ endpoint now rejects an absent or invalid Turnstile token, a provider failure, and a missing server secret. This is deliberately fail-closed. BEFORE deploying to production, confirm that `TURNSTILE_SECRET_KEY` is present in the actual production environment or integration settings, matches the configured `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and production hostname, and that a real browser challenge succeeds on an isolated staging environment. If the key is missing, mismatched, or Cloudflare is unavailable, quotation submissions will be rejected with a contact alternative. This repository does not provide access to the production Vercel environment, so this gate is unverified. Never commit secrets or submit them in chat.

Test invalid/missing, expired/replayed, literal fallback token, provider errors and valid response with `scripts/qa/test-turnstile.ts`, using an isolated local database only. The unit test mocks Cloudflare; it does not establish a valid production integration. Use Cloudflare's official test credentials in staging for an end-to-end challenge, then verify no customer data was created inadvertently.
