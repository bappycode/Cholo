# Threat Model

Assets: customer money and bookings, seat inventory, operator earnings and settlements, accounts, personal data. Attackers: anonymous visitors, malicious customers, malicious operators, forged payment callers, stolen sessions.

| ID | Threat | Control | Status |
| --- | --- | --- | --- |
| SEC8-T-01 | Forged payment notice marks a booking paid | Notice is never trusted. Server calls SSLCommerz Order Validation and matches `tran_id`, amount and currency to the stored booking (PAYMENT `SEC8-P-06`). | Proposed |
| SEC8-T-02 | Customer edits price, seats or total | Server computes totals from stored fares (Stage 5 §3). Request price fields are ignored. | Confirmed |
| SEC8-T-03 | Browser return URL used to fake success | Return pages only show state read from the server; they change nothing (API-S-02). | Confirmed |
| SEC8-T-04 | Same seat sold twice | Unique `(tripId, seatId)` claim plus transaction (Stage 6); hold during payment (`0019`). | Confirmed |
| SEC8-T-05 | Replayed or duplicate notice confirms twice | Confirmation is idempotent; a processed booking changes nothing (REC-01, REC-04). | Confirmed |
| SEC8-T-06 | Double-submit creates two bookings or settlements | `Idempotency-Key` with unique index (`0016`). | Confirmed |
| SEC8-T-07 | Seat hoarding by holding seats without paying | Hold starts only at payment start, ends in minutes, limited per customer (SEC8-P-03). | Proposed |
| SEC8-T-08 | Operator reads or changes another operator's data | Every operator query filtered by the caller's operator id; denials recorded (AUTH `SEC8-A-08`). | Proposed |
| SEC8-T-09 | Customer reads another customer's booking | Booking read requires ownership (API-C-04). | Confirmed |
| SEC8-T-10 | Password guessing, credential stuffing | Rate limits, hashed passwords by Better Auth, verified email (AUTH). | Proposed |
| SEC8-T-11 | Account takeover through recovery link | Single-use, short-lived emailed link; sessions revoked after reset. | Proposed |
| SEC8-T-12 | Fake operator registers and takes money | Operator cannot operate until Super Admin approves (`0018`); settlement is manual (RQ-16). | Confirmed |
| SEC8-T-13 | Secrets leak (store password, auth secret) | Secrets only in server environment variables; never in browser code or logs. | Proposed |
| SEC8-T-14 | Customer risk fraud (stolen card) | `risk_level` 1 treated as hold-and-review, not auto-confirm (S8-OQ-03). | OPEN |
| SEC8-T-15 | Abuse of public endpoints (search, seats) | Per-address rate limits (AUTH `SEC8-A-10`). | Proposed |
| SEC8-T-16 | Injection or malformed input | Input validation at the API edge (Stage 7 VALIDATION_AND_ERRORS); parameters never concatenated into queries. | Confirmed |
