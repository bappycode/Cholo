# Open Questions — Cholo Stage 6

- **Stage:** 6 — Database. **Approved (recorded 2026-12-02). Items still open carry forward; no rule below is decided by this document.**
- **Sources:** `DATA_MODEL.md`, `INTEGRITY_AND_INDEXES.md`; Stage 2 `OPEN_QUESTIONS.md`; Stage 5 `OPEN_QUESTIONS.md`.

## 1. Database decisions

| ID | Question | Why it matters | Proposed (Claude) | Blocks |
| --- | --- | --- | --- | --- |
| S6-OQ-01 | **Resolved (`0016`): integer paisa.** Original question: are amounts ever fractions of a taka, or whole BDT only? | Decides whether money is stored in paisa or whole taka. | Integer paisa; holds both. | Stage 7 |
| S6-OQ-02 | **Resolved (`0016`): all four approved.** Original question: are REC-01 (authentic payment notices), REC-03/REC-05 (append-only financial records) and REC-04 (duplicates harmless) approved? Not selected in the Stage 6 Q&A. | Schema supports them, but their behavior is undefined without approval. | Approve before Stage 8. | Stage 8 |
| S6-OQ-03 | Seat type names, who defines them, and whether layouts have decks, sleeper berths or blocked cells. | Layout structure is data-driven but cannot be finalized. | Keep data-driven. | Stage 7 (operator layout API) |
| S6-OQ-04 | What does "tickets sold" mean for locking a layout and fare? | `lockedAt` trigger. | Lock at the first confirmed booking. | Stage 8 (RQ-09) |
| S6-OQ-05 | Is a trip's layout referenced (proposed) or copied at creation? | Layout lock makes reference safe; copy protects against rule changes. | Reference. | Stage 7 |
| S6-OQ-06 | How are roles stored: an added field on Better Auth's user, or a separate Cholo collection? How are Better Auth ids referenced? | Depends on sign-in design (RQ-33) and Better Auth behavior with MongoDB ids (`Unverified`). | Decide with RQ-33. | Stage 7 |

## 2. Stage 2/3 items that limit the data model

| Item | RQ | Effect |
| --- | --- | --- |
| Outcome when payment succeeds after the seat is taken | RQ-01, RQ-02 | Seat uniqueness is guaranteed; the customer outcome is undefined. |
| Booking states for failure, timeout, closure | RQ-02 | No such states stored. |
| Credit amount basis, partial redemption, remainder | RQ-04 | `creditEntries` amounts cannot be finalized. |
| Credit liability, financial ledger, operator payable | RQ-03, RQ-16, RQ-18, RQ-32 | No ledger or payable collection designed. |
| Commission rate | RQ-03 | Snapshot structure designed; rate value unknown. |
| Settlement lifecycle | RQ-16, RQ-29 | Only request and amount designed. |
| Tickets | RQ-37, RQ-38 | Not designed. |
| Physical buses and assignment | RQ-35, RQ-36 | Not designed. |
| Verification reapplication, uniqueness, what Super Admin reviews | RQ-13, RQ-28 | `operators` fields partial; documents withdrawn (`0017`). |
| Recurring schedules and exceptions | RQ-14 | Schedule recurrence not designed. |
| "Active booking" definition | RQ-08 | Index exists; definition missing. |
| Notification recipients and channel per event | RQ-12 | Recipient logic missing. |
| Sign-in and roles | RQ-33, RQ-34 | Role storage open. |

## 3. Approval

Stage 6 is **Approved**. It changes no Stage 0–5 requirement, decision or permission.
