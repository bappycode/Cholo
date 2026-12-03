# Decision 0013 — Verification Evidence Access, Seat Types, Credit Visibility and Purchase Notice, Guest Search

- **Status:** Confirmed
- **Source:** Project owner, Stage 4 Q&A, 2026-12-01 (answers to design questions S4-OQ-06, S4-OQ-03, S4-OQ-05, S4-OQ-08)
- **Relationship:** Refines `0004`, `0005`, `0006`, `0007`, `0009`. Partially resolves RQ-13 (evidence viewing), RQ-04 (balance visibility) and RQ-33 (public search vs sign-in to book). Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Verification evidence | **Super Admin may view the business-registration and identity documents submitted by operators**, in order to decide approval or rejection. |
| 2 | Seat types | A seat layout supports **one or two seat types** (owner: "1, 2 seat types is okay"). |
| 3 | Credit visibility | When an operator cancels a trip after booking and payment, the customer's credit **is shown on the customer's dashboard** and can be used on a next purchase (any operator, no expiry, per `0005`, `0009`). There is still no refund (`0004`). |
| 4 | Purchase notice | The customer is **told about the no-refund rule and the credit-on-operator-cancellation rule while they intend to buy a ticket** (before paying). |
| 5 | Access | **Searching trips is public (no sign-in). Signing in is required to book.** |

## Constraints attached to these decisions

- Evidence: whether operators may view their own submitted documents, accepted file formats, size limits, validation, retention, access and deletion remain open (RQ-13, RQ-22, RQ-11). Rejection reasons and reapplication remain open (RQ-13).
- Seat types: type names, who defines them, and whether layouts may have decks, sleeper berths or blocked cells are not defined. Fares remain fixed per route/seat type (`0007`).
- Credit: amount basis (fare vs total charged), partial redemption, remainder, liability and accounting remain open (RQ-04, RQ-18, RQ-32). Dashboard contents other than the credit balance are not defined; booking-status visibility remains open (RQ-02); ticket issuance and retrieval remain open (RQ-37, RQ-38).
- Purchase notice: exact wording, the step at which it appears, and whether it is legally sufficient remain subject to legal review (RQ-17), which is not resolved by this record.
- Access: the exact step at which sign-in is requested ("intend to book"), the sign-in method, account creation, role provisioning, credential/session handling, recovery and verified-email gating remain open (RQ-33 remainder, RQ-34, RQ-21, RQ-20). A guest cannot book.
- No implementation is approved.
