# Decision 0023 — Late Payment Refund, Checked Failure, Risk and Mismatch

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-09. Answers recorded: late payment "Don't take the payment say Session Expired or ticket holding expired", then "Auto-refund + hold expired" once told SSLCommerz cannot stop a payment after 5 minutes; `risk_level` 1 "Keep confirming"; `/payments/failed` "Ask SSLCommerz first"; amount mismatch "Record and server log only".
- **Relationship:** Settles `SEC8-P-12` (success after the hold ended), `SEC8-P-13` / S7-OQ-12 / S8-OQ-03 (`risk_level` 1), `SEC8-P-10` (mismatch) and the unverified-failure gap of `0021`. Refines `0020` rows 4 and 5. Implements `SEC8-P-08` (confirmation in one transaction). Customer cancellation and refunds (`0004`) are unchanged: this refund is for seats Cholo never gave.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Late payment | A validated payment that cannot be confirmed (hold ended, or booking already closed) is refunded in full automatically through the SSLCommerz Refund API. The seats stay released. The customer sees **"Ticket holding expired"** and that the payment is being refunded. |
| 2 | Refund once | The refund is started once per booking, even when the IPN and the browser both arrive. Its state (`starting`, `requested`, `failed`), SSLCommerz's refund id and answer are kept on the booking (`refund`). `failed` means SSLCommerz refused: refund by hand from the merchant panel; an error is logged. |
| 3 | Failed return | `POST /payments/failed` asks SSLCommerz (Transaction Query by `tran_id`) before releasing. Seats are released right away only when SSLCommerz knows the payment and every attempt is `FAILED`, `CANCELLED`, `UNATTEMPTED` or `EXPIRED`. Otherwise nothing changes and the hold runs out after 5 minutes. |
| 4 | Risk flag | `risk_level` 1 with `VALID` is confirmed like any other payment. No longer limited to sandbox. |
| 5 | Mismatch | A paid result whose `tran_id`, amount or currency does not match is never confirmed; it is stored in `payments` (`valid: false`) and an error is written to the API log. Nobody is notified. |
| 6 | Atomic confirm | Setting the booking `Confirmed` and marking its seats sold happen in one MongoDB transaction. |

## Constraints attached

- SSLCommerz cannot be told to stop accepting payment when Cholo's hold ends, so a late customer is charged and then refunded. How long the refund takes is up to SSLCommerz and the customer's bank (`Unverified`).
- Refund state is not shown to Super Admin yet; check the `refund` field on the booking and the API log.
- The IPN still needs a public API URL (deployment of Express on Vercel is open).
- Payments stay on the sandbox until a business is registered (RQ-30).
