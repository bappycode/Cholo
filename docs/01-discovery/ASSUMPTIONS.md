# Assumptions — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Working assumptions only. Each is unverified unless marked confirmed, and none may be turned into a requirement or implemented without approval.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`. Stage 1 questions are closed in `OPEN_QUESTIONS.md`.

## Why this file exists

Business rules must not be invented or silently assumed (`AGENTS.md`). This file makes every current working assumption visible so it can be confirmed, rejected, or replaced.

## Working assumptions

| ID | Assumption | Basis | Why it matters if wrong |
| --- | --- | --- | --- |
| A3 | Seat layouts represent selectable individual seats, not just capacity counts | Operators configure seat layouts (`0002`); no detail confirmed | Affects booking and availability behavior |
| A5 | A route may contain intermediate stops, but none are bookable separately | Full-route-only rule (`0002`) implies a route can span multiple points | Affects search results, ticket display, and boarding/drop-point handling |
| A8 | Cholo acting as merchant of record with SSLCommerz is permitted and workable in Bangladesh | Merchant role and gateway are confirmed (`0003`), but compliance verification is pending | Could block payment and settlement work |
| A9 | Recurring schedules can be generated without complex exception rules | "Manual and recurring" confirmed (`0002`); detail absent | Affects schedule management complexity |
| A10 | Notifications are needed for events beyond a booking confirmation | Channels are confirmed as in-app and email (`0008`); event list is undefined | Affects which events are designed and tested |

## Confirmed — not assumptions

The items in `0001` through `0011` are confirmed decisions, not assumptions. Link to the decision log instead of restating them here. In particular, verification evidence and Super Admin authority, layout/fare locking after sale, moderation blocked with active bookings, commission timing and base, on-request settlement with a 5,000 BDT minimum, no-refund/no-cancellation rules, automatic cross-operator credit with no expiry funded by Cholo and commission retained, route/date search with hidden intermediate stops, customer-chosen multiple seats, fixed operator fares with approved changes, online payment at booking, email verification with phone/email identifiers, English-only experiences, Asia/Dhaka 12-hour display, in-app/email channels, and the three notification events are confirmed. The commission percentage, credit accounting, and channel-per-event mapping remain unspecified parameters.

## Handling rule

When an assumption is confirmed by the owner, move it to a new decision record in `docs/decisions/` and remove it from this table. When rejected, delete it and record the replacement rule in `OPEN_QUESTIONS.md` or the decision log as appropriate.
