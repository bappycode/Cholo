# Validation and Errors — Cholo Stage 7

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 2 `SRS.md` section 4 (VAL-01 to VAL-10), section 6 (FAIL-01 to FAIL-14), `ACCEPTANCE_CRITERIA.md`; `ENDPOINTS.md`; `../06-database/DATA_MODEL.md`; decisions `0006`, `0011`, `0013`, `0014`.
- **Rule:** validation checks only what a requirement states. A limit that no requirement sets (maximum seats, file types, text lengths) is not enforced and is listed as open.

## 1. Validation by endpoint

| Endpoint | Checks | Source | Not checked (open) |
| --- | --- | --- | --- |
| `API-P-01` | `origin`, `destination`, `date` present; `date` is `YYYY-MM-DD`; origin differs from destination. | VAL-01, `0007` | Past dates, date range limit. |
| `API-C-01` | `tripId` exists and is bookable (S7-OQ-06). | FR-C-02 | — |
| `API-C-02` | `tripId` exists; `seatIds` is a non-empty list with no duplicates; every seat belongs to the trip's layout; `Idempotency-Key` present; `applyCredit` is a boolean if present. | VAL-02, FR-C-02, SEC-05 | Maximum seats (RQ-15). Credit amount (RQ-04). Seat already confirmed: `Proposed` courtesy refusal (S7-OQ-03). |
| `API-C-03` | Booking belongs to the caller and is in `Initiated`; every seat is free or its hold has ended (`0019`). | PM-D-04, SRS 2.4 | Retry after failure (RQ-02). |
| `API-S-01`, `API-S-02` | Payment found by `transactionId`; Order Validation result matches the stored transaction, amount and currency. Unknown or already processed: no state change. | SEC-04, SEC-05, `TECH_COMPATIBILITY.md` 5.3 | Method of establishing genuineness (RQ-06, Stage 8). |
| `API-O-01` | Caller is an operator-role user without an operator record; `displayName` is non-empty text. | PM-B-01, `0017` | Duplicate identity (RQ-28). Other registration fields (S7-OQ-15). |
| `API-O-02` | Operator is `Unverified` and has a display name. | VAL-07 | What must be submitted (S7-OQ-15). Reapplication (RQ-13). |
| `API-O-10`, `API-O-13` | `origin` and `destination` present and different; `stops` is an ordered list. | FR-O-03 | Text lengths, stop validity. |
| `API-O-20`, `API-O-23` | One or two seat types, each with a unique key; every seat has a unique `seatId` and refers to an existing seat type; layout fields refused when `lockedAt` is set. | `0013`, DI-06, VAL-02 | Seat type names, decks, berths (S6-OQ-03). Lock trigger (RQ-09). |
| `API-O-30` | Route is own; seat type exists on a layout used by the route; `amountPaisa` is a positive integer; no fare exists yet for this route and seat type. | `0007`, `0010`, `0017` | — |
| `API-O-31` | Route is own; a current fare exists; `requestedAmountPaisa` is a positive integer different from the current fare. | `0010`, VAL-08 | Effective scope (RQ-10). |
| `API-O-40`, `API-O-42` | Route and layout are own; departure time is a valid timestamp. | FR-O-05 | Recurrence and exceptions (RQ-14). |
| `API-O-51` | Trip is own; new time is a valid timestamp; trip is not `Cancelled`. | FR-O-06 | Ticket impact (RQ-07). |
| `API-O-52` | Trip is own; trip is not already `Cancelled`. | FR-O-06 | Credit amount (RQ-04). |
| `API-O-61` | `amountPaisa` is an integer of at least 500,000 (BDT 5,000); `Idempotency-Key` present. | VAL-04, `0011`, FAIL-06 | Maximum, available balance, eligibility (RQ-16, RQ-29). |
| `API-A-02`, `API-A-03` | Operator is `Under Review`. | FR-A-01 | Rejection reason (RQ-13). |
| `API-A-11`, `API-A-12` | `type` is `route` or `trip`; listing has no active bookings. | FR-A-02, VAL-05, FAIL-07 | Definition of active (RQ-08). |
| `API-A-21` | Request exists and is pending. | FR-A-03, VAL-08 | Effective scope (RQ-10). |

## 2. Error format (`Proposed`)

Every error response has the same shape:

```
{
  "error": {
    "code": "SETTLEMENT_BELOW_MINIMUM",
    "message": "The settlement amount is below BDT 5,000.",
    "details": [ { "field": "amountPaisa", "issue": "minimum 500000" } ]
  }
}
```

`code` is a stable uppercase identifier the client can act on. `message` is English text for people. `details` is optional and lists field problems. A message never states a payment outcome, a refund, or a compensation, because none is defined (RQ-01, RQ-02, `0004`). It never contains another operator's data, a booking record (for the Super Admin), a secret, or a stack trace.

## 3. HTTP statuses

| Status | Use |
| --- | --- |
| `200`, `201` | Success, created. |
| `400` | Malformed request (not JSON, missing header). |
| `401` | Not signed in (guest attempting a protected action, PM-A-08). |
| `403` | Signed in with a role that may not call this endpoint, or an operator that is not `Verified`. |
| `404` | Not found, **or** owned by another operator or customer (section 2 of `AUTHORIZATION.md`). |
| `409` | A state or guard prevents the action: locked layout, active bookings, wrong booking state, seat conflict. |
| `422` | The request is well formed but a validation rule failed. |
| `429` | Not defined. No rate limit exists (Stage 8). |
| `500`, `503` | Server error or provider unavailable. States no payment or booking outcome (SCR-X-02). |

## 4. Error codes

| Code | Status | Raised by | Source |
| --- | --- | --- | --- |
| `AUTH_REQUIRED` | 401 | any protected route | SEC-01 |
| `FORBIDDEN_ROLE` | 403 | any role-scoped route | SEC-01 |
| `OPERATOR_NOT_VERIFIED` | 403 | operator routes after onboarding | PM-B-07 |
| `NOT_FOUND` | 404 | any id lookup, including other owners' records | SEC-02 |
| `VALIDATION_FAILED` | 422 | any, with `details` | section 1 |
| `SEAT_NOT_IN_LAYOUT` | 422 | `API-C-02` | VAL-02 |
| `SEAT_UNAVAILABLE` | 409 | `API-C-02` (courtesy), `API-C-03` (required) | `0019` |
| `TRIP_NOT_BOOKABLE` | 409 | `API-C-01`, `API-C-02` | S7-OQ-06 |
| `INVALID_STATE_TRANSITION` | 409 | booking, trip, operator and request transitions | SRS 2.1, 2.4, 2.5 |
| `IDEMPOTENCY_CONFLICT` | 409 | `API-C-02`, `API-O-61` | SEC-05 |
| `LAYOUT_LOCKED` | 409 | `API-O-23` | DI-06 |
| `FARE_EXISTS` | 409 | `API-O-30` | `0010` |
| `LISTING_HAS_ACTIVE_BOOKINGS` | 409 | `API-A-11`, `API-A-12` | FAIL-07, `0010` |
| `SETTLEMENT_BELOW_MINIMUM` | 422 | `API-O-61` | FAIL-06, `0011` |
| `PROVIDER_UNAVAILABLE` | 503 | `API-C-03` | `0003` |

No code exists for payment failure, timeout, late success, duplicate notice or conflicting status. Those outcomes are not defined (RQ-01, RQ-02, RQ-06), so no code is invented for them.

## 5. Provider callbacks

`API-S-01` and `API-S-02` do not use the customer error format. They never reveal why a notice was ignored. Their response codes and the provider's retry behavior are `Unverified` and are decided in Stage 8.
