# Audit and Data Protection

| ID | Rule | Status |
| --- | --- | --- |
| SEC8-D-01 | Audit log is append-only. Recorded events: sign-in failures and successes, recovery requests, role/approval decisions, listing moderation, fare approvals, settlement requests, booking state changes, payment notices (accepted and rejected), cross-operator denials, mismatch flags. | Proposed |
| SEC8-D-02 | Each entry holds time (UTC, shown Asia/Dhaka), actor id and role, action, target, outcome, request id. Never passwords, tokens, card data or the store password. | Proposed |
| SEC8-D-03 | Raw SSLCommerz notices and validation results are stored with the payment record for reconciliation. | Proposed |
| SEC8-D-04 | Cholo never receives card or mobile-wallet credentials; they are entered on SSLCommerz pages. | Confirmed (`0003`) |
| SEC8-D-05 | Personal data kept: name, email, optional phone (RQ-32), bookings, passenger names if collected. Collect only what a booking needs. | Proposed |
| SEC8-D-06 | Transport: HTTPS only; database access limited to the server; encryption at rest by MongoDB Atlas. | Proposed |
| SEC8-D-07 | Logs must not contain request bodies of sign-in or payment calls. | Proposed |
| SEC8-D-08 | Retention periods, privacy policy, terms and account deletion are not decided. | OPEN (RQ-17, S8-OQ-04) |
