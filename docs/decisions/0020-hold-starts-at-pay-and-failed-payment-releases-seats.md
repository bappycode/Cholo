# Decision 0020 — Hold Starts at Pay, Failed Payment Releases Seats

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-08. Answers recorded: "when click on the pay button" (hold start); "5 minutes is okay"; "Release right away" (on payment failure); "No, leave init as is" (payment init route), later revised: init takes `{ bookingId }` and the result returns through API routes the owner added.
- **Relationship:** Settles the hold start and length proposed in `0019`. Answers the failure part of RQ-02. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Booking | Clicking **Book** creates the booking as `Initiated` and holds no seats. It opens the payment page. |
| 2 | Hold start | Clicking **Pay** holds the seats and moves the booking to `Awaiting Payment`. |
| 3 | Hold length | **5 minutes.** |
| 4 | Payment success | SSLCommerz sends the customer to the API's `POST /payments/success` with `tran_id` = booking id. The API confirms the booking (seats kept for good) and redirects to the web page `/bookings/success`. If the hold already ended, the booking is not confirmed and the customer goes to `/bookings/fail`. |
| 5 | Payment failure | SSLCommerz sends the customer to `POST /payments/failed` (also used for a cancelled payment). The seats are **released right away**, the booking is `Closed`, and the customer goes to `/bookings/fail` to choose seats again. |
| 6 | Payment start | **Pay** holds the seats, then calls `POST /payments/init` with `{ bookingId }`. The API charges the booking's stored total, uses the booking id as the transaction id, and returns `{ success, url }`; the customer is sent to `url`. |
| 7 | Result pages | `/bookings/success` and `/bookings/fail` show the booking from its stored status. The URL only explains why a booking closed; it cannot make a booking look paid. |

## Constraints attached

- **Sandbox only.** `POST /payments/success` confirms without validating the payment with SSLCommerz, so anyone who knows a held booking's id could confirm it. Before live payments it must use the IPN and Order Validation check required by `0003`, `0004` and `docs/07-api/ENDPOINTS.md` section 7.
- No `payments` record is written yet, and `ipn_url` is not built.
- SSLCommerz requires customer address and phone; Cholo does not collect them, so fixed placeholder values are sent for now.
- What a customer sees when payment succeeds after the hold ended remains RQ-01.
