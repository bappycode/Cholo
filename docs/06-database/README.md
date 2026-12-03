# Stage 6 — Database Design

- **Stage:** 6 — Database. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** approved Stage 2 requirements (`../02-requirements/`), Stage 3 permissions (`../03-roles-permissions/`), Stage 4 screens (`../04-ui-ux/`), Stage 5 architecture (`../05-architecture/`), decision records `0001`–`0017` (`../decisions/`), and the vendor documentation listed in `DATA_MODEL.md` section 6.
- **Purpose:** define the MongoDB collections, their relationships, the indexes that protect data integrity, and the seat-booking mechanism. This is a design on paper: no schema is created, no code is written, nothing is installed.
- **Not in scope:** API contracts (Stage 7), security and payment rules (Stage 8), migrations, seed data, indexes in a live database.

## Classification

| Label | Meaning |
| --- | --- |
| `Designed` | The structure follows from confirmed decisions and approved rules. |
| `Partial` | Structure is defined, but named fields or values are open. |
| `Not designed` | A requirement gap blocks it. No structure is invented. |
| `Confirmed` | Decided by the owner (`0001`–`0015`). |
| `Proposed` | Claude's technical design choice, approved with this stage. Not a business rule. |
| `Conditional` | Depends on an unapproved recommendation. None remains: REC-01 to REC-06 are all approved (`0015`, `0016`). |
| `OPEN` | Needs an owner decision (see `OPEN_QUESTIONS.md`). |

## Rules for this stage

1. **No business rule is invented.** Where a collection would need an open rule (credit amount basis, settlement lifecycle, tickets, buses), it is marked `Partial` or `Not designed`.
2. **Approved recommendations are built in.** REC-02 and REC-06 (`0015`) and REC-01, REC-03, REC-04, REC-05 (`0016`) are approved. Other Stage 2 recommendations (REC-07 to REC-12) remain unapproved.
3. **Business logic stays out of the database design** except where the database must enforce integrity (one confirmed booking per seat).
4. **No technology is added.** Everything uses MongoDB and the fields Better Auth already manages (`0012`, `0014`).

## Deliverables

| File | Content |
| --- | --- |
| `DATA_MODEL.md` | Collections, fields, relationships and status per collection. |
| `INTEGRITY_AND_INDEXES.md` | Seat-claim mechanism, transaction scope, indexes, state values, failure handling at data level. |
| `OPEN_QUESTIONS.md` | Items that block or limit the data model. |

## Status

Stage 6 is **Approved** (2026-12-02). Open items carry forward (`OPEN_QUESTIONS.md`). Stage 7 may begin only after the owner confirms the start.

## Amendments after approval

- **2026-12-02 — decision `0017`:** `operatorDocuments` is withdrawn (no operator documents). Added `operators.displayName`, `idempotencyKey` on `bookings` and `settlementRequests` (with unique indexes), and fare-change status values `Requested` and `Approved`. No other collection changed.
- **2026-12-02 — decision `0019`:** `seatClaims` gains `state` (`Held`, `Confirmed`) and `holdExpiresAt`; `bookings.status` gains `Closed`. Payment start creates the hold; confirmation turns it `Confirmed`.
