# Endpoint Catalogue — Cholo Stage 7

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 2 `SRS.md`; Stage 3 `PERMISSION_MATRIX.md`; Stage 4 `SCREEN_INVENTORY.md`; Stage 5 `SYSTEM_ARCHITECTURE.md`; Stage 6 `DATA_MODEL.md`, `INTEGRITY_AND_INDEXES.md`; decisions `0001`–`0018`.
- **Reading the tables:** paths are relative to `/api/v1`. `Status` uses the labels in `README.md`. `Blockers` lists what the endpoint must **not** assume. Field names come from `../06-database/DATA_MODEL.md`.

## 1. Public

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-P-01 | `GET /trips/search?origin=&destination=&date=` | Search trips by route and date. No sign-in. | Designed | PM-A-07, PM-C-01, PM-D-01; SCR-C-01, SCR-C-02; FR-C-01, VAL-01 | Returns route **endpoints only**; intermediate stops are never returned (`0010`). Each result: trip id, origin, destination, departure and arrival time, bus type (layout template name), fare per seat type in paisa. No seats-remaining count (S4-OQ-04). Which trips are eligible (past, cancelled, hidden) is `Proposed` (S7-OQ-06). Each result includes the operator's display name (`0017`). |

## 2. Customer

All require a signed-in user with the Customer role, except `API-C-01`, which guests may also call read only (`0017`). A guest receives `401` on every other endpoint here (PM-A-08).

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-C-01 | `GET /trips/{tripId}/seats` | Show the trip's seats as `Available` or `Unavailable`. Unavailable means a seat is held for payment or confirmed (`0019`). No sign-in needed. | Partial | PM-A-07, PM-D-02; SCR-C-03; FR-C-02, ACC-04 | Availability is a snapshot: viewing or selecting a seat holds nothing (`0004`); the hold starts when payment starts (`0019`). Guests view only; selecting seats and booking need sign-in (`0017`). Seat limit RQ-15. Seat types, decks and berths S6-OQ-03. |
| API-C-02 | `POST /bookings` | Initiate a booking: trip, seat ids, optional `applyCredit`. Creates a booking in `Initiated`. Confirms nothing. Needs `Idempotency-Key`. | Partial | PM-D-03, PM-E-02; SCR-C-04; FR-C-03, FR-C-07, AC-08 | The server prices each seat from the stored fare and computes the total. How much credit applies, partial redemption and the remainder are not defined (RQ-04): `applyCredit` is accepted as a request only. Seat limit RQ-15. A courtesy refusal when a chosen seat is already confirmed is `Proposed` (S7-OQ-03). |
| API-C-03 | `POST /bookings/{bookingId}/payment` | Start online payment: hold the seats for a short window (`0019`), create the SSLCommerz session and return where to send the customer. Moves `Initiated` → `Awaiting Payment`. Refused with `SEAT_UNAVAILABLE` if any seat is held by someone else or confirmed. | Partial | PM-D-04; SCR-C-04; FR-C-04 | Merchant approval RQ-30; payment methods RQ-31. Calling again after a failed or cancelled payment is not defined (RQ-02, S7-OQ-09). Only the booking's own customer may call it. |
| API-C-04 | `GET /bookings/{bookingId}` | Read the status of the customer's own booking. | Partial | PM-D-05; SCR-C-05 | Decided (`0017`): return only the stored status (`Initiated`, `Awaiting Payment`, `Confirmed`) and the seats, only to the booking's customer. Failure, timeout and closure states do not exist (RQ-02). No ticket data (RQ-37, RQ-38). |
| API-C-05 | `GET /me/credit` | Return the customer's credit balance in paisa (issued minus redeemed). | Partial | PM-E-01; SCR-C-06; FR-C-07 | Shown on the customer dashboard (`0013`). Amount basis RQ-04. Balance only: no entry list (nothing defines one). |

## 3. Payment provider (SSLCommerz)

These two routes are public by necessity. The browser's return and the provider's notice are **untrusted until the Order Validation call succeeds** (SEC-04, `../05-architecture/TECH_COMPATIBILITY.md` 5.3).

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-S-01 | `POST /payments/sslcommerz/ipn` | Receive the provider's server-to-server payment notice. Runs the confirmation sequence (section 7). | Partial | PM-D-06, PM-D-07 (System-only); FR-X-01, FR-X-02, SEC-04, SEC-05 | Method of establishing a notice is genuine: RQ-06, RQ-30 (Stage 8). Provider response-time limits `Unverified`. The commission rate is unknown (RQ-03), so the snapshot cannot be filled. What happens when the seat is taken, or payment succeeds late: RQ-01, RQ-02 (Stage 8 blocker). |
| API-S-02 | `GET` or `POST /payments/sslcommerz/return/{success\|fail\|cancel}` | Receive the customer's browser coming back from the provider. Runs the same confirmation sequence (it is not proof of payment), then redirects to the web payment-outcome screen. | Partial | PM-D-06 (System-only); SCR-C-05 | Which HTTP method the provider uses for each URL is `Unverified`. Only the `Confirmed` outcome is designed on the screen (SCR-C-05). Redirect targets for fail and cancel are not designed (RQ-02). |

## 4. Bus operator

All require a signed-in user with the Operator role. Except `API-O-01` and `API-O-02`, every operator endpoint also requires the operator to be `Verified`, because no capability before verification is granted (PM-B-07, RQ-13). Every query is filtered by the operator's own id (SEC-02). There is **no delete endpoint** for any resource (PM-C-05).

### 4.1 Onboarding

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-O-01 | `POST /operator/registration` | Create the operator record in `Unverified`, with the operator's display name. | Partial | PM-B-01; SCR-O-01; FR-O-01 | No documents are required (`0017`). How a user becomes an operator-role account is `Not defined` (RQ-33, S7-OQ-14). Other registration fields are not defined and are not accepted (S7-OQ-15). Duplicate identity RQ-28. |
| API-O-02 | `POST /operator/registration/submit` | Submit for review: `Unverified` → `Under Review`. | Partial | PM-B-01; FR-O-01 | What Super Admin reviews is not defined (S7-OQ-15). Reapplication RQ-13. |

`Not designed`: view own verification status (PM-B-02), reapply (PM-B-06).

### 4.2 Routes, layouts, fares, schedules

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-O-10 | `POST /operator/routes` | Create a route: origin, destination, ordered hidden stops. Starts `Created`. | Designed | PM-C-03; SCR-O-03; FR-O-03 | Physical buses are not routes (RQ-35). |
| API-O-11 | `GET /operator/routes` | List own routes. | Designed | PM-C-02; SCR-O-03 | |
| API-O-12 | `GET /operator/routes/{routeId}` | Read one own route. | Designed | PM-C-02 | |
| API-O-13 | `PATCH /operator/routes/{routeId}` | Edit own route fields. | Partial | PM-C-04; FR-O-03 | Which route fields may change once trips have bookings is not defined (S7-OQ-08). Listing status is changed only by moderation, never here. |
| API-O-20 | `POST /operator/layout-templates` | Create a bus type and seat layout: name, one or two seat types, seats. | Partial | PM-C-03; SCR-O-04; FR-O-04 | One or two seat types (`0013`). Seat type names, decks, berths and blocked cells S6-OQ-03 (data-driven; no grid assumed). |
| API-O-21 | `GET /operator/layout-templates` | List own templates. | Designed | PM-C-02 | |
| API-O-22 | `GET /operator/layout-templates/{id}` | Read one own template. | Designed | PM-C-02 | |
| API-O-23 | `PATCH /operator/layout-templates/{id}` | Edit own template. Layout fields are refused once `lockedAt` is set. | Partial | PM-C-04; DI-06; AC-04 | Lock trigger, affected fields and layout-change behavior RQ-09. Only layout and fare are confirmed locked; the template name is not assumed locked. |
| API-O-30 | `POST /operator/routes/{routeId}/fares` | Set the first fare for a seat type on the route, in paisa. | Designed | PM-C-03; FR-O-03; `0007`, `0017` | A first fare is set directly, with no approval (`0017`). **Any later change** goes through `API-O-31`. Refused if a fare already exists for that route and seat type. |
| API-O-31 | `POST /operator/fare-change-requests` | Request a fare change: route, seat type, requested amount. | Partial | PM-C-10; SCR-O-07; AC-19 | Effective scope RQ-10. Operator cannot approve its own request: no such endpoint exists (PM-C-10). |
| API-O-40 | `POST /operator/schedules` | Create a manual schedule; creates its one trip. | Partial | PM-C-03; SCR-O-05; FR-O-05 | Recurring schedules and exceptions `Not designed` (RQ-14). Bus assignment RQ-36. Trip generation from a schedule is `Proposed`. |
| API-O-41 | `GET /operator/schedules` | List own schedules. | Designed | PM-C-02 | |
| API-O-42 | `PATCH /operator/schedules/{id}` | Edit own schedule. | Partial | PM-C-04 | Effect on existing trips and bookings is not defined (RQ-07). |

`Not designed`: fare-request status for the operator (PM-C-12, RQ-10), physical buses and bus assignment (PM-C-06, PM-C-07).

### 4.3 Trips, earnings, settlement

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-O-50 | `GET /operator/trips` | List own trips. | Designed | PM-C-02; SCR-O-06 | No booking data (RQ-40). |
| API-O-51 | `POST /operator/trips/{tripId}/reschedule` | Move a trip to a new time. Trip becomes `Rescheduled`. | Partial | PM-D-08; SCR-O-06; AC-13 | Effect on existing tickets RQ-07. Notification recipients RQ-12. |
| API-O-52 | `POST /operator/trips/{tripId}/cancel` | Cancel a trip. Trip becomes `Cancelled`. For each confirmed booking the platform issues automatic credit and triggers the notification. | Partial | PM-D-09, PM-E-03; SCR-O-06; FR-O-06, AC-14 | **The credit amount is not defined** (RQ-04), so the credit entry cannot be specified. Credit liability RQ-18, RQ-32. No refund (`0004`). Notification recipients RQ-12. |
| API-O-60 | `GET /operator/earnings` | Own earnings summary. | Partial | PM-E-05; SCR-O-08; FR-O-07 | Which figures appear is not specified (S4-OQ-07). No commission snapshot, payable, reconciliation or financial audit data (PM-E-08–PM-E-11). |
| API-O-61 | `POST /operator/settlement-requests` | Request settlement: amount in paisa. Needs `Idempotency-Key`. | Partial | PM-E-06; SCR-O-09; FR-O-07, VAL-04, FAIL-06 | Refused below 500,000 paisa (BDT 5,000, `0011`). At or above the minimum it promises no payout (AC-16). Eligibility beyond the minimum, lifecycle, duplicates and failure RQ-16, RQ-29. |

`Not designed`: list or status of settlement requests (PM-E-13), bookings for own trips (PM-D-12, RQ-40), operator notifications (RQ-12).

## 5. Super Admin

All require a signed-in user with the Super Admin role. Each completed action below writes an audit entry created by the platform (PM-F-05). Super Admin cannot create operators, book tickets, or override credit or settlement (`0006`).

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-A-01 | `GET /admin/operators?status=` | List registration requests (display name and status), normally `Under Review` (`0018`). | Designed | PM-B-04, PM-B-05; SCR-A-01 | No documents exist (`0017`). |
| API-A-02 | `POST /admin/operators/{operatorId}/approve` | `Under Review` → `Verified`. | Designed | PM-B-04; FR-A-01, AC-02 | What Super Admin reviews to decide is not defined (RQ-13). |
| API-A-03 | `POST /admin/operators/{operatorId}/reject` | `Under Review` → `Rejected`. | Partial | PM-B-05; FR-A-01, AC-02 | No rejection reason field: none is defined (RQ-13). Reapplication `Not designed`. |
| API-A-10 | `GET /admin/listings` | List routes and trips for moderation (listing state only; no booking records). | Partial | PM-C-02; SCR-A-02 | What a "listing" is (route, trip or both): S7-OQ-05. No booking view (RQ-11, RQ-19). |
| API-A-11 | `POST /admin/listings/{type}/{id}/hide` | Hide a listing. `type` is `route` or `trip`. Refused when the listing has active bookings. | Partial | PM-C-08; SCR-A-02; FR-A-02, FAIL-07 | "Active bookings" is not defined (RQ-08). The refusal reveals the reason, never a booking record. Effect of hiding a route on its trips: S7-OQ-05. |
| API-A-12 | `POST /admin/listings/{type}/{id}/remove` | Remove a listing, under the same guard. | Partial | PM-C-08; FR-A-02, FAIL-07 | Same as `API-A-11`. |
| API-A-20 | `GET /admin/fare-change-requests` | List pending fare-change requests. | Designed | PM-C-11; SCR-A-03 | |
| API-A-21 | `POST /admin/fare-change-requests/{id}/approve` | Approve a request. | Partial | PM-C-11; FR-A-03, AC-19 | Which published trips an approved change affects: RQ-10. A rejection endpoint is `Not designed`: no rejection workflow is confirmed. |

`Not designed`: audit records view (PM-F-06), settlement and financial views (PM-E-07, PM-E-10, PM-E-13), admin booking view.

## 6. Shared and platform

| ID | Method and path | Purpose | Status | Permission, screen | Blockers and boundaries |
| --- | --- | --- | --- | --- | --- |
| API-X-01 | `/api/auth/*` (Better Auth) | Sign-in with email and password or Google, sessions, email verification, recovery by emailed link. | Partial | PM-A-01, PM-A-03, PM-A-05; SCR-C-10 | Methods decided (`0019`). Only the mount point is Cholo's design (`0012`). Credential, session and token rules: Stage 8. Operator and Super Admin account creation: Stage 8. |
| API-X-02 | `GET /me` | Return the signed-in user's id and role, so the client can choose which screens to show. | Partial | Needed by all role screens | Role storage S6-OQ-06. The server still checks the role on every request; this endpoint is a convenience only. |

`Not designed`: in-app notifications (PM-F-01–PM-F-04, RQ-12), tickets (RQ-37, RQ-38), scheduled jobs for recurring trips and closing stale bookings (RQ-14, RQ-02). A scheduled-job entry point and how it is protected are `Unverified` and left to Stage 12.

## 7. Booking and payment sequence

This is a consequence of confirmed rules (`0003`, `0004`, `0015`, `0016`; `../05-architecture/SYSTEM_ARCHITECTURE.md` 5). It adds no new rule.

```
Customer             API                         SSLCommerz            MongoDB
   | POST /bookings    |                              |                    |
   |------------------>| price seats, save booking    |                    |
   |<------------------| Initiated (no seat claimed)  |                    |
   | POST .../payment  |                              |                    |
   |------------------>| create session  ------------>|                    |
   |<------------------| Awaiting Payment + redirect  |                    |
   | pays at provider ---------------------------------->                  |
   |                   |<--- IPN / customer return ---|                    |
   |                   | 1 find payment by transactionId                   |
   |                   | 2 already processed? -> stop, no change (REC-04)  |
   |                   | 3 Order Validation call ---->|                    |
   |                   | 4 transaction, amount, currency match?            |
   |                   | 5 one MongoDB transaction: insert seat claims,    |
   |                   |   set Confirmed, write commission snapshot,       |
   |                   |   record credit redeemed ------------------------>|
   |                   | 6 notify (booking confirmed)                      |
```

0. **Hold:** `API-C-03` creates a `Held` claim for each seat for a short window (`0019`). Step 5 turns them `Confirmed`. If payment fails, is cancelled or the window ends, the hold is released and the booking becomes `Closed`.
1. **Unknown or already processed notice:** no state change (REC-01, REC-04).
2. **Validation fails or does not match:** the booking stays unconfirmed. Closure rule: RQ-02.
3. **A seat claim collides** (only possible after the hold has ended): the transaction fails and the booking stays unconfirmed (`../06-database/INTEGRITY_AND_INDEXES.md` 1). What the customer experiences: RQ-01, RQ-02 (Stage 8 blocker). No refund exists (`0004`).
4. **Provider risk flag on a valid payment** (`../05-architecture/TECH_COMPATIBILITY.md` 5.3): the vendor advises holding the transaction. Cholo's handling is not defined (S7-OQ-12).
5. **Credit** is recorded as redeemed only at step 5, against the confirmed price (DI-07).
6. **The return URL never confirms by itself.** It triggers the same sequence and then redirects the browser.
7. **Order of responses:** the provider receives an acknowledgement after the sequence ends or is refused. Acknowledgement codes and provider retry behavior are `Unverified` (Stage 8).

## 8. Requirement trace

| Requirement | Endpoints |
| --- | --- |
| FR-C-01 search | `API-P-01` |
| FR-C-02, FR-C-03 | `API-C-01`, `API-C-02` |
| FR-C-04 pay | `API-C-03`, `API-S-01`, `API-S-02` |
| FR-C-07 credit | `API-C-02` (`applyCredit`), `API-C-05` |
| FR-O-01, FR-A-01 | `API-O-01`, `API-O-02`, `API-A-01`–`API-A-03` |
| FR-O-03–05 | `API-O-10`–`API-O-13`, `API-O-20`–`API-O-23`, `API-O-30`, `API-O-40`–`API-O-42` |
| FR-O-06 | `API-O-51`, `API-O-52` |
| FR-O-07 | `API-O-60`, `API-O-61` |
| FR-A-02 | `API-A-10`–`API-A-12` |
| FR-A-03 | `API-O-31`, `API-A-20`, `API-A-21` |
| FR-A-06 | audit entry inside `API-A-02`, `API-A-03`, `API-A-11`, `API-A-12`, `API-A-21` |
| FR-X-01, FR-X-02, FR-X-04 | `API-S-01`, `API-S-02` (commission rate RQ-03) |
| FR-X-08 | triggered inside `API-S-01`/`API-S-02`, `API-O-51`, `API-O-52`; delivery `Not designed` (RQ-12) |
| FR-X-09 | ownership filter on every operator endpoint |
