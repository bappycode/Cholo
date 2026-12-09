# Decision 0022 — IPN Validation and Safe Double Confirmation

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-09: "complete the payment structure and implement the ipn validation".
- **Relationship:** Builds the IPN left open by `0020` and `0021`. Changes row 2 of `0021` (`VALIDATED` accepted). Implements `SEC8-P-06` and `SEC8-P-09` for success notices. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | IPN route | `POST /api/v1/payments/ipn` receives SSLCommerz's server-to-server notice. `ipn_url` sent at payment start is `SERVER_HOST_URL` + that path. No session; trust comes only from Order Validation. |
| 2 | One rule for both | The browser return (`/payments/success`) and the IPN run the same steps: find the booking by `tran_id`; already `Confirmed` → no change; validate `val_id` (`0021`); confirm. |
| 3 | `VALIDATED` | Accepted when `tran_id`, amount and currency match, because the second of the two notices always gets `VALIDATED` from SSLCommerz. |
| 4 | Double confirmation | Confirmation is one atomic update (`Awaiting Payment` and hold not ended → `Confirmed`). When the IPN and the browser arrive together, only one changes the booking; the other sees `Confirmed` and changes nothing. Seats are marked sold only by the one that won. |
| 5 | IPN answers | `200` with `{ received, result }` when handled (`confirmed`, `refunded`, `notConfirmed`); `200` without action for a notice whose `status` is not `VALID`; `500` on an internal error so SSLCommerz may retry. |
| 6 | Late IPN | A valid payment after the hold ended is refunded (`0023`). |

## Constraints attached

- The IPN reaches the API only at a public URL; locally it never arrives. Deployment of Express on Vercel is still open.
- SSLCommerz retry behavior and required response are `Unverified`.
- Confirming and marking seats sold now run in one transaction (`0023`).
- `risk_level` 1, failed-route check, mismatch and late payment: settled in `0023`.
