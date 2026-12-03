# Open Questions — Cholo Stage 7

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). Items still open carry forward; no rule below is decided by this document.**
- **Sources:** `README.md`, `CONVENTIONS.md`, `ENDPOINTS.md`, `AUTHORIZATION.md`, `VALIDATION_AND_ERRORS.md`; Stage 2 `OPEN_QUESTIONS.md`; Stage 6 `OPEN_QUESTIONS.md`.

## 1. API decisions needing the owner

Each row has a proposal. The proposal is Claude's, not a decision. "Blocks" says which stage must not proceed without an answer.

| ID | Question | Why it matters | Proposed (Claude) | Blocks |
| --- | --- | --- | --- | --- |
| S7-OQ-01 | **Resolved (`0017`): yes.** May a customer read the status of their own booking (PM-D-05 is `Not defined`, RQ-02)? | The payment-outcome screen needs it to show `Confirmed`. | Stored status and seats only, own booking only (`API-C-04`). | — |
| S7-OQ-02 | **Resolved (`0017`): guests may view the seat map, read only.** May a guest see the seat map, or must sign-in come before seat selection (PM-A-08, S4-OQ-15)? | Decided whether `API-C-01` is public. | Selecting seats and booking need sign-in. | — |
| S7-OQ-03 | **Resolved (`0019`): enforced at payment start.** A seat held by someone else or confirmed is refused when payment starts; at booking initiation it stays a courtesy check. | — | — | — |
| S7-OQ-04 | **Resolved (`0017`): no approval for the first fare.** Does an operator's **first** fare for a route and seat type need Super Admin approval, or only later changes (`0010`)? | Decided `API-O-30`. | Later changes still need request and approval. | — |
| S7-OQ-05 | What is a "listing" that Super Admin hides or removes: a route, a trip, or both? What happens to a route's trips when it is hidden? | Decides `API-A-10`–`API-A-12`. | Both are listings; hiding a route does not change its trips until the owner says so. | Stage 11 |
| S7-OQ-06 | **Partly resolved (`0017`): operator display name added.** Which trips does search return (hidden, removed, cancelled, already departed)? | Decides search results. | Exclude hidden, removed, cancelled and departed trips. | Stage 11 |
| S7-OQ-07 | **Resolved (`0017`): idempotency key fields added to Stage 6.** Where is an idempotency key stored, and for how long is it honored? | Duration of honoring a key remains open. | Keep it for the life of the record. | Stage 11 |
| S7-OQ-08 | Which route fields may an operator change after trips have bookings? | Only layout and fare are confirmed locked (`0010`). | No answer proposed. | Stage 11 |
| S7-OQ-09 | After a failed or cancelled payment, may a customer start payment again for the same booking? | Depends on pending-booking closure (RQ-02). | Not proposed. Wait for RQ-02. | Stage 8 |
| S7-OQ-10 | Where is a cross-operator access attempt recorded (FAIL-09, RQ-11)? Platform audit covers administrative actions only. | Confirmed rule says "deny and record". | Decide in Stage 8 with the audit design. | Stage 8 |
| S7-OQ-11 | **Resolved (`0018`): yes.** Must an operator be `Verified` before **any** operator action beyond onboarding? | Decided the `Verified` rule on operator endpoints. | Operator cannot operate until Super Admin approves. | — |
| S7-OQ-12 | What happens when SSLCommerz marks a valid payment as risky (the vendor advises holding it)? | A held payment needs a booking outcome. | Not proposed. Stage 8, with RQ-06 and RQ-30. | Stage 8 |
| S7-OQ-13 | Approve the API conventions: `/api/v1` base path, one error shape, 20/50 page sizes, `404` for another owner's record? | Low-risk technical choices, listed so they are approved on purpose. | Approve with this stage. | Stage 11 |
| S7-OQ-14 | How does a person become an operator-role account before registering (RQ-33)? | `API-O-01` assumes an operator-role session. | Decide with sign-in design. | Stage 11 |
| S7-OQ-15 | **Partly resolved (`0018`): Super Admin sees each registration as a request and the operator waits for approval.** What fields does a request contain beyond the display name, and what does Super Admin weigh to decide? | `API-O-01` and `API-A-02`/`API-A-03` field lists. | Not proposed: business rule (RQ-13). | Stage 11 |

## 2. Changes this stage needs in Stage 6

Stage 6 was amended on 2026-12-02 (`0017`) with the three additions below. They are applied in `../06-database/`.

| Change | Reason | Question |
| --- | --- | --- |
| Idempotency key field and unique index on `bookings` and `settlementRequests` | `API-C-02`, `API-O-61` | S7-OQ-07 |
| Operator display name (`displayName` on `operators`) | Search result card (SCR-C-02) | S7-OQ-06 |
| Fare-change request status values (`Requested`, `Approved`) | `API-A-21` | Stage 6 4.6 |

## 3. Stage 2/3 items that limit the API

| Item | RQ | Effect |
| --- | --- | --- |
| Outcome when payment succeeds after the seat is taken | RQ-01, RQ-02 | `API-S-01`, `API-S-02` and `API-C-04` define no customer outcome beyond `Confirmed`. |
| Pending-booking closure and failure states | RQ-02 | No failure, timeout or closed status and no error code. |
| Callback authentication method, SSLCommerz approval and methods | RQ-06, RQ-30, RQ-31 | Notice handling and the payment start response are partial. |
| Credit amount basis, partial redemption, remainder | RQ-04 | `applyCredit` and trip-cancellation credit have no amount rule. |
| Commission rate | RQ-03 | Snapshot is written but its rate is unknown. |
| Settlement lifecycle | RQ-16, RQ-29 | Submit only; no list, status, approval or payout endpoint. |
| Tickets, buses, operator booking visibility | RQ-37, RQ-38, RQ-35, RQ-36, RQ-40 | No endpoint. |
| Sign-in, recovery, roles | RQ-33, RQ-34, RQ-20, RQ-21 | `API-X-01` is a mount point only. |
| Notifications | RQ-12 | No notification endpoint. |
| Recurring schedules | RQ-14 | Manual schedules only. |
| "Active booking" definition, lock trigger, fare scope | RQ-08, RQ-09, RQ-10 | Guards exist; their conditions are undefined. |
| Reapplication, what Super Admin reviews | RQ-13 | Onboarding is partial. No documents exist (`0017`). |
| Audit access and retention | RQ-11 | No audit endpoint. |

## 4. Approval

Stage 7 is **Approved** (2026-12-02). Its answers are in `0017`; its other proposals are approved as proposals and the items still open carry forward. Stage 8 (security, booking and payments) may begin only after the owner confirms the start.
