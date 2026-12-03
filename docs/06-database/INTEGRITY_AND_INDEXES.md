# Integrity and Indexes — Cholo Stage 6

- **Stage:** 6 — Database. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** `DATA_MODEL.md`; Stage 2 `SRS.md` (2.3, 2.4, 6), `NON_FUNCTIONAL_REQUIREMENTS.md` (PERF-02, DI-01–DI-08, SEC-02); decisions `0015`, `0016`; Stage 5 `TECH_COMPATIBILITY.md`.

## 1. One confirmed booking per seat (`0015`, REC-06 approved)

**Rule (Confirmed):** a seat on a trip has at most one confirmed booking (DI-01), and confirmation is atomic (PERF-02).

**Mechanism (`Proposed`):** the `seatClaims` collection.

1. A unique index on `(tripId, seatId)` makes a second claim for the same seat impossible. MongoDB documents that a unique compound index allows each combination of values only once (https://www.mongodb.com/docs/manual/core/index-unique/).
2. A claim document exists while a seat is held for payment (`Held`, with `holdExpiresAt`) or confirmed (`Confirmed`). Selecting seats and initiating a booking create no claims, which keeps the rule that selection holds nothing (`0004`, `0019`). A `Held` claim whose time has passed can be taken over by another customer.
3. Starting payment is **one transaction**: create a `Held` claim for each seat, taking over any expired hold; if any seat is taken, the transaction fails and no hold is made. Confirming is **one transaction**: turn the booking's claims `Confirmed` (or create them if the hold expired and the seat is still free), set the booking to `Confirmed` and write the commission snapshot. If a claim collides, the transaction fails and the booking stays unconfirmed.
4. Transactions need a replica set. MongoDB Atlas clusters, including Free clusters, are replica sets (`../05-architecture/TECH_COMPATIBILITY.md` 3.2).
5. A single booking can contain several seats, so the transaction covers more than one document. Multi-document atomicity is a MongoDB transaction feature (https://www.mongodb.com/docs/manual/core/write-operations-atomicity/).

**Why a separate collection:** the uniqueness rule then lives in one index, rather than in application code that could be bypassed or implemented twice.

**Not decided (OPEN):** what the customer experiences when the transaction fails because the seat was taken after they paid. No refund exists (`0004`), so this case has no defined outcome (RQ-01, RQ-02). The database makes double-booking impossible; it cannot decide what happens to the customer whose payment succeeded.

**Alternative considered:** storing seat state as an array on the trip and updating it conditionally. Rejected for now because one trip document would be rewritten by every booking and a multi-seat booking would still need a transaction.

## 2. Operator isolation (SEC-02, FR-X-09)

Every operator-owned collection carries `operatorId` (`routes`, `layoutTemplates`, `fares`, `fareChangeRequests`, `schedules`, `trips`, `bookings`, `settlementRequests`, `operators`). The API adds the operator's id to every query; the database cannot enforce this itself. Cross-operator denial and recording are API/audit behavior (Stage 8). Public listings are visible to customers by design (RQ-19 open for edge cases).

## 3. Locking after sale (DI-06, `0010`)

`layoutTemplates.lockedAt` and the fare in `fares` stop changing once tickets are sold. The trigger and what counts as "sold" are open (RQ-09). The database stores the flag; the rule is enforced in the service layer.

## 4. Status values

Only states named in Stage 2 are stored. Only `Closed` (`0019`) exists for a booking that ended without confirmed payment; no other failure state is defined (RQ-02).

| Entity | Allowed values | Source |
| --- | --- | --- |
| Operator | `Unverified`, `Under Review`, `Verified`, `Rejected` | SRS 2.1 |
| Route / trip listing | `Created`, `Listed`, `Hidden`, `Removed` | SRS 2.2 |
| Trip | `Scheduled`, `Rescheduled`, `Cancelled` | SRS 2.5 |
| Booking | `Initiated`, `Awaiting Payment`, `Confirmed`, `Closed` | SRS 2.4, `0019` |
| Provider result stored on payment | VALID, FAILED, CANCELLED | https://securepay.sslcommerz.com |

## 5. Approved integrity rules (`0016`)

These recommendations are approved. Their behavior (how genuineness is checked, what a customer sees) is designed in Stage 8.

| Item | Schema support | Condition |
| --- | --- | --- |
| Duplicate payment notices harmless | Unique `payments.transactionId` | REC-04, approved (`0016`) |
| Authentic payment notices only | No schema; handled in Stage 8 | REC-01, approved (`0016`) |
| Append-only financial records | No update path for `auditLog` and `creditEntries`; corrections as new entries | REC-03, REC-05, approved (`0016`) |

The handling of a repeated, late or conflicting notice for the customer is still undecided (RQ-01, RQ-02, RQ-06).

## 6. Indexes (`Proposed`)

| Collection | Index | Purpose |
| --- | --- | --- |
| `seatClaims` | unique `(tripId, seatId)` | One confirmed booking per seat |
| `seatClaims` | `(bookingId)` | Find a booking's claims |
| `seatClaims` | `(state, holdExpiresAt)` | Find expired holds (`0019`) |
| `trips` | `(origin, destination, departAt)` | Search by route and date (FR-C-01) |
| `trips` | `(operatorId, departAt)` | Operator trip lists |
| `bookings` | `(customerId, createdAt)` | Customer's bookings |
| `bookings` | `(tripId, status)` | Seats and sales per trip; "active booking" checks (definition RQ-08) |
| `bookings` | `(operatorId, createdAt)` | Operator sales and earnings |
| `bookings` | unique `(customerId, idempotencyKey)` | Duplicate booking guard (`0017`, SEC-05) |
| `settlementRequests` | unique `(operatorId, idempotencyKey)` | Duplicate settlement guard (`0017`, SEC-05) |
| `payments` | unique `(transactionId)` | Find payment by session; duplicate guard (REC-04) |
| `payments` | `(bookingId)` | Booking's payments |
| `creditEntries` | `(customerId, createdAt)` | Dashboard balance |
| `routes`, `layoutTemplates`, `schedules`, `fares` | `(operatorId)` | Isolation lookups |
| `fares` | unique `(routeId, seatTypeKey, effectiveFrom)` | No duplicate fare version |
| `auditLog` | `(targetType, targetId, at)` and `(actorUserId, at)` | Audit lookups (access rules RQ-11) |
| `notifications` | `(userId, readAt, createdAt)` | In-app list |

Better Auth creates its own indexes (`../05-architecture/TECH_COMPATIBILITY.md` 2.2). Cholo does not manage them. The database user must be allowed to create indexes.

## 7. Failure handling at data level

| Scenario | Data-level behavior | Open rule |
| --- | --- | --- |
| Two customers pay for the same seat | One transaction commits; the other fails on the unique index. | Outcome for the loser: RQ-01 |
| Payment succeeds after the seat is claimed | Booking stays unconfirmed. | RQ-01, RQ-02 |
| Transaction aborts midway | No claims, no status change. | None |
| Payment fails, is cancelled, or the hold ends | Booking is never `Confirmed`; its held claims are released and the booking becomes `Closed` (`0019`). | Customer message: RQ-02 |
| Operator cancels a trip with sales | Trip becomes `Cancelled`; credit entries are issued to customers; claims stay as history. | Amount: RQ-04 |

## 8. Not covered here

Backups and recovery (AVAIL-05, RQ-16), data retention periods (RQ-22), capacity sizing (RQ-25), tickets, bus records, settlement posting, credit liability accounting.
