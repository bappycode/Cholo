# Stage 8 — Security, Booking and Payments

- **Stage:** 8 — Security, booking and payments. **Approved (recorded 2026-12-02, owner instruction "approve stage 8"). Items marked `Proposed` are approved as the working design; items marked `OPEN` stay open (`OPEN_QUESTIONS.md`). No implementation authorized.**
- **Sources:** Stages 2–7 (`../02-requirements/` to `../07-api/`), decision records `0001`–`0019` (`../decisions/`), SSLCommerz documentation checked 2026-12-02 (https://developer.sslcommerz.com/doc/v4/).
- **Purpose:** define how Cholo is protected and how a booking becomes confirmed safely: threats, sign-in and access, the seat hold, payment-notice handling, audit records and data protection.
- **Not in scope:** test cases (Stage 9), code (Stage 11), deployment settings (Stage 12), legal text (RQ-17).

## Files

| File | Content |
| --- | --- |
| `THREAT_MODEL.md` | What can go wrong, per area, and the control for each (IDs `SEC8-T-nn`). |
| `AUTH_AND_ACCESS.md` | Sign-in, verification, sessions, roles, rate limits (IDs `SEC8-A-nn`). |
| `PAYMENT_AND_BOOKING_RULES.md` | Seat hold, payment start, notice handling, late and duplicate cases (IDs `SEC8-P-nn`). |
| `AUDIT_AND_DATA_PROTECTION.md` | Audit records, personal data, retention (IDs `SEC8-D-nn`). |
| `OPEN_QUESTIONS.md` | Owner decisions still needed (IDs `S8-OQ-nn`). |

## Classification

| Label | Meaning |
| --- | --- |
| `Confirmed` | Decided by the owner (`0001`–`0019`). |
| `Proposed` | Claude's design choice, offered for approval with this stage. Not a business rule. |
| `Unverified` | Depends on vendor behavior not yet tested in the sandbox. |
| `OPEN` | Needs an owner decision (`OPEN_QUESTIONS.md`). |

## Rules for this stage

1. **No business rule is invented.** Where an outcome needs an owner rule, it is `OPEN` or `Proposed`.
2. **The server decides money and seat state** (Stage 5 section 3). Browser return pages never confirm a booking.
3. **No technology is added.** Better Auth (email and password, Google), MongoDB, SSLCommerz, Resend (`0003`, `0012`, `0014`, `0019`).
4. **Sandbox only** until a business is registered (`0019`, RQ-30). Nothing here authorizes live payments.
5. **Vendor behavior not documented is `Unverified`** and must be tested in the sandbox before Stage 11 relies on it.
