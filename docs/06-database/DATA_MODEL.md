# Data Model — Cholo Stage 6

- **Stage:** 6 — Database. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 2 `SRS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`; Stage 3 `PERMISSION_MATRIX.md`; Stage 5 `SYSTEM_ARCHITECTURE.md`; decisions `0001`–`0016`.
- **Labels:** see `README.md`. Field names are working names, not API names.

## 1. Conventions (`Proposed`)

| Topic | Convention | Reason |
| --- | --- | --- |
| Time | Stored as UTC dates. Displayed in Asia/Dhaka, 12-hour (`0011`). | One storage standard. |
| Money | Stored as **integer paisa** (1 BDT = 100 paisa), currency BDT only (`0001`, `0016`). | Avoids rounding errors. Confirmed. |
| Ids | MongoDB default ids. References between collections store the referenced id. | Standard. How Better Auth ids map to references is `Unverified` until tested (S6-OQ-06). |
| Ownership | Every operator-owned document carries `operatorId`. | Supports operator isolation (SEC-02, FR-X-09). The API filters every query by it. |
| Timestamps | Every collection has `createdAt` and `updatedAt`. | Support and audit. |
| Deletion | Business records are not deleted; they change status. Retention and deletion of personal data are open (RQ-22). | Auditability, DI-03 spirit. |

## 2. Collections owned by Better Auth (`0012`)

Better Auth keeps four core collections: `user`, `session`, `account`, `verification` (`DATA_MODEL.md` section 6). Cholo does not design their internal fields. Cholo needs one addition on the user: a **role** (customer, operator, super admin). Whether it is stored on `user` through Better Auth's additional fields, or in a separate Cholo collection, and how roles are provisioned, depends on RQ-33 and is `OPEN` (S6-OQ-06).

## 3. Cholo collections

Status key: D = Designed, P = Partial, N = Not designed.

| # | Collection | Purpose | Status |
| --- | --- | --- | --- |
| 1 | `operators` | Operator business profile and verification state | P |
| 2 | ~~`operatorDocuments`~~ | Withdrawn (`0017`): operators submit no documents | — |
| 3 | `routes` | Operator routes (endpoints and hidden stops) | D |
| 4 | `layoutTemplates` | Reusable bus types and seat layouts | P |
| 5 | `fares` | Fare per route and seat type | D |
| 6 | `fareChangeRequests` | Operator-requested, admin-approved fare changes | P |
| 7 | `schedules` | Manual and recurring schedules | P |
| 8 | `trips` | A scheduled departure, searchable | D |
| 9 | `bookings` | A customer's booking of seats on a trip | P |
| 10 | `seatClaims` | One document per held or confirmed seat (integrity mechanism) | D |
| 11 | `payments` | SSLCommerz transactions for bookings | P |
| 12 | `creditEntries` | Customer credit issued and redeemed | P |
| 13 | `settlementRequests` | Operator settlement requests | P |
| 14 | `auditLog` | Platform-created audit entries for administrative actions | P |
| 15 | `notifications` | In-app notifications | P |
| — | tickets | Issuance, content, retrieval | N (RQ-37, RQ-38) |
| — | physical buses and assignment | Bus records, trip assignment | N (RQ-35, RQ-36) |
| — | financial ledger, operator payable, credit liability | Posting and accounting | N (RQ-03, RQ-16, RQ-18, RQ-32) |

## 4. Field design

### 4.1 `operators` (P)
`userId` (Better Auth user), `displayName` (`0017`), `status` (`Unverified`, `Under Review`, `Verified`, `Rejected`; exact labels from SRS 2.1), `submittedAt`, `decidedAt`, `decidedByUserId`. Only the display name is added (`0017`; shown on search results). Other business and contact fields are not defined and are not added. Reapplication, rejection reasons and identity uniqueness are open (RQ-13, RQ-28).

### 4.2 `operatorDocuments` — withdrawn (`0017`)
This collection no longer exists. Operators submit no documents (`0017`), which withdraws the document fields, the 2 MB cap and the evidence viewer. The number is kept so other references stay stable.

### 4.3 `routes` (D)
`operatorId`, `origin`, `destination`, `stops` (ordered intermediate stops; hidden from search, `0007`, `0010`), `listingStatus` (`Created`, `Listed`, `Hidden`, `Removed`; SRS 2.2).

### 4.4 `layoutTemplates` (P)
`operatorId`, `name`, `seatTypes` (one or two entries, `0013`; each has a `key` and a `name`), `seats` (each: `seatId`, `label`, `seatTypeKey`), `lockedAt` (empty until tickets are sold; layout and fare lock, `0010`). Seat positions, decks and blocked cells are not defined (S4-OQ-03); the structure is data-driven and assumes no grid. Who defines seat type names and the lock trigger are open (RQ-09).

### 4.5 `fares` (D)
`operatorId`, `routeId`, `seatTypeKey`, `amountPaisa`, `effectiveFrom`. Fares are fixed per route and seat type (`0007`, `0010`). Which published trips an approved change affects is open (RQ-10).

### 4.6 `fareChangeRequests` (P)
`operatorId`, `routeId`, `seatTypeKey`, `requestedAmountPaisa`, `status`, `requestedAt`, `decidedAt`, `decidedByUserId`. Operator requests, Super Admin approves (`0010`). Status values: `Requested`, `Approved` (`0017`). A rejected or withdrawn state is not defined: no rejection workflow is confirmed.

### 4.7 `schedules` (P)
`operatorId`, `routeId`, `layoutTemplateId`, `kind` (`manual` or `recurring`), `departureTime` and the recurrence data. The recurrence structure and exceptions are open (RQ-14), so only the kind and one-off departure are designed.

### 4.8 `trips` (D)
`operatorId`, `routeId`, `layoutTemplateId`, `scheduleId` (optional), `origin`, `destination` (copied from the route for search), `departAt`, `arriveAt`, `status` (`Scheduled`, `Rescheduled`, `Cancelled`; SRS 2.5), `listingStatus`. A trip references its layout template instead of copying it, because layout and fare lock after sale (`0010`). Effect of reschedule on existing tickets is open (RQ-07).

### 4.9 `bookings` (P)
`customerId`, `tripId`, `operatorId`, `seats` (each: `seatId`, `seatTypeKey`, `farePaisa`), `status` (`Initiated`, `Awaiting Payment`, `Confirmed`, `Closed`; SRS 2.4, `0019`), `fareTotalPaisa`, `creditAppliedPaisa`, `totalChargedPaisa`, `paymentId`, `confirmedAt`, `idempotencyKey` (`0017`), and the **commission snapshot** (`rate`, `basePaisa`, `amountPaisa`, `snapshotAt`) written when payment is confirmed (`0015`). `Closed` means the hold ended without a confirmed payment (`0019`). Other failure states are not defined (RQ-02), so none is added. The commission rate is open (RQ-03). Credit amount basis and remainder are open (RQ-04), so `creditAppliedPaisa` holds whatever Stage 2 later defines.

### 4.10 `seatClaims` (D)
`tripId`, `seatId`, `bookingId`, `state` (`Held`, `Confirmed`), `holdExpiresAt` (for `Held`), `claimedAt`. A claim exists while a seat is held for payment or confirmed (`0019`). See `INTEGRITY_AND_INDEXES.md` section 1.

### 4.11 `payments` (P)
`bookingId`, `provider` (`SSLCommerz`), `transactionId` (the id Cholo sends when creating the session), `providerSessionKey`, `amountPaisa`, `currency`, `status` (provider results are VALID, FAILED, CANCELLED; Cholo's own state names are open), `validatedAt`, `providerResponse` (the validation reply, kept for reconciliation). Callback-handling rules are open (RQ-06). Unique `transactionId` supports REC-04 (`0016`).

### 4.12 `creditEntries` (P)
`customerId`, `kind` (`issued` or `redeemed`), `amountPaisa`, `tripId` (for issued), `bookingId` (for redeemed), `createdAt`. The credit balance shown on the customer dashboard (`0013`) is the sum of issued minus redeemed. Amount basis, partial redemption, remainder, and liability representation are open (RQ-04, RQ-18, RQ-32). Credit never expires and works with any operator (`0004`, `0005`, `0009`), so no expiry or operator field exists. Append-only handling follows REC-05 (`0016`).

### 4.13 `settlementRequests` (P)
`operatorId`, `amountPaisa` (at least 500,000 paisa = BDT 5,000, `0011`), `requestedAt`, `idempotencyKey` (`0017`). Status values, payout failure, duplicates and reconciliation are open (RQ-16, RQ-29).

### 4.14 `auditLog` (P)
`actorUserId`, `actorRole`, `action`, `targetType`, `targetId`, `at`, `details`. Created by the platform, never by a person (PM-F-05); Super Admin is the audited actor (FR-A-06). Retention, access and required fields are open (RQ-11). Append-only treatment of financial actions follows REC-03 (`0016`).

### 4.15 `notifications` (P)
`userId`, `event` (booking confirmed; trip rescheduled or cancelled; credit issued; `0011`), `channel`, `readAt`, `createdAt`. Recipients and channel per event are open (RQ-12). No email retry record exists (`0014`).

## 5. Relationships

```
user ──┬─ operators ──┬─ routes ──┬─ fares ── fareChangeRequests
       │              │           └─ trips ──┬─ bookings ──┬─ payments
       │              │                      │             └─ seatClaims
       │              ├─ layoutTemplates ────┘
       │              ├─ schedules
       │              └─ settlementRequests
       ├─ bookings (as customer) ── creditEntries
       ├─ notifications
       └─ auditLog (as actor)
```

## 6. Sources checked on 2026-12-02

- Better Auth core collections (user, session, account, verification) and extending them with additional fields: https://better-auth.com/docs/concepts/database
- MongoDB unique indexes, including unique partial indexes: https://www.mongodb.com/docs/manual/core/index-unique/
- MongoDB atomicity: single-document writes are atomic and multi-document transactions exist on replica sets: https://www.mongodb.com/docs/manual/core/write-operations-atomicity/

## 7. Requirement trace

| Requirement | Collection |
| --- | --- |
| FR-C-01 search | `trips`, `routes` |
| FR-C-02–04 | `trips`, `bookings`, `seatClaims`, `payments` |
| FR-C-07, `0013` credit | `creditEntries` |
| FR-O-01, FR-A-01 | `operators` |
| FR-O-03–05 | `routes`, `layoutTemplates`, `schedules`, `trips` |
| FR-A-03 | `fares`, `fareChangeRequests` |
| FR-A-06 | `auditLog` |
| FR-O-07 | `settlementRequests` |
| FR-X-04 (`0015`) | commission snapshot on `bookings` |
| FR-X-08 | `notifications` |
