# Decision 0004 — Booking, Cancellation, and Trip-Change Decisions

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to questions Q2.1–Q2.4
- **Relationship:** Builds on `0002` and `0003`; does not change commission recognition at payment success.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Customer cancellation | Customers may **not cancel** bookings. |
| 2 | Refunds | There is **no refund policy**; no cash refunds are issued for cancelled bookings. |
| 3 | Seat confirmation | A seat is **confirmed only after payment succeeds**. There is no seat hold at selection time. |
| 4 | Operator trip changes | Operators may **reschedule and cancel** trips after tickets have been sold. |
| 5 | Operator cancellation outcome | When an operator cancels, the fare value is **credited to the customer's account** and may be used toward the price of a future ticket. |

## Constraints attached to these decisions

- No customer-initiated cancellation or cash refund is approved.
- The account credit in decision 5 applies to **operator-initiated cancellations**; it does not create a general customer refund right.
- Credit mechanics — issuance, visibility, expiry, scope across operators, transferability, funding, and accounting/tax treatment — are **not decided**.
- The treatment of commission already earned at payment success (`0003`) when an operator cancels is **not decided**.
- No wallet, ledger, notification, or trip-change implementation is approved.

## Risk note

The no-refund stance combined with account credit for operator cancellations creates consumer-protection and reconciliation questions. These are tracked in `OPEN_QUESTIONS.md`. They must not be resolved by inference, and this record does not authorize implementation of the credit behavior.
