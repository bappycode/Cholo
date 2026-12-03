# Decision 0017 — No Operator Documents, and Stage 7 API Answers

- **Status:** Confirmed
- **Source:** Project owner, Stage 7 Q&A, 2026-12-02 ("Booking status yes. seat map yes, first fare no, stage 6 changes ok", and "I want a change, no need documents requirements").
- **Relationship:** Supersedes the document parts of `0006` (registration and identity evidence), `0013` item 1 (Super Admin views the documents) and `0014` item 3 (documents stored in MongoDB, 2 MB cap). Answers S7-OQ-01, S7-OQ-02, S7-OQ-04 and S7-OQ-07 and approves two other Stage 6 additions. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Operator documents | Operators are **not required to submit documents** (no business-registration or identity documents). Nothing is uploaded, stored or viewed. |
| 2 | Verification | Super Admin still approves or rejects operators, and the labels `Unverified`, `Under Review`, `Verified`, `Rejected` are unchanged (`0006`). |
| 3 | Booking status | A customer may read the status of their own booking: the stored status and seats only. |
| 4 | Seat map | A guest may view a trip's seat availability, read only. Selecting seats, starting a booking and paying need sign-in (`0013`). |
| 5 | First fare | An operator sets the first fare for a route and seat type directly, with no approval. Later fare changes still need an operator request and Super Admin approval (`0010`). |
| 6 | Stage 6 additions | Approved: an operator display name; an idempotency key on bookings and settlement requests; fare-change request status values `Requested` and `Approved`. |

## Constraints attached

- What an operator submits at registration, and what Super Admin reviews to decide, are **not defined** (RQ-13, S7-OQ-15). Only the display name is added.
- Duplicate-identity handling (RQ-28) and reapplication (RQ-13) remain open.
- Retention rules (RQ-22) now cover email and phone only.
- Document storage, file types and the evidence viewer no longer exist in any stage. `0014` otherwise stands (Next.js, Atlas, two Vercel projects, one domain, Express as the only API, no email retry).
- No implementation is approved.
