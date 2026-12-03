# Screen Inventory — Cholo Stage 4

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 3 `USER_JOURNEYS.md`, `PERMISSION_MATRIX.md`; Stage 2 `SRS.md`, `ACCEPTANCE_CRITERIA.md`; decisions `0001`–`0013`; this stage's `INFORMATION_ARCHITECTURE.md`.
- **Status values:** `Designed` = all content comes from confirmed rules. `Partial` = confirmed part designed, open parts listed in the Blockers column. `Not designed` = blocked; no layout or behavior defined.
- **Rule:** The Blockers column lists what the screen must **not** assume. Where an RQ is OPEN, the screen shows no invented rule, wording or outcome.

## 1. Customer screens

| ID | Screen | Status | Journey / permission / requirement | Blockers and boundaries |
| --- | --- | --- | --- | --- |
| SCR-C-01 | Search (route + date) | Designed | J-C-01; PM-D-01; FR-C-01, VAL-01, AC-06 | Search is public (`0013`). Guest cannot proceed to book without signing in; trigger step Not defined (S4-OQ-15). |
| SCR-C-02 | Search results | Designed | J-C-01; FR-C-01, AC-06 | Endpoints only. Card content beyond confirmed fields is open (S4-OQ-04). |
| SCR-C-03 | Seat selection | Partial | J-C-01; PM-D-02; FR-C-02, AC-07, ACC-04 | Guests may view seat availability, read only; selecting seats needs sign-in (`0017`). Seat limit RQ-15. Concurrency and live availability behavior RQ-01 (selection holds nothing, `0004`; a short hold applies while paying, `0019`). One or two seat types per layout (`0013`); names, decks, berths and blocked cells are open (S4-OQ-03). |
| SCR-C-04 | Review & pay online | Partial | J-C-02, J-C-03; PM-D-03, PM-D-04, PM-E-02; FR-C-03, FR-C-04, FR-C-07 | Payment methods RQ-31; integration RQ-30. Credit amount basis, partial redemption and remainder RQ-04. A purchase-intent notice (no refund; credit if operator cancels) is shown before payment (`0013`); wording is `[policy copy pending]` (RQ-17, S4-OQ-05). Sign-in gate precedes payment. |
| SCR-C-05 | Payment outcome | Partial | J-C-02, J-S-02; FR-X-02, AC-08, ACC-04 | Only the **Confirmed** outcome is designed. Failure, timeout, late success, duplicate and conflicting-status outcomes are Not designed (RQ-02, RQ-01, RQ-06). No ticket content, delivery or retrieval is shown (RQ-37, RQ-38). |
| SCR-C-06 | Customer dashboard (credit balance) | Partial | J-C-03; PM-E-01 | Credit is shown on the customer dashboard (`0013`). Amount basis RQ-04. Other dashboard contents Not defined (S4-OQ-16); booking status RQ-02; tickets RQ-37/RQ-38. |
| SCR-C-07 | My bookings / booking status | Not designed | PM-D-05 | Booking-status visibility is Not defined (RQ-02). |
| SCR-C-08 | Ticket view / retrieval | Not designed | PM-D-13, PM-D-14 | Ticket issuance, content, delivery, retrieval are Not defined (RQ-37, RQ-38). |
| SCR-C-09 | In-app notifications | Not designed | PM-F-01–PM-F-03 | Recipients and channel-per-event mapping OPEN (RQ-12). Only the notification-item component exists (`DESIGN_SYSTEM.md`). |
| SCR-C-10 | Sign in / account / verify email / recovery | Not designed | PM-A-01–PM-A-06 | RQ-33, RQ-34, RQ-21, RQ-20. Better Auth (`0012`) defines no behavior. |

## 2. Bus Operator screens

| ID | Screen | Status | Journey / permission / requirement | Blockers and boundaries |
| --- | --- | --- | --- | --- |
| SCR-O-01 | Registration | Partial | J-O-01; PM-B-01; FR-O-01, AC-01, VAL-07 | No documents are required (`0017`). Fields beyond the display name are Not defined (S7-OQ-15). Duplicate identity RQ-28. Sign-in RQ-33. |
| SCR-O-02 | Verification status | Not designed | PM-B-02 | Status visibility, reapplication and pre-verification capabilities OPEN (RQ-13). |
| SCR-O-03 | Routes | Designed | J-O-02; PM-C-02–PM-C-04; FR-O-03, AC-03 | Delete is Not defined (PM-C-05): no delete control. Physical buses are not routes (RQ-35). |
| SCR-O-04 | Bus types & seat layouts (templates) | Partial | J-O-02; PM-C-02–PM-C-04; FR-O-04, AC-04, DI-06 | Lock trigger, affected fields and layout-change behavior RQ-09. Only layout and fare lock after sale (`0006`, `0010`); the rest of a template is not assumed locked. Templates are not physical buses (RQ-35). |
| SCR-O-05 | Schedules (manual / recurring) | Partial | J-O-02; FR-O-05, AC-05 | Recurrence exceptions RQ-14. Bus-to-trip assignment and overlap prevention RQ-36. |
| SCR-O-06 | Trips: reschedule / cancel | Partial | J-O-03; PM-D-08, PM-D-09; FR-O-06, AC-13, AC-14 | Effect of reschedule on existing tickets RQ-07. Credit amount basis RQ-04. Booking visibility RQ-40. Notification recipients RQ-12. |
| SCR-O-07 | Fare change request | Partial | J-A-03, J-O-05; PM-C-10, PM-C-12; AC-19 | Effective scope RQ-10. Request status visibility is Not defined (RQ-10). Rejection workflow not confirmed. |
| SCR-O-08 | Earnings summary | Partial | J-O-04; PM-E-05; FR-O-07, AC-28 | Shell only: which figures appear is not specified (S4-OQ-07). No commission snapshot, payable, reconciliation or financial audit data (PM-E-08–PM-E-11). |
| SCR-O-09 | Settlement request | Partial | J-O-04; PM-E-06; FR-O-07, AC-16, VAL-04, FAIL-06 | Submission and the 5,000 BDT minimum are designed. Request visibility, approval, payout, payout guarantee, duplicates and failures are Not defined (RQ-16, RQ-29; PM-E-07, PM-E-13–PM-E-15). |
| SCR-O-10 | Physical buses & bus assignment | Not designed | PM-C-06, PM-C-07 | RQ-35, RQ-36. |
| SCR-O-11 | Bookings for own trips | Not designed | PM-D-12 | RQ-40. |
| SCR-O-12 | Notifications | Not designed | PM-F-01–PM-F-03 | RQ-12. |

## 3. Super Admin screens

| ID | Screen | Status | Journey / permission / requirement | Blockers and boundaries |
| --- | --- | --- | --- | --- |
| SCR-A-01 | Operator verification | Partial | J-A-01; PM-B-04, PM-B-05; FR-A-01, AC-02 | No evidence viewer (`0017`). What Super Admin reviews to decide is Not defined (RQ-13). Rejection reasons and reapplication Not defined (RQ-13). |
| SCR-A-02 | Listing moderation | Partial | J-A-02; PM-C-08; FR-A-02, AC-18, FAIL-07 | Hide/remove is designed with the platform guard. Admin has no booking-record view (RQ-11, RQ-19). Definition of "active bookings" RQ-08. Audit retention RQ-11. |
| SCR-A-03 | Fare-change approvals | Partial | J-A-03; PM-C-11; FR-A-03, AC-19 | Effective scope RQ-10. Rejection workflow not confirmed. |
| SCR-A-04 | Audit records | Not designed | PM-F-06 | Access, retention, fields RQ-11. |
| SCR-A-05 | Settlement / financial views | Not designed | PM-E-07, PM-E-10, PM-E-13 | RQ-16, RQ-11, RQ-19. No admin financial access is confirmed. |

## 4. Shared screens

| ID | Screen | Status | Notes |
| --- | --- | --- | --- |
| SCR-X-01 | Access denied / not found | Designed | FAIL-09; SEC-02. |
| SCR-X-02 | System error / unavailable | Designed | States no payment or booking outcome. |

## 5. Key screen specifications (confirmed parts only)

### SCR-C-01 / SCR-C-02 — Search and results

- **Inputs:** origin, destination, travel date (VAL-01). Nothing else is required to search (`0007`).
- **Results:** one card per matching trip showing only route **endpoints**; intermediate stops are neither displayed nor bookable (`0010`, AC-06). Card fields from confirmed data: operator, departure/arrival time (12-hour, Asia/Dhaka), bus type, fare per seat type (fixed per route/seat type, `0007`). Seats-remaining count, ratings, and any other field are **not** included (S4-OQ-04).
- **States:** loading, no results for that route/date, error (`SCR-X-02`). The empty state suggests changing date or route and states no policy.

### SCR-C-03 — Seat selection

- **Behavior:** the customer picks one or more seats on the trip's layout (FR-C-02); full route only (BR-01).
- **Seat states (only these):** `Available`, `Selected (unconfirmed)`, `Unavailable`. A seat another customer is paying for shows as `Unavailable` (`0019`); there is no separate "held" label. Selecting a seat holds nothing (`0004`).
- **Labelling (ACC-04):** a persistent line states that selected seats are not reserved until payment is verified and the seat is confirmed. Wording is a `UX-REC` (UX-REC-01); the underlying rule is confirmed (`0004`, FR-X-02, AC-07).
- **Open:** maximum seats RQ-15; how late-arriving unavailability is surfaced RQ-01 (no mechanism invented).

### SCR-C-04 — Review & pay online

- **Content:** selected trip endpoints and time, selected seats, fare per seat, total charged in BDT, and a single **Pay online** primary action (online payment at booking; no offline option, `0007`).
- **Credit:** a control to apply credit toward the price is part of the design (FR-C-07, AC-15). How much applies, partial redemption and remainder are open (RQ-04), so the control shows no computed amount beyond what Stage 2 defines.
- **Payment methods:** not enumerated (RQ-31). Hand-off to the provider is not designed (RQ-30).
- **Not shown:** no refund or cancellation wording (RQ-17), no ticket promises (RQ-37).

### SCR-C-05 — Payment outcome (Confirmed only)

- **Confirmed outcome:** shown only after payment-status verification confirms success with the provider and seat confirmation succeeds (FR-X-02, AC-08). The screen states the booking is Confirmed and that a confirmation notification is triggered; it makes no statement about ticket content or delivery.
- **All other outcomes** (failure AC-09, timeout AC-10, late success AC-25, delayed callback AC-26, conflicts AC-24/AC-27) are `Not designed`. A generic "not confirmed" notice exists only where Stage 2 already asserts it (booking not confirmed, no seat consumed), with no retry, refund or compensation copy.

### SCR-O-06 — Reschedule / cancel an own trip

- **Scope:** own trips only (J-O-03).
- **Cancel confirmation dialog** (destructive pattern): states the confirmed consequences — customers with sold tickets receive automatic credit usable with any operator, with no cash refund (`0004`, `0005`, `0009`). Amount is not stated (RQ-04); the credit appears on the customer dashboard (`0013`).
- **Reschedule dialog:** collects the new time. Impact on existing tickets is not stated (RQ-07).
- **Admin/operator separation:** no credit or settlement override control exists in any role (`0006`; PM-E-04).

### SCR-O-09 — Settlement request

- **Designed:** amount entry and submit. A request below **BDT 5,000** is rejected with a visible reason (VAL-04, FAIL-06, `0011`); a request at or above the minimum satisfies only that threshold and promises no payout (AC-16).
- **Not designed:** list of past requests, request status, approval, payout, duplicate-request or failure states (RQ-16, RQ-29).

### SCR-A-01 — Operator verification

- **Designed:** a queue of operators in `Under Review`; **Approve** and **Reject** actions for Super Admin only (FR-A-01, AC-02). Operator lifecycle labels are exactly `Unverified`, `Under Review`, `Verified`, `Rejected`.
- **No evidence viewer** (`0017`): operators submit no documents. What Super Admin reviews to decide is Not defined (RQ-13).

### SCR-A-02 — Listing moderation

- **Designed:** listing list; **Hide** and **Remove** actions. The platform blocks the action when the listing has active bookings (FAIL-07, `0010`) and the screen shows a blocking notice that gives the reason without exposing any booking record. Each completed action produces an audit entry created by the platform (PM-F-05).
- **Not designed:** any booking view, closure of bookings, or compensation (RQ-08, RQ-11, RQ-19).
