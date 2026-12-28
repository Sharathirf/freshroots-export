# FreshRoots campaign dashboard

The admin tab `Coconut Campaigns` reports the last 30 days of coconut quotation requests and supplier offers from the FreshRoots database, grouped by the optional source in the form's campaign tag. It also reports buyer and supplier clicks on the mature-coconut landing page's WhatsApp buttons. The dashboard has direct links to Google Ads and Meta Ads Manager and does not call Supermetrics.

Counts include all coconut quotations, not only paid-campaign leads, and include test entries. `unattributed` includes requests without a source tag. A visitor can remove or change a tag, so a source is not independently verified attribution. A WhatsApp button click does not mean a message was sent. Analytics can miss events, including on excluded admin devices. Meta click-to-WhatsApp ads do not pass through the website button and are not counted here.

Ad status, cost, impressions, clicks, WhatsApp conversations, spend limits and ad changes are **not** connected to this dashboard. Use the direct links to manage campaigns and review spend. Platform daily budgets are averages and do not guarantee a cross-platform daily cap.

## Future direct platform reporting

To add live reporting without a subscription to Supermetrics, connect accounts directly using their official APIs and the owner's own app credentials. Do not copy or reuse Supermetrics' credentials. Start with read-only permissions and display the last successful refresh and any errors. The owner must authorize the connections. Store tokens server-side only, never in the repository or browser bundle.

- Google Ads: create or select a Google Cloud project, enable Google Ads API, apply for production access as needed, and authorize an identity with access to customer `1070430278`. Google's access levels and onboarding can change; check the [current official access guide](https://developers.google.com/google-ads/api/docs/api-policy/access-levels).
- Meta: create or select an appropriate Meta app, authorize the ad account and grant the necessary Marketing API permissions. Meta controls app review, access levels and permissions; follow the [official setup guidance](https://developers.facebook.com/docs/business-management-apis/2tier-bm-solution/get-started/).

Only after read-only reporting is tested should campaign edits be considered. Any future write capability needs explicit owner authorization, audit logs, budget guardrails and platform-specific error handling. Website event counts cannot replace platform conversion verification.
