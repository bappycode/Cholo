# Business Model — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Draft. Confirmed facts are separated from unresolved financial rules. No financial behavior is finalized or implemented.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`. Stage 1 questions are closed in `OPEN_QUESTIONS.md`.

## Confirmed commercial facts

- The platform earns a **percentage commission from successful bookings**; commission is earned **when payment succeeds** (`0002`, `0003`).
- **Cholo is the legal merchant of record** for ticket transactions (`0003`).
- The **platform handles customer payments and operator settlements** (`0002`); settlement is **on operator request** (`0003`).
- The payment gateway is **SSLCommerz**, replacing the earlier Stripe preference (`0003`).
- **No customer cancellation and no refunds**; seats are confirmed only after payment succeeds (`0004`).
- Operators may **reschedule or cancel** trips after sales; an operator cancellation automatically credits the fare value to the customer's account, usable with any operator, with no expiry and funded by Cholo; commission is retained (`0004`, `0005`, `0009`).
- Commission applies to the **total amount charged including taxes and fees**; on-request settlement has a **5,000 BDT minimum payout** (`0005`, `0011`).
- Operators set **fixed fares per route/seat type**, changed only by operator request with Super Admin approval; customers pay online at booking (`0007`, `0010`).
- Currency is BDT and infrastructure is to be kept simple (`0001`).

## Participants and value exchange

| Participant | Confirmed contribution | Confirmed expectation | Unresolved |
| --- | --- | --- | --- |
| Customer | Pays for a booking through the platform | Books the full route only (`0002`); no cancellation or refund (`0004`) | Payment methods; credit mechanics after operator cancellation |
| Bus Operator | Publishes routes, bus types, seat layouts, and schedules (`0002`); may reschedule/cancel (`0004`) | Receives settlement on request (`0003`) | Thresholds, holds, deductions, passenger-notification duties, credit funding |
| Platform / Super Admin | Is merchant of record and handles collection and settlement (`0002`, `0003`); verifies operators and moderates listings (`0006`) | Earns commission at payment success (`0003`) | Commission rate, credit liability, reconciliation, moderation effects on active bookings |

## Confirmed money-flow shape

1. Customer pays through the platform using the selected gateway (`0002`, `0003`); a seat is confirmed only after payment succeeds (`0004`).
2. Commission is recognized when the payment succeeds (`0003`).
3. Operator settlement happens on request (`0003`).
4. If an operator cancels, fare value is automatically credited to the customer's account for use with any operator, with no expiry and funded by Cholo (`0004`, `0005`, `0009`); commission is retained (`0009`).

This is the confirmed shape only. It does not define payout amounts, credit mechanics, or refund behavior beyond "no refunds".

## Unresolved financial decisions — do not infer

- Commission **rate** (percentage value). The base is confirmed as total charged including taxes/fees (`0005`).
- Who bears gateway fees, chargebacks, and cancellation-related costs.
- Commission **percentage value** (base and timing are confirmed).
- Credit **accounting and tax treatment**; issuance, cross-operator scope, no expiry, and platform funding are confirmed (`0005`, `0009`).
- Which notification channel is used for each confirmed event (`0011`).
- Commission retention on operator cancellation is confirmed (`0009`); no reversal applies.
- SSLCommerz merchant setup and compliance verification before any implementation.

Tracked in `OPEN_QUESTIONS.md`. No integration or financial rule may be built from these gaps.

## Risks to resolve before requirements

- No-refund policy may conflict with applicable consumer-protection expectations; no conclusion is asserted here.
- Account credit is a new liability that requires defined ownership and reconciliation.
- Undefined commission base could make displayed prices and operator statements inconsistent.
- Undefined settlement thresholds could conflict with operator cash-flow expectations.
- Gateway setup and compliance are unverified; payment work remains blocked pending approval.
- Listing moderation is blocked when active bookings exist (`0010`), reducing that disruption risk; audit expectations remain undefined.
- The owner reports no known regulatory obligations at this stage (`0008`); this is not a legal conclusion and must be revisited if obligations emerge.
