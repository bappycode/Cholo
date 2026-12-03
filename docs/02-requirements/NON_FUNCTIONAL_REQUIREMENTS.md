# Non-Functional Requirements — Cholo

- **Stage:** 2 — Requirements Engineering. Approved (status recorded 2026-12-01); no implementation authorized.
- **Sources:** `../../AGENTS.md`, `0001`–`0011`.
- **Note:** Numeric targets marked `PROPOSED` are not approved (RQ-23–RQ-26).
- **Classification:** `REC` items are recommendations and are **not mandatory** until approved. An NFR row with a REC reference is conditional, not a gate.
- **Terminology:** *Payment-status verification* confirms success with the provider. *Callback authentication/verification* confirms a callback is genuine; SEC-04 concerns callback authentication (REC-01/RQ-06), not payment-status verification.

## Security (SEC)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| SEC-01 | Role-based access enforcement for all role-scoped actions. | `0002`, `0006` | — |
| SEC-02 | Operator data isolation; cross-operator access denied and recorded. | `0002`, `0006` | RQ-19 |
| SEC-03 | Email verification before sensitive actions. | `0008` | RQ-20 |
| SEC-04 | Payment callbacks authenticated (genuineness confirmed) before reliance on them for state changes. | Stage 2 brief; `0003` | REC-01; RQ-06, RQ-30 |
| SEC-05 | Idempotency for payment callbacks and booking creation. | Stage 2 brief | REC-04; RQ-06 |
| SEC-06 | Encrypted transport for client and provider traffic. | `AGENTS.md` security priority | REC-09 |
| SEC-07 | Defined credential/session/token handling. | `AGENTS.md` | RQ-21, RQ-33 |
| SEC-08 | Retention/access/deletion rules for email and phone (verification documents are no longer collected, `0017`). | `0008` | RQ-22 |
| SEC-09 | Financial actions produce append-only audit entries if REC-03 is approved. | Stage 2 brief; `0009` | REC-03; RQ-05, RQ-11 |

## Performance (PERF)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| PERF-01 | Trip search response target. | Stage 2 brief | RQ-23; PROPOSED 2s p95 |
| PERF-02 | Seat confirmation must be atomic to prevent oversell. | `0004` | REC-06; RQ-01 |
| PERF-03 | Payment callback processing target. | Stage 2 brief | RQ-23; PROPOSED 10s p95 |
| PERF-04 | Recurring schedule generation bounded and predictable. | `0002` | RQ-14 |

## Availability and reliability (AVAIL)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| AVAIL-01 | Monthly availability target. | Stage 2 brief | RQ-24; PROPOSED 99.5% |
| AVAIL-02 | Booking confirmation delivered after payment-status verification confirms success with the provider. | `0003`, `0004` | — |
| AVAIL-03 | A seat is held only while payment is in progress; when the hold ends without confirmed payment the booking is closed and the seat is free (`0019`). Customer message OPEN (RQ-02). | `0004` | RQ-02 |
| AVAIL-04 | If REC-07 is approved, notification failures are logged/retryable without changing the underlying booking or credit state. | `0011` | REC-07; RQ-12 |
| AVAIL-05 | Financial state recoverable from ledger and provider records. | Stage 2 brief | REC-08/REC-11; RQ-16 |

## Scalability (SCAL)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| SCAL-01 | Capacity target for operators, listings, and concurrent searches. | Stage 2 brief | RQ-25 |
| SCAL-02 | Concurrent seat selection must not oversell **only if REC-06 is approved**; otherwise the outcome is OPEN under RQ-01. | `0004` | REC-06; RQ-01 |
| SCAL-03 | Audit storage growth accounted for. | Stage 2 brief | RQ-11 |

## Accessibility and usability (ACC)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| ACC-01 | Responsive web across mobile, tablet, desktop. | `0001` | — |
| ACC-02 | English-only experience with Asia/Dhaka 12-hour display. | `0008`, `0011` | — |
| ACC-03 | Accessibility conformance target. | Stage 2 brief | RQ-26; PROPOSED WCAG 2.1 AA |
| ACC-04 | Clear state labels for unconfirmed vs confirmed seats/bookings. | `0004` | — |

## Maintainability (MNT)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| MNT-01 | Requirements traceability maintained. | `AGENTS.md` | — |
| MNT-02 | Decision references kept canonical. | `AGENTS.md` | — |
| MNT-03 | No duplication of policy text; pointer to decision log. | `AGENTS.md` | — |
| MNT-04 | No application code/schema/API introduced in Stage 2. | Stage 2 brief | — |

## Data integrity (DI)

| ID | Requirement | Source | Open |
| --- | --- | --- | --- |
| DI-01 | At most one confirmed booking per seat/trip. | `0004` | REC-06; RQ-01 |
| DI-02 | Idempotency across callbacks, bookings, credits, payouts. | Stage 2 brief | REC-04; RQ-06 |
| DI-03 | Ledger corrections as new entries, never edits. | Stage 2 brief | REC-05; RQ-05 |
| DI-04 | Commission snapshot immutable with rate/base/amount. | Stage 2 brief; `0003`, `0005` | REC-02; RQ-03 |
| DI-05 | Payable and settlement reconcile with ledger. | Stage 2 brief; `0003` says reconciliation undecided | REC-11; RQ-16 |
| DI-06 | Layout and fare locked after sale; fare changes require operator request with Super Admin approval (`0010`). Layout-change behavior is not defined. | `0010` | RQ-09, RQ-10 |
| DI-07 | Confirmed credit attributes: automatic on operator cancellation, usable with any operator, no expiry, Cholo-funded, commission retained; may be applied toward a ticket price. | `0004`, `0005`, `0009` | Amount/redemption RQ-04; attributes not conditional |
| DI-07-LIABILITY | Proposed liability representation and recognition timing; separate from the confirmed attributes. | Stage 2 brief; accounting unresolved | REC-12; RQ-18, RQ-32 |
| DI-08 | Customer cancellation/refund never granted. | `0004` | — |

`DI-07-LIABILITY` is a derived proposed row paired with confirmed `DI-07`; it does not replace or renumber any existing NFR ID.
