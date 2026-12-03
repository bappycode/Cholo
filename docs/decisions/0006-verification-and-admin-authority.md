# Decision 0006 — Operator Verification and Admin Authority

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to questions Q3.1–Q3.4
- **Relationship:** Refines `0002`; does not change operator ownership of routes, bus types, seat layouts, or schedules.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Verification evidence | Operators submit **business registration and identity documents**. |
| 2 | Verification decision | **Super Admin** approves or rejects operator verification. |
| 3 | Fleet configuration | Bus types and seat layouts are **reusable templates**, **locked once tickets are sold**. |
| 4 | Admin powers | Super Admin **verifies operators and moderates listings** (may hide or remove them). No override of cancellation credits or settlements is confirmed. |
| 5 | Admin role scope | Super Admin is **administrative-only**; it may not create operators or book tickets. |

## Constraints attached to these decisions

- Specific document formats, validation criteria, and rejection reasons are not defined.
- What "locked once tickets are sold" covers, and the exact point at which locking begins, are not defined.
- Whether an admin may hide or remove a listing that has active bookings, and what happens to those bookings, is not defined.
- Audit expectations for admin moderation are not defined.
- No verification, moderation, template, or role implementation is approved.

## Risk note

Listing moderation can conflict with operator ownership and sold tickets. This interaction is open in `OPEN_QUESTIONS.md` and must not be resolved by inference.
