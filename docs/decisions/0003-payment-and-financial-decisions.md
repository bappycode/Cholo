# Decision 0003 — Payment Provider Change and Stage 1 Financial Decisions

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to questions Q1.1–Q1.4
- **Relationship:** Supersedes the Stripe preference in `0001-initial-confirmed-decisions.md` (decision 7). `0002-stage-1-confirmed-product-decisions.md` decision 8 remains in force.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Payment gateway | **SSLCommerz** replaces Stripe. Stripe is no longer the preferred or planned gateway. |
| 2 | Merchant of record | **Cholo (the platform)** is the legal merchant of record for ticket transactions. |
| 3 | Commission recognition | Commission is earned **when payment succeeds**. |
| 4 | Operator settlement cycle | Operators are settled **on request**. |

## Constraints attached to these decisions

- The platform handling customer payments and operator settlements (`0002`) is unchanged by this decision.
- This decision does **not** approve payment integration. Implementation still requires explicit approval.
- SSLCommerz merchant setup, availability, and compliance must be verified before any payment work; no claim of eligibility is made here.
- The commission **rate** and the **amount base** (for example, fare only versus fare plus fees/taxes) are not decided.
- Settlement **thresholds, holds, reserves, and payout timing details** are not decided.
- Refund, cancellation, chargeback, and reconciliation rules are not decided.

## Notes

Historical records are not rewritten. `0001` now carries a pointer to this superseding decision. Update dependent documentation to reflect SSLCommerz as the gateway.
