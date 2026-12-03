# Open Questions — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Complete. Every question below has been answered and recorded in the decision log.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`.

## Status legend

- **Answered** — moved to a decision record in `docs/decisions/`.

## Group 1 — Payments, commission, and settlement

| ID | Question | Resolution |
| --- | --- | --- |
| Q1.1 | Legal merchant of record | Cholo — `0003` |
| Q1.2 | Commission recognition timing | On payment success — `0003` |
| Q1.2b | Commission base | Total charged including taxes/fees — `0005` |
| Q1.3 | Settlement cycle | On request — `0003` |
| Q1.3b | Settlement control | Minimum payout threshold — `0005` |
| Q1.3c | Minimum payout amount | 5,000 BDT — `0011` |
| Q1.4 | Payment fallback | Plan changed to SSLCommerz — `0003` |

## Group 2 — Booking lifecycle, cancellations, and refunds

| ID | Question | Resolution |
| --- | --- | --- |
| Q2.1 | Customer cancellation | Not allowed — `0004` |
| Q2.2 | Refunds | No refunds — `0004` |
| Q2.3 | Seat confirmation | No hold at selection; seats held briefly while paying (`0019`); confirmed on payment success (`0004`) |
| Q2.4 | Operator trip changes | Reschedule and cancel allowed — `0004` |
| Q2.4b | Credit issuance and scope | Automatic, any operator — `0005` |
| Q2.4c | Commission on cancellation | Retained by Cholo — `0009` |
| Q2.4d | Credit lifetime and funding | No expiry, funded by Cholo — `0009` |

## Group 3 — Operator and admin authority

| ID | Question | Resolution |
| --- | --- | --- |
| Q3.1 | Verification evidence | Super Admin decides (`0006`); documents are no longer required (`0017`) |
| Q3.2 | Fleet templates | Reusable, locked after sale — `0006` |
| Q3.2b | Lock scope | Layout + fare — `0010` |
| Q3.3 | Admin powers | Verify and moderate listings; no credit/settlement override — `0006` |
| Q3.3b | Moderation with bookings | Blocked when active bookings exist — `0010` |
| Q3.4 | Admin role scope | Administrative only — `0006` |

## Group 4 — Search, fares, and booking details

| ID | Question | Resolution |
| --- | --- | --- |
| Q4.1 | Search inputs | Route + date — `0007` |
| Q4.1b | Intermediate stops | Hidden in results — `0010` |
| Q4.2 | Seat selection | Multiple, customer-chosen — `0007` |
| Q4.3 | Fare authority | Operator, fixed per route/seat type — `0007` |
| Q4.3b | Fare changes | Operator request with Super Admin approval — `0010` |
| Q4.4 | Payment timing | Online at booking; no offline methods — `0007` |

## Group 5 — Bangladesh-specific requirements

| ID | Question | Resolution |
| --- | --- | --- |
| Q5.1 | Verification and identifiers | Email verification; phone and email identifiers — `0008` |
| Q5.2 | Customer/operator language | English only — `0008` |
| Q5.2b | Admin language | English — `0011` |
| Q5.3 | Timezone and display | Asia/Dhaka, 12-hour — `0008` |
| Q5.4 | Notification channels | In-app and email — `0008` |
| Q5.4b | Notification events | Booking confirmation, operator reschedule/cancel, credit issued — `0011` |
| Q5.5 | Regulatory obligations | None known at this stage — `0008` |

## Remaining non-decisional constraints

These are not open business questions; they are constraints already recorded in `AGENTS.md` and the decision log:

- Payment integration is not implemented; SSLCommerz setup and compliance are unverified.
- Express.js compatibility with Vercel is to be evaluated during architecture planning.
- Commission percentage value and credit accounting/tax treatment are unspecified parameters.
- No additional technologies, application code, schemas, APIs, or implementations are approved.
- Owner-reported "no known regulatory obligations" is not a legal conclusion.

Stage 1 is complete and approved.
