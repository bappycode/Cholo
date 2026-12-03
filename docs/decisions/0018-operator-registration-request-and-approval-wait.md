# Decision 0018 — Registration Request and Waiting for Approval

- **Status:** Confirmed
- **Source:** Project owner, Stage 7 follow-up, 2026-12-02 ("Super admin will see a request, operation needs to wait for super admin approval to be as a operator").
- **Relationship:** Refines `0006` and `0017`. Answers S7-OQ-11 and partly answers S7-OQ-15. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Registration request | When an operator registers, Super Admin sees it as a **request** to review and decide on. |
| 2 | Waiting | An operator cannot operate until Super Admin approves the request. Until then the account stays `Unverified` or `Under Review`, and no selling-related action is available. |

## Constraints attached

- The fields a request contains beyond the display name, and what Super Admin weighs to approve or reject, are not defined (RQ-13, S7-OQ-15).
- What a rejected operator can do, and reapplication, remain open (RQ-13).
- No implementation is approved.
