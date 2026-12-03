# Decision 0010 — Fleet Locking, Moderation Limits, and Fare Changes

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to Q3.2b, Q3.3b, Q4.1b, and Q4.3b
- **Relationship:** Refines `0006` and `0007`; does not change the full-route-only rule.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Fleet lock scope | Once tickets are sold, the **seat layout and fare** are locked. |
| 2 | Listing moderation | Super Admin **may not hide or remove a listing that has active bookings**. |
| 3 | Intermediate stops | Intermediate stops are **hidden** in search results; only route endpoints are shown. Stop-to-stop booking remains unsupported (`0002`). |
| 4 | Fare changes | Fare changes are made by **operator request with Super Admin approval**. |

## Constraints attached to these decisions

- The exact trigger point for locking beyond "once tickets are sold" is not further defined.
- Whether an approved fare change applies to already-published trips with no sales is not defined.
- Moderation of listings without active bookings is allowed, but audit expectations remain undefined.
- No fleet, moderation, search, or fare implementation is approved.
