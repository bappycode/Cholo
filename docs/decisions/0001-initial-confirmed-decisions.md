# Decision 0001 — Initial Confirmed Decisions

- **Status:** Confirmed
- **Scope:** Project initialization for Cholo
- **Source:** Project owner
- **Superseded in part:** Decision 7 (Stripe as preferred gateway) is replaced by SSLCommerz in `0003-payment-and-financial-decisions.md`. Historical record retained; do not rely on the Stripe preference.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Product | Cholo |
| 2 | Market | Bangladesh |
| 3 | Currency | BDT |
| 4 | Platform | Responsive web application |
| 5 | Backend | Node.js + Express.js |
| 6 | Database | MongoDB |
| 7 | Payment gateway | Stripe is preferred; merchant eligibility for a Bangladesh-based business is pending verification |
| 8 | Deployment | Vercel |
| 9 | Infrastructure approach | Keep infrastructure simple |

## Constraints attached to these decisions

- Payment integration is not approved for implementation. The gateway choice in this historical record was superseded by SSLCommerz in `0003`; see that record for the current constraint.
- Express.js compatibility with Vercel must be evaluated during architecture planning.
- No additional technologies have been selected.
- No application code, database schemas, or API implementations are approved by this decision record.
- Product requirements beyond the confirmed overview are not defined.

## Notes

This record is the canonical source for the confirmed decisions. Any change must be approved and recorded here before dependent documentation is updated.
