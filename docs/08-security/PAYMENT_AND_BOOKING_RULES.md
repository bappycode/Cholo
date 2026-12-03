# Payment and Booking Rules

Vendor facts (SSLCommerz docs, checked 2026-12-02): IPN is an HTTP POST to a listener; the docs define no required response and no retry behavior; Order Validation is a GET with `val_id`, `store_id`, `store_passwd` returning VALID, VALIDATED (already validated) or INVALID_TRANSACTION; Transaction Query by `tran_id` returns VALID, VALIDATED, PENDING or FAILED; TLS 1.2+ only. Behavior not in the docs is `Unverified`.

## Booking and hold lifecycle

| ID | Rule | Status |
| --- | --- | --- |
| SEC8-P-01 | Selecting seats and creating a booking (API-C-02) hold nothing. Booking is `Initiated`. | Confirmed (`0004`) |
| SEC8-P-02 | Payment start (API-C-03) in one transaction: confirm trip is open and unstarted, create a `Held` claim per seat (taking over any expired hold), set booking `Awaiting Payment`, store `tran_id` and `holdExpiresAt`. If any seat is held by someone else or confirmed, nothing is held and the call returns `SEAT_UNAVAILABLE`. | Confirmed (`0019`) / design Proposed |
| SEC8-P-03 | Hold length is a setting, default 5 minutes (owner range 2–5). A customer may have at most one active hold (proposed), so seats cannot be hoarded. | Confirmed length range; limit Proposed |
| SEC8-P-04 | The hold ends on confirmed payment, failure, cancellation, or `holdExpiresAt`. On any non-confirmed end the claims are released and the booking becomes `Closed`. Expiry is evaluated at read time and by a scheduled sweep (Vercel Cron, subject to plan limits, S5-OQ-07). | Confirmed (`0019`) / sweep Proposed |
| SEC8-P-05 | Seats held by others display as `Unavailable`. | Confirmed |

## Payment notices

| ID | Rule | Status |
| --- | --- | --- |
| SEC8-P-06 | Handling order for any notice (IPN or return): 1) look up the booking by `tran_id`; unknown means no change. 2) If already `Confirmed` or `Closed`, no change, reply success. 3) Call Order Validation with `val_id`; require VALID (or VALIDATED with a stored prior result). 4) Require `tran_id`, amount in paisa and currency BDT to equal the booking. 5) Store the validation result before any state change. 6) Confirm in one transaction. Notice fields and `verify_sign` are never trusted alone. | Proposed |
| SEC8-P-07 | If the server stops after validation but before the database commit, a repeat validation returns VALIDATED; the stored result or Transaction Query by `tran_id` recovers the state. A scheduled reconcile checks `Awaiting Payment` bookings against Transaction Query. | Proposed / Unverified |
| SEC8-P-08 | Confirmation transaction: set claims `Confirmed`, set booking `Confirmed`, write commission snapshot. A claim collision fails the whole transaction. | Confirmed (Stage 6) |
| SEC8-P-09 | Duplicate or repeated notices change nothing (REC-01, REC-04). | Confirmed |
| SEC8-P-10 | Amount or currency mismatch: never confirm; record the event; flag for Super Admin review. | Proposed |
| SEC8-P-11 | Failure or cancel notice: release the hold, set booking `Closed`. A later success notice for a `Closed` booking follows SEC8-P-12. | Proposed |
| SEC8-P-12 | **Success after the hold ended:** if every seat is still free, confirm it normally. If any seat is taken, do not confirm; issue credit for the full paid amount (non-expiring, any operator, funded by Cholo as for operator cancellation), notify the customer. | Proposed — needs owner approval (S8-OQ-01) |
| SEC8-P-13 | `risk_level` 1 with VALID: hold the booking for review rather than confirming. Review process undecided. | OPEN (S7-OQ-12, S8-OQ-03) |
| SEC8-P-14 | Notice endpoint accepts only POST, is exempt from CSRF and sessions, and is safe to call repeatedly. Responds 200 after safe processing, 5xx on internal failure so the vendor may retry (retry behavior Unverified). | Proposed |
| SEC8-P-15 | Store password and store id live only in server environment variables. Sandbox keys only until RQ-30 is resolved. | Confirmed (`0019`) |
| SEC8-P-16 | All amounts are integer paisa (`0016`). | Confirmed |
| SEC8-P-17 | Chargebacks and customer disputes: no rule; with no refunds (`0004`) this stays OPEN (RQ-27). | OPEN |
