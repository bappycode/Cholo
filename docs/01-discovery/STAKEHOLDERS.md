# Stakeholders — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Draft. Confirmed roles are separated from external parties and unresolved authority questions.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`. Stage 1 questions are closed in `OPEN_QUESTIONS.md`.

## Confirmed product roles (`0002`)

| Role | Confirmed responsibilities | Needs to clarify |
| --- | --- | --- |
| Customer | Searches by route/date with intermediate stops hidden, books the full route, chooses multiple seats, pays online at booking (`0002`, `0004`, `0007`, `0010`); no cancellation or refund; automatic cross-operator credit on operator cancellation (`0004`, `0005`); email verification, phone/email identifiers, English-only, in-app/email notifications for confirmed events (`0008`, `0011`) | Seat limits, payment method options, channel-per-event mapping, credit accounting |
| Bus Operator | Self-registers, is verified by Super Admin with registration and identity documents, creates and manages own routes, bus types, seat layouts, and schedules (manual and recurring); may reschedule/cancel trips (`0004`, `0006`) | Passenger-notification duties, visibility of bookings, settlement expectations, effects of listing moderation; Cholo funds cancellation credit (`0009`) |
| Super Admin | Administrative-only role; verifies operators, moderates listings (hide/remove only when no active bookings), and approves fare changes; cannot create operators or book tickets; English-only (`0006`, `0010`, `0011`) | No refunds (`0004`); no credit/settlement override is confirmed. Audit expectations and notification-event coverage for admin are undefined |

## External parties — not product roles

| Party | Relevance | Status |
| --- | --- | --- |
| Payment provider | Customer payments and operator settlements are confirmed platform responsibilities (`0002`) | SSLCommerz selected (`0003`); merchant setup/compliance verification pending before implementation |
| Road transport / licensing authorities | May govern operator legitimacy and route permissions in Bangladesh | Requirements not provided; do not assume specific rules |
| Tax and consumer-protection authorities | May affect commission, ticket pricing display, refunds, and record keeping | Requirements not provided; do not assume specific rules |

## Interaction map — discovery level only

- Customer ↔ marketplace: search, select trip and seat, book, pay, receive ticket, request cancellation/refund. Details unresolved.
- Operator ↔ marketplace: register, submit verification, publish and manage routes/buses/schedules, view bookings, receive settlement. Details unresolved.
- Super Admin ↔ operator: verification decision. Moderation and override details unresolved.
- Platform ↔ payment provider: collection and settlement via SSLCommerz (`0003`); integration not approved and merchant setup/compliance unverified.

## Power and conflict risks

- Operator-owned listings versus admin moderation: moderation is allowed only when no active bookings exist (`0010`), which reduces but does not remove listing-change disputes.
- No refunds or admin credit/settlement overrides are confirmed (`0004`, `0006`); commission is retained on operator cancellation (`0009`).
- Audit expectations for admin moderation remain undefined.

The Stage 1 question set is closed in `OPEN_QUESTIONS.md`; remaining constraints are recorded in `AGENTS.md` and the decision log.
