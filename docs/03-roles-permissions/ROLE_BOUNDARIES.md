# Role Boundaries — Cholo Stage 3

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No implementation authorized.**
- **Sources:** `0001`–`0013`; Stage 2 `SRS.md`, `FEATURE_MATRIX.md`, `PRD.md`, `OPEN_QUESTIONS.md`; Stage 3 `ACTORS.md`.
- **Classification:** `Confirmed` = decision-supported. `OPEN` / `Not defined` = no permission granted.

## 1. Customer — ROLE-C

### Confirmed responsibilities

| Area | Confirmed boundary | Source / requirement |
| --- | --- | --- |
| Search | Search trips by route and date. Show endpoints only; intermediate stops are hidden. Search is public (no sign-in). | `0007`, `0010`, `0013`; FR-C-01, AC-06 |
| Selection | Select a trip and multiple seats; full route only; customer chooses seats. No seat is held at selection. | `0002`, `0004`, `0007`; FR-C-02, AC-07 |
| Booking and payment | Initiate booking after selection; pay online at booking; no offline method. Signing in is required to book. | `0004`, `0007`, `0013`; FR-C-03, FR-C-04 |
| Confirmation | Booking confirms only after payment-status verification confirms success with the provider and seat confirmation succeeds. | `0003`, `0004`; FR-X-02, AC-08 |
| Credit | Redeem operator-cancellation credit toward a future ticket with any operator; no expiry. The credit is shown on the customer dashboard. | `0004`, `0005`, `0009`, `0013`; FR-C-07, AC-15 |
| Purchase notice | While intending to buy, the customer is told there is no refund and that an operator-cancelled trip gives credit usable on a next purchase. Wording and legal sufficiency are OPEN. | `0013`; RQ-17 |
| Locale | English-only experience; Asia/Dhaka with 12-hour display. | `0008`, `0011`; ACC-02 |
| Notification events | Booking confirmation, operator reschedule/cancel, and credit issued are confirmed events using in-app and/or email channels. Recipients and channel mapping are OPEN. | `0011`; FR-X-08, AC-21; RQ-12 |

### Not granted / OPEN

- No customer cancellation and no cash refund (`0004`; BR-02).
- No operator or administrative action (`0002`, `0006`).
- No cross-operator data access; isolation rule applies to all roles (SEC-02, FR-X-09, AC-20).
- Ticket issuance, content, delivery, and retrieval are Not defined (RQ-37, RQ-38).
- Booking-status visibility is Not defined (RQ-02); credit amount basis, partial redemption and remainder are OPEN (RQ-04).
- Stage 2 “own bookings/credit” wording is treated as data-isolation context only; no booking-status viewing permission is granted (PC-19); credit-balance visibility is decided in `0013`.
- Notification receipt and channel-per-event mapping are OPEN (RQ-12).
- Sign-in, account creation, recovery, credential/session handling and verified-email gating are Not defined (RQ-33, RQ-34, RQ-21, RQ-20).
- Payment method options within SSLCommerz are OPEN (RQ-31); payment integration blocked (RQ-30).

## 2. Bus Operator — ROLE-O

### Confirmed responsibilities

| Area | Confirmed boundary | Source / requirement |
| --- | --- | --- |
| Onboarding | Self-register (no documents required, `0017`); recorded as unverified pending Super Admin decision. | `0006`, `0002`; FR-O-01, AC-01 |
| Routes | Create and manage own routes. | `0002`; FR-O-03, AC-03 |
| Fleet templates | Configure own reusable bus types and seat layouts. Only layout and fare lock once tickets are sold; the whole template is not necessarily locked. | `0002`, `0006`, `0010`; FR-O-04, AC-04 |
| Schedules | Create manual and recurring schedules. | `0002`; FR-O-05, AC-05 |
| Trip changes | Reschedule or cancel own trips after tickets are sold; operator cancellation applies confirmed credit attributes. | `0004`, `0005`, `0009`; FR-O-06, AC-13, AC-14 |
| Fares | Request fare changes; Super Admin approves. Operator cannot self-approve. | `0010`; FR-A-03, AC-19 |
| Earnings and settlement | View own earnings summary; request settlement. Minimum threshold is 5,000 BDT for submission only. | `0003`, `0011`; FR-O-07, AC-16, AC-28 |
| Isolation | Access only own operational data; cross-operator access denied and recorded. | `0002`, `0006`; FR-X-09, AC-20, FAIL-09 |

### Not granted / OPEN

- No physical bus management; templates are not physical bus records (RQ-35).
- No bus-to-trip assignment or overlap-prevention rule is decided (RQ-36).
- No booking visibility for own trips is granted; scope is OPEN (RQ-40).
- No verification decision, listing moderation, or fare approval power; self-verification is denied (`0006`, SRS §5; PM-B-04/PM-B-05 = `None`).
- No creation of operators and no ticket booking (Stage 2 SRS §5; Feature Matrix F-06–F-08). The `0006` denial of these actions is stated for Super Admin.
- No credit or settlement override (`0006`); no broader settlement eligibility beyond the confirmed threshold (RQ-16, RQ-29). Settlement request visibility, approval, payout execution and payout guarantee are Not defined (PM-E-07, PM-E-13–PM-E-15).
- No commission snapshot or payable-calculation access is granted; snapshot REC-02 and payable posting RQ-03/RQ-16 remain unresolved.
- Ticket content, delivery and retrieval are Not defined (RQ-37, RQ-38).
- Pre-verification capabilities, rejected-operator reapplication and status visibility are OPEN (RQ-13).
- Exact lock trigger, affected fields, layout-change behavior and fare-change scope are OPEN (RQ-09, RQ-10).
- Reschedule impact on existing tickets is OPEN (RQ-07).
- Sign-in, account creation, recovery, credential/session handling and verified-email gating are Not defined (RQ-33, RQ-34, RQ-21, RQ-20).
- Notification receipt and channel-per-event mapping are OPEN (RQ-12).

## 3. Super Admin — ROLE-A

### Confirmed responsibilities

| Area | Confirmed boundary | Source / requirement |
| --- | --- | --- |
| Verification | Approve or reject operator verification. | `0006`; FR-A-01, AC-02 |
| Verification evidence | None: operators submit no documents (`0017`). | PM-B-03 |
| Moderation | Hide or remove listings when the platform guard confirms no active bookings. | `0006`, `0010`; FR-A-02, AC-18 |
| Fare approval | Approve operator-requested fare changes. | `0010`; FR-A-03, AC-19 |
| Audit | Own administrative actions produce audit entries, created by the platform. | `0006`; FR-A-06, AC-22 |
| Language | English-only Super Admin experience. | `0011`; ACC-02 |

### Explicit denies

| Denied action | Source |
| --- | --- |
| Create operators | `0006`; Stage 2 SRS §5 |
| Book tickets | `0006`; Stage 2 SRS §5 |
| Hide/remove a listing with active bookings | `0010`; FR-A-02, AC-18 |

### Not granted / OPEN

- Access to operator operational detail beyond listing-level moderation is Not defined (RQ-19).
- Access to operator financial data, commission snapshots, payable records and financial audit records is Not defined (RQ-11, RQ-19; REC-02, REC-03 remain unapproved).
- Settlement request visibility, approval, payout execution and payout guarantee are Not defined (RQ-16; PM-E-07, PM-E-13–PM-E-15); no override is confirmed (`0006`).
- Override of cancellation credits or settlements is Not defined: `0006` records that none is confirmed (PM-E-04).
- Operators submit no verification documents (`0017`), so evidence retention and access no longer apply.
- The moderation guard is platform-enforced; no booking-record inspection permission is granted (J-A-02; RQ-11, RQ-19).
- Definition of “active bookings” is OPEN (RQ-08).
- Fare-change effective scope is OPEN (RQ-10).
- Audit retention, access scope and fields are OPEN (RQ-11).
- Notification receipt and channel-per-event mapping are OPEN (RQ-12).
- Sign-in, account creation, recovery, credential/session handling and verified-email gating are Not defined (RQ-33, RQ-34, RQ-21, RQ-20).

## 4. Confirmed technology decisions (`0012`)

The project owner confirmed Better Auth for authentication and Resend for email delivery (`0012`). MongoDB remains the confirmed database (`0001`).

These decisions do **not** establish:

- who can sign in, how accounts are provisioned, or how roles are assigned (RQ-33, RQ-21);
- account recovery behavior (RQ-34);
- which actions require verified email first (RQ-20);
- email and phone retention (RQ-22);
- which recipient receives which notification on which channel (RQ-12);
- compatibility with Express.js, MongoDB and Vercel, which is evaluated in Stage 5;
- any schema, API, dependency installation, or implementation behavior.

## 5. Hard authorization boundaries

1. Role-based access enforcement is required for role-scoped actions (SEC-01).
2. Operator data isolation is required; cross-operator access is denied and recorded (SEC-02, FR-X-09, AC-20, FAIL-09).
3. Super Admin is administrative-only and cannot create operators or book tickets (`0006`).
4. No Super Admin override of credits or settlements is confirmed (`0006`).
5. Customers cannot cancel bookings or receive cash refunds (`0004`).
6. A seat is not held at selection (a short hold applies while paying, `0019`); booking confirmation requires provider payment-status success and successful seat confirmation (`0004`, FR-X-02).
7. Listing moderation is guarded by “no active bookings” (`0010`); the definition is OPEN (RQ-08).
8. Fare changes require operator request plus Super Admin approval (`0010`); effective scope OPEN (RQ-10).
9. Ticket issuance, content, delivery and retrieval are core gaps; no role is granted ticket access by implication (RQ-37, RQ-38).
10. `Not defined` and OPEN entries grant no access.
