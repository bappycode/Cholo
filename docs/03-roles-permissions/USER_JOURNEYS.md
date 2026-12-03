# User Journeys — Cholo Stage 3

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No implementation authorized.**
- **Sources:** Stage 2 `SRS.md` §2, `ACCEPTANCE_CRITERIA.md`, `FEATURE_MATRIX.md`, Stage 1 `BUSINESS_WORKFLOWS.md`; decisions `0001`–`0013`; Stage 3 `PERMISSION_MATRIX.md`.
- **Rule:** Confirmed steps come from decisions and Stage 2 requirements. OPEN steps are shown as gaps, not behavior. No ticket content, refund, compensation, payable, or notification-recipient rule is inferred.

## Journey IDs

| Prefix | Role |
| --- | --- |
| J-A | Super Admin |
| J-O | Bus Operator |
| J-C | Customer |
| J-S | System actor / platform outcome |

---

## 1. Super Admin journeys

### J-A-01 — Verify an operator

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator self-registration is present (no documents are required, `0017`). | Confirmed | `0006`, `0017`; FR-O-01, AC-01 |
| 2 | Operator is recorded as unverified and a verification decision is awaited. | Confirmed core | SRS §2.1; AC-01 |
| 3 | Super Admin reviews the operator's registration details. | Not defined | `0017`; RQ-13 (which details are submitted) |
| 4 | Super Admin approves or rejects verification. | Confirmed | `0006`; FR-A-01, AC-02 |
| 5 | Operator reaches Verified or Rejected state. | Confirmed state names | SRS §2.1 |

**Authorization boundaries**

- Only Super Admin decides verification (`0006`).
- Operator cannot self-verify (`0006`, SRS §5; PM-B-04/PM-B-05 = `None`).
- Super Admin cannot create operators (`0006`).
- Approve/reject authority is confirmed (`0006`, FR-A-01, AC-02), and operators submit no documents (`0017`); what Super Admin reviews to decide is Not defined (RQ-13).
- Rejection reasons, reapplication, and pre-verification capabilities are Not defined / OPEN (RQ-13).
- Sign-in and verified-email gating are Not defined (RQ-33, RQ-20).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Rejected operator reapplies | No reapplication rule; OPEN | RQ-13 |
| Registration details invalid or incomplete | No validation rule; OPEN | RQ-13 |
| Verification notification | Event not among the three confirmed events; no recipient rule | `0011`, RQ-12 |

### J-A-02 — Moderate a listing

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Listing is visible for moderation. | Confirmed narrow view | `0006`, `0010`; FR-A-02, AC-18 |
| 2 | Platform enforces the no-active-bookings guard when a hide/remove action is attempted. | Confirmed guard; definition OPEN | `0010`; FR-A-02, AC-18, VAL-05; RQ-08 |
| 3 | If the platform guard permits, Super Admin may hide or remove the listing. | Confirmed | `0006`, `0010`; FR-A-02, AC-18 |
| 4 | The platform creates an audit entry for the administrative action. | Confirmed | `0006`; FR-A-06, AC-22 |

**Authorization boundaries**

- The platform-enforced guard blocks hiding/removing with active bookings (`0010`, AC-18, FAIL-07); no admin-facing booking-record inspection is granted (RQ-11, RQ-19).
- No credit, settlement, or booking override (`0006`).
- Audit retention/access and broader operator-detail view are OPEN (RQ-11, RQ-19).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Active bookings exist | Platform blocks moderation; no booking closure, compensation, or admin booking-visibility rule | `0010`, RQ-08, RQ-11, RQ-19 |
| “Active” state undefined | OPEN; no state list asserted | RQ-08 |
| Operator disputes moderation | No dispute workflow confirmed | Not defined |

### J-A-03 — Approve a fare change

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator requests a fare change for own route/seat type. | Confirmed request action | `0010`; AC-19 |
| 2 | Super Admin approves the request. | Confirmed approval action | `0010`; FR-A-03, AC-19 |
| 3 | Approved fare change becomes effective. | Confirmed action; scope OPEN | `0010`; RQ-10 |

**Authorization boundaries**

- Operators cannot self-approve (`0010`).
- Fares are fixed per route/seat type and not variable per trip (`0007`).
- Layout and fare lock once tickets are sold (`0010`); exact trigger RQ-09.

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Request rejected | No rejection workflow or reason rule confirmed | RQ-10 |
| Published trips affected by approval | OPEN | RQ-10 |
| Layout change after sale | OPEN; no rule asserted | RQ-09 |

### J-A-04 — Administrative audit

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Super Admin performs a confirmed administrative action. | Confirmed | `0006`; FR-A-06 |
| 2 | The platform creates an audit entry for that action (actor, action, time, affected record). | Confirmed | `0006`; AC-22 |

**OPEN:** audit fields, retention, access scope, and financial audit are unresolved (RQ-11; REC-03 unapproved). No role is granted financial audit access here.

---

## 2. Bus Operator journeys

### J-O-01 — Register and await verification

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator submits registration (no documents, `0017`). | Confirmed | `0006`, `0017`; FR-O-01, AC-01 |
| 2 | Operator is recorded as unverified. | Confirmed | SRS §2.1 |
| 3 | Super Admin approves or rejects verification. | Confirmed | `0006`; FR-A-01 |

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Rejected operator | Reapplication and further capabilities OPEN | RQ-13 |
| Before verification | No pre-verification capability granted | RQ-13 |
| Duplicate identity/registration | Uniqueness rule OPEN | RQ-28 |
| Sign-in / recovery | Not defined | RQ-33, RQ-34 |

### J-O-02 — Manage own routes, templates and schedules

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator creates own routes. | Confirmed | `0002`; FR-O-03, AC-03 |
| 2 | Operator configures reusable bus type and seat layout templates. | Confirmed | `0002`, `0006`; FR-O-04, AC-04 |
| 3 | Operator creates manual and recurring schedules. | Confirmed | `0002`; FR-O-05, AC-05 |
| 4 | Once tickets are sold, layout and fare are locked; the whole template is not necessarily locked. | Confirmed scope; exact trigger OPEN | `0010`; FR-O-04, AC-04, DI-06; RQ-09 |
| 5 | Operator edits only own resources before any confirmed layout/fare lock. | Confirmed Own boundary | Stage 2 FEATURE_MATRIX F-03–F-05 |

**Authorization boundaries**

- Own resources only; cross-operator access denied and recorded (SEC-02, AC-20, FAIL-09).
- Physical bus records and bus-to-trip assignment are Not defined (RQ-35, RQ-36).
- Delete rights for own routes/templates/schedules are Not defined.

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Recurring schedule exception | OPEN | RQ-14 |
| Locked layout/fare change | Exact trigger, affected fields and layout-change behavior OPEN | RQ-09 |
| Fare change | Requires operator request and Super Admin approval | `0010`, RQ-10 |
| Cross-operator attempt | Deny and record | FAIL-09 |

### J-O-03 — Reschedule or cancel an own trip

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator selects an own scheduled trip. | Confirmed Own boundary | `0004`; FR-O-06 |
| 2 | Operator reschedules or cancels the trip after tickets have been sold. | Confirmed | `0004`; FR-O-06, AC-13, AC-14 |
| 3 | On cancellation, confirmed credit attributes apply: automatic, usable with any operator, no expiry, Cholo-funded, commission retained. | Confirmed attributes | `0004`, `0005`, `0009`; FR-X-06 |
| 4 | The reschedule/cancel notification event is triggered. | Confirmed event; recipient/channel mapping OPEN | `0011`; FR-X-08, RQ-12 |

**Authorization boundaries**

- Only own trips.
- No cash refund and no customer-initiated cancellation (`0004`).
- No manual credit override (`0006`).
- Operator booking visibility is Not defined (RQ-40).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Reschedule impact on existing tickets | OPEN | RQ-07 |
| Credit amount / partial redemption / balance | OPEN | RQ-04 |
| Credit liability timing | OPEN / REC-12 | RQ-18, RQ-32 |
| Ticket content or delivery after reschedule | Not defined | RQ-37 |
| Notification recipient | OPEN | RQ-12 |

### J-O-04 — View earnings and request settlement

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Operator views own earnings summary. | Confirmed | `0002`, `0003`; FR-O-07, AC-28 |
| 2 | Operator submits a settlement request. | Confirmed request action | `0003`; FR-O-07 |
| 3 | Request below 5,000 BDT is rejected with a reason. | Confirmed threshold condition | `0011`; AC-16 |
| 4 | Request at or above 5,000 BDT satisfies only the submission-threshold condition. | Confirmed; no payout guarantee | AC-16; RQ-16, RQ-29 |

**Authorization boundaries**

- Operator sees own earnings only.
- No commission snapshot, payable calculation, or reconciliation access is granted (RQ-03, RQ-16; REC-02/REC-11 unapproved).
- No settlement override is confirmed (`0006`); request visibility, approval, payout and payout guarantee are Not defined (RQ-16; PM-E-07, PM-E-13–PM-E-15).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Other eligibility conditions | OPEN | RQ-16, RQ-29 |
| Settlement request visibility / approval | Not defined | RQ-16; PM-E-07, PM-E-13 |
| Payout / payout guarantee | Not defined | RQ-16; PM-E-14, PM-E-15 |
| Duplicate request / payout failure | OPEN | RQ-16, RQ-29 |
| Reconciliation discrepancy | OPEN / REC-11 not mandatory | RQ-16 |
| Financial audit visibility | Not defined | RQ-11 |

### J-O-05 — Request a fare change

Covered in J-A-03 from the operator side: the operator may **request** a fare change for own fares; Super Admin approves. No self-approval is granted (`0010`, AC-19).

---

## 3. Customer journeys

### J-C-01 — Search and select a trip

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Customer supplies route and date. | Confirmed | `0007`; FR-C-01, VAL-01 |
| 2 | Results show endpoints only; intermediate stops hidden. | Confirmed | `0002`, `0010`; FR-C-01 |
| 3 | Customer selects a trip and multiple seats. | Confirmed core | `0007`; FR-C-02, AC-07 |
| 4 | Selected seats remain unconfirmed and are not held at selection; a short hold starts when payment starts. | Confirmed | `0004`, `0019`; FR-C-03 |

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Maximum seats per booking | OPEN | RQ-15 |
| Seat belongs to trip layout | Validation derived; no separate RQ | VAL-02 |
| Guest search access | Confirmed: search is public, no sign-in needed | `0013`; PM-A-07 |
| Guest tries to book | Signing in is required to book; the exact step and sign-in method are Not defined | `0013`; PM-A-08; RQ-33 |
| Sign-in / recovery | Not defined | RQ-33, RQ-34 |

### J-C-02 — Book, pay and confirm

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Customer initiates booking after seat selection. | Confirmed | `0004`; FR-C-03 |
| 2 | Customer pays online at booking; no offline method. | Confirmed | `0007`; FR-C-04 |
| 3 | Payment-status verification confirms success with the provider. | Confirmed | `0003`, `0004`; FR-X-02 |
| 4 | Seat confirmation succeeds. | Confirmed condition | FR-X-02, AC-08 |
| 5 | Booking becomes Confirmed only after both step 3 and step 4. | Confirmed | FR-X-02, AC-08, SRS §2.3/§2.4 |
| 6 | Booking-confirmation notification event is triggered. | Confirmed event; recipient/channel mapping OPEN | `0011`; FR-X-08, AC-21, RQ-12 |

**Authorization boundaries**

- Only Customer may search, book, select seats and pay (Stage 2 FEATURE_MATRIX F-06–F-08).
- Super Admin cannot book tickets (`0006`).
- Operator cannot book tickets through this role.
- No seat is held at selection (`0004`); a short hold applies while paying (`0019`).
- Observing seat availability alone is not sufficient for confirmation (AC-08).
- No refund or compensation is asserted (`0004`).
- Booking-status viewing is distinct from ticket retrieval: booking status remains Not defined (RQ-02; PM-D-05), while retrieval remains OPEN (RQ-38).
- Signing in is required to book (`0013`); the step at which sign-in is requested is Not defined (RQ-33).
- While the customer intends to buy, the platform tells them there is no refund and that credit is issued if the operator cancels the trip (`0013`). Wording and legal sufficiency are OPEN (RQ-17).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Provider payment-status failure | Booking not confirmed; no seat consumed; customer outcome OPEN | `0003`, `0004`; AC-09, FAIL-02; RQ-02 |
| Payment timeout | Booking not confirmed; no seat consumed; closure OPEN | AC-10, FAIL-03; RQ-02 |
| Concurrent successful payments for same seat | Outcome OPEN; no refund/compensation invented | RQ-01, FAIL-11; REC-06 unapproved |
| Success after timeout | Final outcome OPEN | RQ-01, RQ-02, FAIL-12 |
| Conflicting provider statuses | Final booking and financial outcome OPEN | RQ-06, AC-27, FAIL-14 |
| Callback genuineness unestablished / duplicate / delayed | Conditional or OPEN; no final rule asserted | REC-01/REC-04, RQ-06; FAIL-04/05/13 |
| Ticket issuance/content/delivery/retrieval | Not defined | RQ-37, RQ-38 |
| SSLCommerz method options / integration | OPEN / blocked | RQ-31, RQ-30 |

### J-C-03 — Redeem credit on a future booking

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Customer has credit issued automatically after an operator cancellation. | Confirmed attributes | `0004`, `0005`, `0009`; FR-X-06 |
| 2 | Customer applies credit toward the price of a future ticket with any operator. | Confirmed | `0005`, `0009`; FR-C-07, AC-15 |
| 3 | Credit has no expiry. | Confirmed | `0009`; DI-07 |

**Authorization boundaries**

- Only Customer redeems own credit.
- No operator or Super Admin credit override (`0006`).
- No cash refund or general refund right (`0004`, `0009`).

**Alternatives / failures**

| Case | Handling | Ref |
| --- | --- | --- |
| Credit balance visibility | Credit is shown on the customer dashboard | `0013`; PM-E-01 |
| Credit amount basis / partial redemption / remainder | OPEN | RQ-04 |
| Credit applied toward ticket price | Final outcome OPEN; no cap inferred | FAIL-10, RQ-04 |
| Credit liability timing | OPEN / REC-12 | RQ-18, RQ-32 |
| Credit-issued notification recipient | OPEN | RQ-12 |

### J-C-04 — Confirmed notification events and channels (recipient OPEN)

| Step | Action | Classification | Source / ref |
| --- | --- | --- | --- |
| 1 | Three notification events are confirmed: booking confirmation, operator reschedule/cancel, and credit issued. | Confirmed | `0011`; FR-X-08 |
| 2 | In-app and email are confirmed channel families; channel-per-event mapping is not asserted. | Confirmed events/channels; mapping OPEN | `0008`, `0011`; AC-21; RQ-12 |
| 3 | Recipients, including whether Customer receives any event, are not assigned. | OPEN; no receive permission | RQ-12; PM-F-01–PM-F-03 |

This journey documents event/channel confirmation only. It does not grant a receive permission to Customer, Bus Operator, or Super Admin. Retry behavior is REC-07 and not mandatory.

---

## 4. System-actor outcomes

| ID | Outcome | Classification | Source / caveat |
| --- | --- | --- | --- |
| J-S-01 | Payment-status verification confirms success with the provider. | Confirmed success basis | `0003`, `0004`; distinct from callback genuineness. |
| J-S-02 | Booking confirms only after payment-status success and seat confirmation succeeds. | Confirmed | FR-X-02, AC-08. |
| J-S-03 | Operator data isolation enforced; cross-operator access denied and recorded. | Confirmed | SEC-02, FR-X-09, AC-20, FAIL-09. |
| J-S-04 | Commission earned at payment success on total charged including taxes/fees. | Confirmed recognition/base | `0003`, `0005`; distinct from payable posting (RQ-03/RQ-16). |
| J-S-05 | Commission snapshot, reconciliation, financial append-only audit and notification retry. | REC-conditional | REC-02, REC-11, REC-03, REC-07; not mandatory. |
| J-S-06 | Ticket issuance/content/delivery/retrieval and physical-bus/bus-assignment behavior. | Not defined | RQ-37, RQ-38, RQ-35, RQ-36. |

System outcomes are not human-role permissions and do not authorize implementation. Matrix rows PM-D-06, PM-D-07, PM-E-03 and PM-F-07 use `System-only` for this reason.
