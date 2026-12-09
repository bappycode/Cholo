# Decision 0021 — Payment Success Validated with SSLCommerz

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-08. Asked to implement SSLCommerz validation; answers recorded: "Success route only" (scope); "Confirm anyway (sandbox)" (`risk_level` 1); "Yes, store it" (payment record).
- **Relationship:** Replaces the "confirms without validating" constraint of `0020` for `POST /payments/success`. Implements `SEC8-P-06` for the browser return only. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Validation | `POST /payments/success` confirms a booking only after the API calls SSLCommerz Order Validation with the returned `val_id`. The posted form fields are never trusted alone. |
| 2 | Match | The result must be `VALID` and its `tran_id`, `currency_amount` (in paisa) and `currency_type` (`BDT`) must equal the booking. `VALIDATED` (already checked once, because the IPN and the browser both ask) is accepted on the same match; any other answer is not. Changed by `0022`. |
| 3 | Not validated | The booking is not confirmed and the customer goes to `/bookings/fail` (`reason=notConfirmed`). The booking stays `Awaiting Payment` until its hold ends. |
| 4 | Payment record | Every validation check adds one record to `payments` (booking id, `val_id`, status, accepted or not, full SSLCommerz answer) before the booking changes. No unique index and no `paymentId` link on the booking yet. |
| 5 | Risk flag | `risk_level` 1 with `VALID` is confirmed like any other payment. **Sandbox only.** It is stored with the record. |
| 6 | Repeat returns | A return for a booking that is already `Confirmed` changes nothing and shows the success page. |

## Constraints attached

- **IPN:** built in `0022`.
- `risk_level` 1: confirmed, not only in sandbox (`0023`).
- `POST /payments/failed` now asks SSLCommerz first (`0023`).
- Amount mismatch: recorded and logged, nobody notified (`0023`).
- Success after the hold ended: refunded automatically (`0023`).
