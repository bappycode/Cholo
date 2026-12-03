# Decision 0015 — Atomic Seat Confirmation and Commission Snapshot

- **Status:** Confirmed
- **Source:** Project owner, Stage 6 Q&A, 2026-12-02. The owner was shown four unapproved Stage 2 data-safety recommendations and the commission snapshot (REC-02), and approved two.
- **Relationship:** Approves REC-06 and REC-02 from Stage 2 `OPEN_QUESTIONS.md`. Changes no other decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Seat confirmation (REC-06) | Seat confirmation is **atomic**: a seat has **at most one confirmed booking per trip**, enforced by the database itself (DI-01, PERF-02). |
| 2 | Commission snapshot (REC-02) | When a booking's payment is confirmed, Cholo **saves the commission rate, base and amount on that booking**. Later rate changes never alter it (FR-X-04, DI-04). |

## Not approved in this Q&A

These stay as unapproved Stage 2 recommendations; Stage 6 marks any design that depends on them as conditional:

- REC-01 — authenticate payment callbacks before relying on them.
- REC-03 and REC-05 — append-only financial audit and ledger, corrections as new entries.
- REC-04 — idempotency across callbacks, bookings, credits and payouts.

## Constraints attached

- The commission **rate** and base arithmetic are still open (RQ-03). `0005` fixes the base as the total charged including taxes and fees.
- What happens to a customer whose payment succeeds after the seat is gone is **not decided** (RQ-01, RQ-02). This record guarantees that no seat is confirmed twice; it defines no refund or compensation (`0004`).
- No implementation is approved.
