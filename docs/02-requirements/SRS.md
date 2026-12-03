# Software Requirements Specification — Cholo

- **Stage:** 2 — Requirements Engineering. **Approved (status recorded 2026-12-01); no implementation authorized.**
- **Sources:** `0001`–`0011`; `../01-discovery/`; `../../AGENTS.md`.
- **Classification:** `Confirmed` = supported by a decision record; `OPEN` = rule not decided; `REC` = recommendation requiring approval, **not mandatory**; `Not defined` = core gap with no requirement.
- **Rule:** A `REC` item must not be used as an acceptance gate until explicitly approved. Where a criterion mentions a REC item, it is conditional and marked as such.

## Terminology

- **Payment-status verification** — confirming payment success with the provider. This is the confirmed basis for seat/booking confirmation (`0003`, `0004`).
- **Callback authentication/verification** — confirming a callback is genuinely from the provider. This is REC-01/RQ-06 and is **not** a confirmed rule.

## 1. Functional requirements

### 1.1 Customer

| ID | Requirement | Source | AC | Status |
| --- | --- | --- | --- | --- |
| FR-C-01 | Search trips by route and date; show endpoints only, hide intermediate stops. | `0007`, `0010` | AC-06 | Confirmed |
| FR-C-02 | Select a trip and multiple seats; full route only. | `0002`, `0007` | AC-07 | Confirmed; seat limit OPEN RQ-15 |
| FR-C-03 | Initiate booking after seat selection; no seat confirmed at initiation. | `0004` | AC-08, AC-24, AC-25 | Confirmed core; concurrency OPEN RQ-01; atomicity REC-06 |
| FR-C-04 | Pay online at booking; no offline method. | `0007` | AC-09, AC-10, AC-26 | Confirmed; method options RQ-31; failure outcome RQ-02 |
| FR-C-07 | Redeem credit toward a future ticket with any operator; no expiry. | `0005`, `0009` | AC-15 | Redemption confirmed; balance shown on customer dashboard (`0013`); amount basis OPEN RQ-04 |

Customer cancellation and refund are not available (`0004`). Detailed ticket retrieval is not defined (RQ-38).

### 1.2 Bus Operator

| ID | Requirement | Source | AC | Status |
| --- | --- | --- | --- | --- |
| FR-O-01 | Self-register (no documents are required, `0017`). | `0006` | AC-01 | Confirmed; reapplication RQ-13, uniqueness RQ-28 |
| FR-O-03 | Create and manage own routes. | `0002` | AC-03 | Confirmed |
| FR-O-04 | Configure reusable bus types and layout templates; layout and fare lock after sale. | `0006`, `0010` | AC-04 | Confirmed; lock trigger RQ-09 |
| FR-O-05 | Create manual and recurring schedules. | `0002` | AC-05 | Confirmed; exceptions RQ-14 |
| FR-O-06 | Reschedule or cancel trips with bookings; cancellation issues automatic credit. | `0004` | AC-13, AC-14 | Confirmed; reschedule impact RQ-07 |
| FR-O-07 | View earnings; request settlement; minimum payout 5,000 BDT. | `0003`, `0011` | AC-16, AC-28 | Confirmed core; lifecycle RQ-16, RQ-29 |

Operators are restricted to own data (FR-X-09). Fare changes require FR-A-03 (`0010`). Physical bus records and bus-to-trip assignment are not defined (RQ-35, RQ-36).

### 1.3 Super Admin

| ID | Requirement | Source | AC | Status |
| --- | --- | --- | --- | --- |
| FR-A-01 | Approve or reject operator verification. | `0006` | AC-02 | Confirmed; reapplication RQ-13 |
| FR-A-02 | Hide/remove listings only when no active bookings. | `0006`, `0010` | AC-18 | Confirmed; "active" definition RQ-08 |
| FR-A-03 | Approve operator-requested fare changes. | `0010` | AC-19 | Confirmed; effective scope RQ-10 |
| FR-A-06 | Record audit entries for own administrative actions. | `0006` | AC-22 | Confirmed for admin actions; retention/access RQ-11 |

Admin is administrative-only: cannot create operators or book tickets (`0006`). Access to operator financial data is **not granted** by any confirmed decision (RQ-11, RQ-19).

### 1.4 Cross-cutting

| ID | Requirement | Source | AC | Status |
| --- | --- | --- | --- | --- |
| FR-X-01 | Authenticate payment callbacks (confirm genuineness) before relying on them for state changes. | Stage 2 brief; `0003` | AC-11, AC-12, AC-24, AC-25, AC-26, AC-27 | **REC-01**; method RQ-06; provider requirements RQ-30 |
| FR-X-02 | Confirm booking only after payment-status verification confirms success with the provider and seat confirmation succeeds. | `0003`, `0004` | AC-08, AC-11, AC-24, AC-25 | Confirmed core; concurrency RQ-01 |
| FR-X-04 | Record a commission snapshot with rate, base (total charged incl. taxes/fees), and amount. | Stage 2 brief; `0003`, `0005` | AC-08, AC-17, AC-28 | **REC-02**; rate RQ-03 |
| FR-X-05 | Reconcile operator payable and settlement records with the financial ledger. | Stage 2 brief; `0003` states reconciliation rules are undecided | AC-16, AC-28 | **REC-11 / OPEN RQ-16**; not confirmed |
| FR-X-06 | Record cancellation credit attributes: automatic, any operator, no expiry, Cholo-funded, commission retained. | `0004`, `0005`, `0009` | AC-14, AC-15, AC-28 | Confirmed attributes; liability representation **REC-12 / OPEN RQ-18, RQ-32** |
| FR-X-07 | Immutable audit entries for financial actions. | Stage 2 brief; `0009` | AC-22 | **REC-03**; retention RQ-11 |
| FR-X-08 | Notifications for booking confirmation, reschedule/cancel, and credit issued, using in-app and/or email as the confirmed channels. | `0011` | AC-21 | Confirmed events; channel-per-event mapping and recipients RQ-12 |
| FR-X-09 | Operator accesses only own operational data; cross-operator access denied. | `0002`, `0006` | AC-20 | Confirmed isolation; public-listing visibility RQ-19 |

Commission snapshot access (REC-02) is distinct from confirmed operator earnings visibility (FR-O-07) and from unresolved payable calculation/posting (RQ-03, RQ-16). No role is granted snapshot access by this document.

### 1.5 Core areas with no confirmed requirement — open, not added as FRs

| Area | Status | Question |
| --- | --- | --- |
| Customer/operator/admin authentication and sign-in | Decided (`0019`): email and password, and Google; other details open | RQ-33 |
| Account recovery for all roles | Decided (`0019`): emailed link; details open | RQ-34 |
| Physical bus management and identification | Not defined | RQ-35 |
| Bus-to-trip assignment and overlapping-assignment prevention | Not defined | RQ-36 |
| Ticket issuance/content/delivery | Not defined | RQ-37 |
| Ticket retrieval by customer/operator | Not defined | RQ-38 |
| Operator booking visibility scope | Not defined | RQ-40 |
| Credit balance visibility | Decided (`0013`): customer dashboard; amount basis OPEN | RQ-04 |

## 2. Workflows and state transitions

Notation: `State --trigger [guard]--> State`. An OPEN guard is not an approved rule. REC transitions are conditional.

### 2.1 Registration and verification

`Unverified --submit registration--> Under Review --approve--> Verified | --reject--> Rejected`.
No documents are required (`0017`); the details an operator submits are OPEN (S7-OQ-15). Reapplication and pre-verification capabilities OPEN (RQ-13). Authentication method not defined (RQ-33).

### 2.2 Routes, buses, layouts, schedules

`Route: Created --> Listed --admin hide/remove [no active bookings]--> Hidden/Removed`.
`Template: Configured --once tickets are sold--> Locked (layout + fare)` (`0006`, `0010`).
`Schedule: Manual|Recurring --> Trip instances`; exceptions OPEN (RQ-14). Exact lock trigger and layout-change behavior OPEN (RQ-09); no ticket-generation behavior is defined (RQ-37). Physical bus records and assignment OPEN (RQ-35, RQ-36).

### 2.3 Search and seat selection

`Search(route,date) --> Results(endpoints) --> Trip selected --> Seats selected (unconfirmed)`.
`Seat: Available --selection--> Selected(unconfirmed) --payment-status verification confirms success AND seat confirmation succeeds--> Confirmed`.
No seat is held at selection (`0004`); a seat is held for a short time while the customer pays (`0019`). Observing that a seat is available is not sufficient to confirm a booking. Concurrent selection may target the same seat; reconciliation at payment success OPEN (RQ-01). Atomic confirmation is REC-06, not mandatory; no concurrency mechanism or losing-payment outcome is defined.

### 2.4 Booking and payment

`Initiated --> Awaiting Payment --payment-status verification confirms success AND seat confirmation succeeds--> Confirmed`.
`Awaiting Payment --payment fails, is cancelled, or the hold ends--> Closed` (`0019`).
Observing seat availability alone is not sufficient; the concurrency outcome remains OPEN RQ-01 and atomicity is REC-06 only.
On provider failure or timeout, the booking is **not confirmed** and no seat is consumed (`0003`, `0004`); the seat hold is released and the booking is closed (`0019`); the customer message is **OPEN** under RQ-02. No terminal failure-state transition is asserted.
Additional cases: concurrent payment-status successes (FAIL-11/RQ-01), success after timeout (FAIL-12/RQ-02), delayed callback (FAIL-13/RQ-02, RQ-06), conflicting provider statuses (FAIL-14/RQ-06). Callback authentication (confirming genuineness) is REC-01 only. No refund or compensation outcome is defined; none is inferred from these cases (`0004`).

### 2.5 Reschedule and cancellation

`Scheduled --reschedule--> Rescheduled` (ticket impact OPEN RQ-07); `Scheduled --cancel--> Cancelled --> Credit attributes applied`. No refund (`0004`); commission retained (`0009`); notification required (`0011`). Credit is shown on the customer dashboard (`0013`); amount basis OPEN (RQ-04).

### 2.6 Customer credit

`Credit attributes applied --> Available for redemption --> Applied to booking --> Reduced`.
Confirmed attributes only: automatic on operator cancellation, usable with any operator, no expiry, Cholo-funded, commission retained (`0004`, `0005`, `0009`). The credit balance is shown on the customer dashboard (`0013`). Amount, partial redemption, remainder, and liability representation OPEN/REC (RQ-04, RQ-18, RQ-32, REC-12).

### 2.7 Commission, payable, settlement, reconciliation

| Concept | Confirmed | Not confirmed / open |
| --- | --- | --- |
| Commission recognition | Earned at payment success (`0003`). | — |
| Commission base | Total charged including taxes/fees (`0005`). | — |
| Commission rate / snapshot | — | Rate OPEN RQ-03; snapshot REC-02 |
| Operator payable record | No payable calculation or posting rule is confirmed. | Commission recognition at payment success (`0003`) is distinct from any payable amount; calculation/posting OPEN RQ-03/RQ-16. REC-11 covers reconciliation only. |
| Settlement | On request; minimum 5,000 BDT (`0003`, `0011`); no hold/reserve confirmed (`0011`). | Lifecycle, duplicate/failed requests RQ-16, RQ-29 |
| Reconciliation | Platform handles collection and settlement (`0002`, `0003`). | Reconciliation rules are undecided (`0003`); REC-11 / RQ-16 |
| Credit liability | Credit is Cholo-funded and non-expiring (`0009`). | Recognition timing/accounting RQ-18, RQ-32; REC-12 |
| Customer cancellation/refund | None (`0004`). | No refund or compensation rule may be inferred |

### 2.8 Admin moderation and management

`Listing --hide/remove [no active bookings]--> Hidden/Removed`; `Fare request --approve--> Effective` (scope RQ-10); verification decision; admin audit entry FR-A-06. Admin access to operator financial data is not defined (RQ-11, RQ-19).

## 3. Business rules

BR-01 full-route only; BR-02 no customer cancellation/refunds; BR-03 confirmation only after payment-status verification confirms success with the provider; BR-04 commission earned at payment success on total charged incl. taxes/fees; BR-05 settlement on request with 5,000 BDT minimum; BR-06 credit attributes per `0004`, `0005`, `0009`; BR-07 layout/fare locked after sale; fare changes approved per `0010`; layout-change behavior OPEN RQ-09; BR-08 moderation blocked with active bookings; BR-09 English and Asia/Dhaka 12-hour; BR-10 three notification events with channel-per-event mapping OPEN RQ-12. BR-11 a seat is held only while payment is in progress, for a short window; selection holds nothing (`0019`). No business rule is inferred from REC items or open questions.

## 4. Validations

VAL-01 route + date (`0007`); VAL-02 seats belong to trip layout (derived from `0002`, `0004`; no separate RQ); VAL-03 callback authentication/verification of genuineness **REC-01/RQ-06** (distinct from payment-status verification, confirmed via `0003`, `0004`); VAL-04 settlement >= 5,000 BDT (`0011`); VAL-05 no active bookings (`0010`, definition RQ-08); VAL-06 credit amount basis, redemption limits, remainder, and balance visibility OPEN (RQ-04); no maximum is asserted; VAL-07 operator registration details (documents no longer required, `0017`; details OPEN); VAL-08 fare-change approval (`0010`); VAL-09 ticket issuance/content/delivery and retrieval remain core gaps with no defined behavior (RQ-37, RQ-38); booking confirmation is the confirmed event (`0011`); VAL-10 no bus assignment behavior until RQ-36.

## 5. Permissions summary

`Not defined` means no access is granted by this document.

| Action | Customer | Operator | Super Admin |
| --- | --- | --- | --- |
| Sign in / authenticate | Yes (`0019`) | Yes (`0019`) | Yes (`0019`) |
| Account recovery | Yes (`0019`) | Yes (`0019`) | Yes (`0019`) |
| Search / book / pay | Yes | No | No |
| Select seats | Yes | No | No |
| Booking confirmation notification | Event triggered (`0011`); recipient Not defined (RQ-12) | Not defined (RQ-12, RQ-40) | Not defined (RQ-12) |
| Ticket retrieval / content | Not defined (RQ-37, RQ-38) | Not defined (RQ-38) | Not defined |
| Manage own routes, bus type/layout templates, schedules | No | Own | Listing view for moderation only; other view Not defined (RQ-19) |
| Physical bus management | No | Not defined (RQ-35) | Not defined |
| Bus-to-trip assignment / overlap prevention | No | Not defined (RQ-36) | Not defined |
| Reschedule / cancel own trips | No | Yes | Listing state view for moderation only |
| Reschedule/cancel notification receipt | Not defined (RQ-12) | Not defined (RQ-12) | Not defined (RQ-12) |
| Credit redemption | Yes (balance on customer dashboard, `0013`) | No | No |
| View operator earnings/statements | No | Own earnings summary (`0002`, `0003`); payable calculation/posting Not defined (RQ-03, RQ-16) | Not defined (RQ-11, RQ-19) |
| Commission snapshot access | No | Not defined (RQ-03, RQ-16) | Not defined (RQ-11, RQ-19) |
| Request settlement | No | Yes; eligibility beyond the 5,000 BDT minimum RQ-16 | Not defined (RQ-11, RQ-19) |
| Reconciliation actions | No | Not defined (RQ-16) | Not defined (RQ-11, RQ-16) |
| Verify operators | No | No | Yes |
| Moderate listings | No | No | Yes, guarded |
| Approve fare changes | No | Request own | Approve |
| Administrative audit | No | No | Yes for own actions; access RQ-11 |
| Financial audit | No | Not defined (RQ-11) | Not defined (RQ-11) |
| Create operators / book tickets | No | No | No (`0006`) |
| Override credit / settlement | No | No | Not confirmed (`0006`) |

## 6. Failure scenarios

A `REC` reference makes the stated behavior conditional and not a mandatory gate; otherwise an `OPEN` classification means no final rule is asserted.

| ID | Scenario | Required behavior | Classification / open rule |
| --- | --- | --- | --- |
| FAIL-01 | Two customers select the same seat | If REC-06 is approved, at most one confirmed; otherwise outcome OPEN | Atomicity REC-06; loser outcome RQ-01 |
| FAIL-02 | Provider payment-status failure report | No confirmation, no seat consumed, no booking-confirmation notification generated | Customer outcome RQ-02; ticket issuance/retrieval RQ-37/RQ-38 |
| FAIL-03 | Payment timeout | No confirmation, no seat consumed | Customer outcome RQ-02 |
| FAIL-04 | Duplicate payment-status callback | If REC-04 is approved, idempotent no-op; otherwise outcome OPEN | REC-04; RQ-06 |
| FAIL-05 | Callback whose genuineness is not established | If REC-01 is approved, reject with no state change; otherwise outcome OPEN | REC-01; RQ-06 |
| FAIL-06 | Settlement below 5,000 BDT | Reject with reason | Confirmed threshold; lifecycle RQ-16 |
| FAIL-07 | Moderation with active bookings | Block | Confirmed `0010`; definition RQ-08 |
| FAIL-08 | Operator cancellation with sold tickets | Credit attributes applied; notification triggered | Amount RQ-04; liability RQ-18/RQ-32 |
| FAIL-09 | Cross-operator access attempt | Deny and record | Confirmed isolation; visibility RQ-19 |
| FAIL-10 | Credit applied toward a ticket price | Outcome OPEN; no cap or over-application rule is asserted | RQ-04 |
| FAIL-11 | Concurrent successful payments for the same seat | At most one seat confirmation if REC-06 approved; no refund/compensation policy is created | RQ-01; no invented compensation |
| FAIL-12 | Payment-status success arrives after timeout | Final outcome OPEN; no confirmation or non-confirmation is asserted by this criterion | RQ-01, RQ-02; no refund invented |
| FAIL-13 | Delayed payment-status callback while booking is pending | Pending state remains until payment-status verification; no booking confirmation before verification | RQ-02, RQ-06; callback authentication REC-01 conditional; ticket issuance RQ-37 |
| FAIL-14 | Conflicting provider statuses for one booking | Final outcome OPEN; no state change or non-change is asserted by this criterion | RQ-06; no hold/rejection/confirmation/refund/compensation inferred |

## 7. Traceability

Every FR above maps to at least one AC in `ACCEPTANCE_CRITERIA.md`. Every OPEN, REC, and `Not defined` item maps to `OPEN_QUESTIONS.md`. REC items remain non-mandatory until approved.
