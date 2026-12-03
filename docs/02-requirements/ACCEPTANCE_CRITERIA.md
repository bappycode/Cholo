# Acceptance Criteria — Cholo

- **Stage:** 2 — Requirements Engineering. **Approved (status recorded 2026-12-01).**
- **Classification:** `Confirmed` criteria are traceable to decisions. `REC-conditional` criteria are **not acceptance gates** until the REC item is approved; the `Then` text describes proposed behavior only. `OPEN` outcomes are not asserted as pass/fail rules.
- **Traceability:** Every FR in `SRS.md` appears here. AC-23 maps to NFR `ACC-01` rather than an FR. No refund or compensation policy is created by any criterion.
- **Terminology:** *Payment-status verification* confirms payment success with the provider and is the confirmed basis for booking confirmation (`0003`, `0004`). *Callback authentication/verification* confirms the callback is genuine and is REC-01/RQ-06, not a confirmed rule.

## Customer and marketplace

### AC-01 — Operator registration — Confirmed
**Given** an unregistered operator (no documents are required, `0017`)  
**When** self-registration is submitted  
**Then** the operator is recorded as unverified and a verification record is created  
**And** the submission is auditable.  
**Open:** reapplication/uniqueness (RQ-13, RQ-28), authentication (RQ-33).

### AC-02 — Operator verification — Confirmed
**Given** an operator under review  
**When** Super Admin approves or rejects  
**Then** the operator status becomes Verified or Rejected  
**And** the decision is auditable.  
**Open:** reapplication path (RQ-13).

### AC-03 — Route management — Confirmed
**Given** a verified operator  
**When** it creates or manages a route  
**Then** the route is associated only with that operator  
**And** no other operator can view or modify it as own data.  
**Open:** physical bus and assignment rules (RQ-35, RQ-36).

### AC-04 — Bus types, layouts, and locking — Confirmed core
**Given** an operator has configured a bus type and seat layout template  
**When** a ticket is sold using that configuration  
**Then** the layout and fare are locked (`0006`, `0010`)  
**And** a fare change requires operator request with Super Admin approval (`0010`, AC-19).  
**Open:** lock trigger, affected layout fields, and any layout-change behavior (RQ-09); fare-change effective scope (RQ-10). No layout-change approval rule is asserted.

### AC-05 — Manual and recurring schedules — Confirmed core
**Given** an operator creates a manual or recurring schedule  
**When** the schedule is saved  
**Then** trip instances are derived from it.  
**Open:** recurrence/exception rules (RQ-14), bus-to-trip assignment (RQ-36).

### AC-06 — Trip search — Confirmed
**Given** a customer provides a route and date  
**When** search runs  
**Then** results show only route endpoints for that date  
**And** intermediate stops are not displayed or bookable.

### AC-07 — Seat selection — Confirmed core
**Given** a trip is selected  
**When** a customer selects multiple seats  
**Then** the seats are shown as unconfirmed  
**And** selection alone does not reserve a seat.  
**Open:** seat limit (RQ-15), concurrency (RQ-01).

### AC-08 — Booking confirmation after payment-status verification — Confirmed core / REC-conditional
**Given** a booking is awaiting payment  
**When** payment-status verification confirms success with the provider and seat confirmation succeeds  
**Then** the booking becomes Confirmed  
**And** a booking-confirmation notification is triggered.  
**And** observing seat availability alone is not sufficient for confirmation.  
**Conditional, not a gate:** if REC-02 is approved, a commission snapshot is recorded.  
**Payable posting:** distinct from the snapshot; not defined by REC-02. A separate approved posting rule is required and is currently OPEN (RQ-03, RQ-16).  
**Open:** concurrent-seat outcome (RQ-01), rate and payable posting (RQ-03, RQ-16); no concurrency mechanism or losing-payment outcome is asserted. REC-06 remains conditional.

### AC-09 — Payment failure — Confirmed core; outcome OPEN
**Given** a provider payment-status failure report for a pending booking  
**When** it is processed  
**Then** the booking is not confirmed and no booking-confirmation notification is generated  
**And** no seat is consumed.  
**Open:** customer-facing outcome (RQ-02). No refund is asserted. Ticket issuance/content/delivery and retrieval remain core gaps (RQ-37, RQ-38).

### AC-10 — Payment timeout — Confirmed core; outcome OPEN
**Given** a pending booking times out  
**When** timeout is processed  
**Then** the booking is not confirmed  
**And** no seat is consumed.  
**Open:** customer-facing outcome and retry path (RQ-02).

### AC-11 — Duplicate payment-status callback — REC-conditional
**Given** the same payment-status callback is delivered more than once  
**When** each delivery is processed  
**Then, if REC-01 and REC-04 are approved,** only the first causes state changes and no duplicate booking, ledger entry, credit, or notification is created.  
**Open:** duplicate/conflicting-status rule (RQ-06).

### AC-12 — Callback authentication — REC-conditional
**Given** a callback whose genuineness is not established  
**When** it is received  
**Then, if REC-01 is approved,** no booking, ledger, credit, or notification state changes and the rejection is recorded.  
**Open:** callback authentication method and provider requirements (RQ-06, RQ-30).

## Operator actions

### AC-13 — Operator reschedule — Confirmed core
**Given** a trip with existing bookings  
**When** the operator reschedules it  
**Then** the trip time is updated and affected bookings remain linked  
**And** a reschedule notification is triggered.  
**Open:** ticket validity and credit consequences (RQ-07).

### AC-14 — Operator cancellation and credit issuance — Confirmed attributes
**Given** a trip with existing bookings  
**When** the operator cancels it  
**Then** each affected customer receives automatic credit usable with any operator  
**And** no cash refund is issued  
**And** commission is retained  
**And** a credit-issued notification is triggered.  
**Conditional, not a gate:** liability representation/recognition applies only if REC-12 is approved.  
**Decided (`0013`):** the credit is shown on the customer dashboard.  
**Open:** amount basis (RQ-04), accounting/timing (RQ-18, RQ-32).

### AC-15 — Credit redemption — Confirmed core; amount OPEN
**Given** a customer has available credit  
**When** booking a ticket from any operator  
**Then** credit may be applied toward the ticket price.  
**Decided (`0013`):** the credit balance is shown on the customer dashboard.  
**Open:** amount basis, partial redemption, and remainder (RQ-04). No redemption amount beyond "toward the price" is asserted.

## Customer credit and finance

### AC-16 — Earnings and settlement request — Confirmed core; lifecycle OPEN
**Given** an operator with confirmed own earnings visibility  
**When** a settlement request is submitted  
**Then** a request below the confirmed 5,000 BDT minimum threshold is rejected with a reason  
**And** a request at or above that threshold satisfies only the threshold condition for submission; no payout or broader eligibility outcome is asserted.  
**Open:** payable calculation/posting (RQ-03, RQ-16), other eligibility conditions (RQ-16, RQ-29), payout lifecycle, failures, duplicate requests, reconciliation (RQ-16, RQ-29). No hold or reserve is asserted (`0011`). No payable amount rule is established by this criterion.

### AC-17 — Commission snapshot — REC-conditional
**Given** a payment has succeeded  
**When** commission is calculated  
**Then, if REC-02 is approved,** a snapshot records the confirmed base (total charged including taxes/fees) plus the approved rate and amount.  
**Open:** snapshot approval and rate (RQ-03). This is not an acceptance gate until approved.

### AC-28 — Settlement lifecycle and reconciliation — REC-conditional
**Given** an accepted settlement request and recorded payable amount  
**When** payout and reconciliation are processed  
**Then, if REC-11 is approved,** payable, payout, and reconciliation records are consistent with each other.  
**Open:** reconciliation rules are undecided (`0003`); failures and discrepancies (RQ-16). This is not an acceptance gate until approved.

## Administration and platform

### AC-18 — Admin moderation — Confirmed core
**Given** a listing with no active bookings  
**When** Super Admin hides or removes it  
**Then** the listing state changes and an administrative audit entry is created  
**And** attempts on listings with active bookings are blocked.  
**Open:** active-booking definition (RQ-08), audit retention (RQ-11).

### AC-19 — Fare-change approval — Confirmed core
**Given** an operator has requested a fare change  
**When** Super Admin approves it  
**Then** the change becomes effective according to the approved scope  
**And** an administrative audit entry is created.  
**Open:** effective scope (RQ-10).

### AC-20 — Operator data isolation — Confirmed core
**Given** Operator A and Operator B  
**When** Operator A attempts to access Operator B's routes or operational data  
**Then** access is denied and the attempt is recorded.  
**Open:** public-listing visibility (RQ-19); no admin or cross-operator financial view is granted by this criterion.

### AC-21 — Notifications — Confirmed events/channels; mapping OPEN
**Given** a confirmed booking, operator reschedule/cancel, or credit issuance  
**When** the event occurs  
**Then** a notification is triggered for that confirmed event using in-app and/or email as the confirmed channels  
**And** no specific channel per event is asserted by this criterion.  
**Open:** channel-per-event mapping and notification recipients, including admin receipt (RQ-12), per the `0011` constraint. Delivery retry is REC-07 and not a gate.

### AC-22 — Audit trails — Confirmed for admin actions / REC-conditional for financial actions
**Given** an administrative action  
**When** the action completes  
**Then** an audit entry records actor, action, time, and affected record.  
**Conditional, not a gate:** immutable financial audit entries apply only if REC-03 is approved.  
**Open:** retention and access scope (RQ-11).

### AC-23 — Responsive web access — Confirmed core
**Given** a mobile, tablet, or desktop viewport  
**When** a user performs role-appropriate tasks  
**Then** the interface remains usable and content is readable.  
**Open:** accessibility conformance target (RQ-26).

## Additional booking/payment failure criteria

### AC-24 — Concurrent successful payments for the same seat — OPEN outcome
**Given** two payment-status success callbacks for the same trip and seat  
**When** both are processed  
**Then, if REC-06 is approved,** at most one booking is confirmed  
**And** the losing-payment outcome remains OPEN (RQ-01).  
**No refund or compensation policy is created by this criterion** (`0004`).

### AC-25 — Payment success after timeout — OPEN outcome
**Given** a booking has timed out and a payment-status success callback arrives later  
**When** the callback is processed  
**Then** the final booking outcome remains OPEN (RQ-01, RQ-02)  
**And** no final booking or financial state is asserted by this criterion.  
**No refund or compensation policy is created by this criterion.**

### AC-26 — Delayed callback — OPEN outcome
**Given** a payment-status success callback arrives after a delay while the booking is pending  
**When** it is processed  
**Then** no booking confirmation is generated before payment-status verification  
**And** the pending/closure outcome remains OPEN (RQ-02, RQ-06).  
**Conditional:** callback authentication (genuineness) behavior depends on REC-01 approval. Ticket issuance/content/delivery remains OPEN under RQ-37.

### AC-27 — Conflicting provider statuses — OPEN outcome
**Given** conflicting provider statuses are reported for one booking  
**When** they are processed  
**Then** the final booking and financial outcome remains OPEN (RQ-06)  
**And** no final booking or financial state is asserted by this criterion.  
**No hold, rejection, confirmation, refund, or compensation policy is created by this criterion.**
