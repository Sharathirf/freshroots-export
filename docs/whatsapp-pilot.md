# WhatsApp lead pilot preparation

This branch contains only a locally testable conversation state machine. It is not connected to WhatsApp, storage, a dashboard, Meta webhooks, or any customers and must not be presented as an active pilot.

The intended business number is +91 90084 62568. Do not migrate, disconnect, or re-register the number until its existing use and Meta's coexistence support are confirmed. A Page link is not proof of Cloud API access.

Before a live pilot: connect the authorized Meta business app and Cloud API, verify webhooks with Meta's current signing requirements, add persistent and idempotent message processing, enforce a pilot start boundary and the applicable WhatsApp service/template rules, and build a protected pilot-lead store/dashboard. Apply a fail-closed read-only check against existing customers before any outreach; do not update, auto-link or message an existing customer. Establish how today's leads are identified without treating all historical contacts as new. Give the team a human handoff and an opt-out; log delivery failures without repeatedly sending. Define retention and access controls. Confirm the selected number and hosting credentials through the account's secure configuration, not by committing tokens.

Meta Cloud API webhooks are prospective; do not assume historical WhatsApp chats can be retrieved. For leads already received today, use an authorized source that reliably identifies new leads and verifies the customer-service window before any message. Test with synthetic webhook events and a controlled number first. This module does not interpret Kannada, voice notes or image attachments; route those to a person rather than inventing a response.
