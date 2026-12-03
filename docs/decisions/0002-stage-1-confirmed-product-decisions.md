# Decision 0002 — Stage 1 Confirmed Product Decisions

- **Status:** Confirmed
- **Scope:** Product Discovery inputs supplied by the project owner
- **Source:** Project owner, Stage 1 brief
- **Relationship:** Builds on `0001-initial-confirmed-decisions.md`; does not repeat it.
- **Superseded in part:** The payment-provider fallback item below is resolved by the SSLCommerz decision in `0003-payment-and-financial-decisions.md`.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Roles | Super Admin, Bus Operator, Customer |
| 2 | Operator onboarding | Operators self-register; admin verification is required |
| 3 | Route ownership | Operators create and manage their own routes |
| 4 | Fleet configuration | Operators configure their own bus types and seat layouts |
| 5 | Booking scope | Customers book the full route only; intermediate stop-to-stop bookings are not supported |
| 6 | Schedules | Manual and recurring trip schedules are supported |
| 7 | Revenue | Platform earns a percentage commission from successful bookings |
| 8 | Payments and settlement | Platform handles customer payments and operator settlements, subject to payment-provider eligibility and compliance |

## Explicitly not decided here

- Commission rate, calculation base, and timing of earning.
- Merchant of record, payment timing, refund rules, settlement cycle, payout thresholds, and reconciliation ownership.
- Payment-provider fallback if Stripe eligibility is not available in Bangladesh.
- Verification evidence, listing moderation powers, admin override scope, identity/phone verification method, languages, timezone, notification channels, and regulatory obligations.
- Any detailed business rule not listed above.

These items remain open and are tracked in `../01-discovery/OPEN_QUESTIONS.md`. No implementation is approved for them.
