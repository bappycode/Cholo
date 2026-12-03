# Permission Matrix — Cholo Stage 3

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No implementation authorized.**
- **Sources:** Stage 2 `FEATURE_MATRIX.md`, `SRS.md` §5, `ACCEPTANCE_CRITERIA.md`, `OPEN_QUESTIONS.md`; decisions `0001`–`0013`; Stage 3 `ROLE_BOUNDARIES.md`.
- **Rule:** `None` is reserved for confirmed role-scope denials. `Not defined`, `System-only` and `OPEN` grant no human-role permission. REC items are conditional and are not mandatory gates. No role receives a permission by implication.

## Access legend

| Value | Meaning |
| --- | --- |
| Full | May perform the action within the role’s confirmed scope. |
| Own | May perform the action only on resources confirmed as owned by that actor. |
| Approve / Reject | The confirmed narrow decision action only. |
| Request | May submit a request; does not grant approval or payout. |
| Receive | May receive the event only if a recipient rule is confirmed. |
| Execute / Pay | The confirmed customer payment action only. |
| None | No access, used only where a confirmed decision or Stage 2 matrix explicitly denies the role. |
| Not defined (RQ-xx) | Unresolved or no confirmed permission rule; no access is granted. |
| System-only | Platform action or outcome; not a human-role permission and grants no access. |
| Conditional (REC-xx) | Proposed behavior only; not a mandatory gate. |

## A. Account and access entry

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-A-01 | Sign in / authenticate | Full | Full | Full | SEC-01; `0012`, `0019` | Email and password, and Google (`0019`). Other sign-in rules open (RQ-33). |
| PM-A-02 | Create account / role provisioning | Not defined (RQ-33) | Not defined (RQ-33) | Not defined (RQ-33) | Stage 2 F-21 | Operator self-registration (PM-B-01) is separate and confirmed. |
| PM-A-03 | Account recovery | Full | Full | Full | SEC-07; `0019` | Recovery by emailed link (`0019`). Other recovery rules open (RQ-34). |
| PM-A-04 | Credential / session / token handling | Not defined (RQ-21) | Not defined (RQ-21) | Not defined (RQ-21) | SEC-07 | No behavior asserted. |
| PM-A-05 | Require verified email before sensitive actions | Required | Required | Not defined (RQ-20) | `0008`, `0019`; SEC-03 | Verified email is required before booking, paying and operator registration (`0019`). Other gated actions open (RQ-20). |
| PM-A-06 | Guest access | Not defined (RQ-33) | Not defined (RQ-33) | Not defined (RQ-33) | Stage 3 ACTORS; `0013` | Guest permissions are defined in A2 (PM-A-07–PM-A-09). The role columns here remain Not defined. |

### A2. Unauthenticated visitor (ACT-GUEST) — `0013`

| ID | Action | Guest | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- |
| PM-A-07 | Search trips by route and date; view a trip's seat availability (read only) | Full | `0013`, `0017`; FR-C-01, AC-06 | Search is public. Same endpoints-only results as PM-D-01. Guests may also see which seats are available, read only (`0017`). |
| PM-A-08 | Select seats, initiate booking, pay | None | `0013` | Signing in is required to book. The exact step at which sign-in is requested and the sign-in method are Not defined (RQ-33). |
| PM-A-09 | Any other action | Not defined (RQ-33) | `0013` | No other guest permission is granted. |

## B. Operator onboarding and verification

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-B-01 | Submit self-registration (no documents required, `0017`) | None | Full | None | `0006`; FR-O-01, AC-01; Stage 2 F-01 | Confirmed. Recorded as unverified pending decision. |
| PM-B-02 | View own verification status | None | Not defined (RQ-13) | Not defined (RQ-13) | Stage 2 F-02; RQ-13 | Status visibility unresolved. |
| PM-B-03 | View submitted verification evidence | None | None | None | `0017` | Withdrawn: operators submit no documents, so there is no evidence to view. Replaces the evidence-view permission of `0013`. |
| PM-B-04 | Approve operator verification | None | None | Approve | `0006`; FR-A-01, AC-02; SRS §5 | Operator self-verification denied (J-A-01, ROLE_BOUNDARIES); Super Admin decision confirmed. RQ-13 remains OPEN for other onboarding gaps. |
| PM-B-05 | Reject operator verification | None | None | Reject | `0006`; FR-A-01, AC-02; SRS §5 | Operator self-verification denied (J-A-01, ROLE_BOUNDARIES); Super Admin decision confirmed. RQ-13 remains OPEN for other onboarding gaps. |
| PM-B-06 | Reapply after rejection | None | Not defined (RQ-13) | Not defined (RQ-13) | RQ-13 | Reapplication unresolved. |
| PM-B-07 | Operate before verification | None | Not defined (RQ-13) | None | RQ-13 | No pre-verification capability granted. |
| PM-B-08 | Create operator account administratively | None | None | None | `0006`; Stage 2 SRS §5 | Explicitly not granted to Super Admin. |

## C. Routes, templates, schedules and moderation

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-C-01 | View published trip search results | Full | Not defined (RQ-19) | Not defined (RQ-19) | `0007`, `0010`; FR-C-01, AC-06 | Customer search confirmed. Other roles’ public-listing visibility unresolved. |
| PM-C-02 | View own routes / templates / schedules | None | Own | Listing view for moderation only; other view Not defined (RQ-19) | `0002`, `0006`; FR-O-03/04/05, FR-A-02 | Ownership confirmed. |
| PM-C-03 | Create own routes / templates / schedules | None | Own | Not defined (RQ-19) | `0002`, `0006`; FR-O-03/04/05, AC-03/04/05; Stage 2 F-03/F-04 | Confirmed for operator own resources; admin detail view Not defined. |
| PM-C-04 | Edit own routes / templates / schedules | None | Own, guarded (layout/fare only) | Not defined (RQ-19) | `0006`, `0010`; FR-O-04, AC-04, DI-06; Stage 2 F-04 | Only layout and fare are confirmed locked once tickets are sold; the whole template is not necessarily locked. Exact trigger, affected fields and layout-change behavior OPEN RQ-09; fare scope RQ-10. |
| PM-C-05 | Delete own routes / templates / schedules | Not defined | Not defined | Not defined | No confirmed rule | “Manage” does not confirm delete; no role is granted a delete permission. |
| PM-C-06 | Manage physical bus records | None | Not defined (RQ-35) | Not defined (RQ-35) | Stage 2 F-23 | Templates are not physical buses. |
| PM-C-07 | Assign bus to trip / prevent overlaps | None | Not defined (RQ-36) | Not defined (RQ-36) | Stage 2 F-24 | No assignment rule. |
| PM-C-08 | Hide / remove listing | None | Not defined (RQ-19) | Full only when no active bookings | `0006`, `0010`; FR-A-02, AC-18, FAIL-07; Stage 2 F-15 | Platform-enforced guard; “active bookings” definition OPEN RQ-08. Operator moderation permission not defined. |
| PM-C-09 | View cross-operator private data | None | None | Not defined (RQ-19) | `0002`, `0006`; SEC-02, FR-X-09, AC-20, FAIL-09 | Cross-operator access denied and recorded. |
| PM-C-10 | Request fare change | None | Request own | Not defined | `0010`; AC-19 | Operator cannot approve own request. |
| PM-C-11 | Approve fare change | None | None | Approve | `0010`; FR-A-03, AC-19 | Effective scope OPEN RQ-10. |
| PM-C-12 | View fare-request status | None | Not defined (RQ-10) | Not defined (RQ-10) | RQ-10 | No status rule confirmed. |

## D. Booking, payment and trip changes

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-D-01 | Search trips by route and date | Full | None | None | `0007`, `0010`; FR-C-01 | Endpoints only. |
| PM-D-02 | Select trip and multiple seats | Full | None | None | `0002`, `0007`; FR-C-02 | Full route only; seat limit OPEN RQ-15. No hold at selection (a short hold starts when payment starts, `0019`). |
| PM-D-03 | Initiate booking | Full | None | None | `0004`; FR-C-03 | No seat confirmed at initiation. |
| PM-D-04 | Pay online at booking | Execute / Pay | None | None | `0007`; FR-C-04 | SSLCommerz provider (`0003`); integration RQ-30; method options RQ-31. |
| PM-D-05 | View own booking status before closure | Not defined (RQ-02) | Not defined (RQ-40) | Not defined (RQ-11, RQ-19) | SRS §2.4, §5; RQ-02, RQ-40 | Pending/failure/closure states OPEN. Booking status is distinct from ticket retrieval (RQ-38); no viewing permission granted. |
| PM-D-06 | Confirm booking | System-only | System-only | System-only | FR-X-02, AC-08 | System outcome after provider payment-status success and seat confirmation succeeds; no human-role permission. |
| PM-D-07 | Authenticate callback genuineness | System-only | System-only | System-only | FR-X-01, SEC-04; REC-01/RQ-06 | System action only; REC-01 unapproved. Distinct from payment-status verification. |
| PM-D-08 | Reschedule own trip | None | Own | Listing state view for moderation only | `0004`; FR-O-06, AC-13 | Ticket impact OPEN RQ-07. |
| PM-D-09 | Cancel own trip | None | Own | Listing state view for moderation only | `0004`, `0011`; FR-O-06, AC-14 | Credit attributes applied; amount OPEN RQ-04. |
| PM-D-10 | Cancel a booking as customer | None | None | None | `0004`; BR-02 | No customer cancellation. |
| PM-D-11 | Delete a booking | Not defined | Not defined | Not defined | `0004`, `0006`; FR-A-02 | No confirmed delete path; deletion is not a confirmed cancellation or ticket action. |
| PM-D-12 | View bookings for own trips | None | Not defined (RQ-40) | Not defined (RQ-11, RQ-19) | Stage 2 F-27; RQ-40 | No booking visibility granted. |
| PM-D-13 | Issue ticket | Not defined (RQ-37) | Not defined (RQ-37) | Not defined (RQ-37) | RQ-37 | No ticket-generation behavior asserted. |
| PM-D-14 | Retrieve ticket | Not defined (RQ-38) | Not defined (RQ-38) | Not defined (RQ-38) | Stage 2 F-26 | Retrieval core gap. |

## E. Credit, earnings, settlement and financial records

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-E-01 | View own credit balance | Own | None | None | FR-C-07, DI-07; `0013` | The credit is shown on the customer dashboard (`0013`). Amount basis, partial redemption and remainder remain OPEN (RQ-04). |
| PM-E-02 | Redeem own credit toward a future ticket | Own | None | None | `0004`, `0005`, `0009`; FR-C-07, AC-15 | Any operator; no expiry. Amount and remainder OPEN RQ-04. |
| PM-E-03 | Issue operator-cancellation credit | System-only | System-only | System-only | FR-X-06, AC-14; `0004`, `0005`, `0009` | System outcome with confirmed attributes; no human-role permission. |
| PM-E-04 | Override or reverse credit | None | None | Not defined | `0006`; Stage 2 SRS §5 | Customer and Operator denial per SRS §5. Super Admin override is not confirmed (`0006`), so it is not granted. |
| PM-E-05 | View own earnings summary | None | Own | Not defined (RQ-11, RQ-19) | `0002`, `0003`; FR-O-07, AC-28 | Own summary only. |
| PM-E-06 | Request settlement | None | Own, 5,000 BDT minimum | Not defined (RQ-11, RQ-19) | `0003`, `0011`; FR-O-07, AC-16 | Submission only; viewing, approval, payout and payout guarantee are distinct and unresolved. |
| PM-E-07 | Approve settlement request | Not defined (RQ-16) | Not defined (RQ-16) | Not defined (RQ-16) | AC-16; RQ-16 | Approval authority unresolved; threshold is not approval. |
| PM-E-08 | View commission snapshot | None | Not defined (RQ-03, RQ-16) | Not defined (RQ-11, RQ-19) | FR-X-04; REC-02 | REC-02 not mandatory; no access granted. |
| PM-E-09 | Calculate/post operator payable | None | Not defined (RQ-03, RQ-16) | Not defined (RQ-11, RQ-16) | SRS §2.7; RQ-03, RQ-16 | No payable posting rule confirmed. |
| PM-E-10 | Reconcile settlement records | None | Not defined (RQ-16) | Not defined (RQ-11, RQ-16) | FR-X-05; REC-11/RQ-16 | REC-11 not mandatory. |
| PM-E-11 | View financial audit records | None | Not defined (RQ-11) | Not defined (RQ-11) | FR-X-07; REC-03 | Financial audit REC-03 unapproved. |
| PM-E-12 | Delete / edit financial audit entries | Not defined (RQ-05, RQ-11) | Not defined (RQ-05, RQ-11) | Not defined (RQ-05, RQ-11) | REC-03/RQ-05 | Append-only is proposed only; no confirmed delete/edit permission rule. |
| PM-E-13 | View settlement request | Not defined (RQ-16) | Not defined (RQ-16) | Not defined (RQ-16) | AC-16; RQ-16, RQ-11, RQ-19 | Request visibility is distinct from submission and approval; no permission granted. |
| PM-E-14 | Execute payout | Not defined (RQ-16) | Not defined (RQ-16) | Not defined (RQ-16) | AC-16; RQ-16 | Payout execution unresolved; no guarantee. |
| PM-E-15 | Guarantee payout | Not defined (RQ-16) | Not defined (RQ-16) | Not defined (RQ-16) | AC-16; RQ-16 | No payout guarantee confirmed. |

## F. Notifications and audit

| ID | Action | Customer | Bus Operator | Super Admin | Source / ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| PM-F-01 | Receive booking-confirmation notification | Not defined (RQ-12) | Not defined (RQ-12, RQ-40) | Not defined (RQ-12) | `0011`; FR-X-08, AC-21 | Event confirmed; recipient unassigned. |
| PM-F-02 | Receive reschedule/cancel notification | Not defined (RQ-12) | Not defined (RQ-12) | Not defined (RQ-12) | `0011`; FR-X-08 | Event confirmed; recipient unassigned. |
| PM-F-03 | Receive credit-issued notification | Not defined (RQ-12) | Not defined (RQ-12) | Not defined (RQ-12) | `0011`; FR-X-08 | Event confirmed; recipient unassigned. |
| PM-F-04 | Configure event-to-channel mapping | Not defined (RQ-12) | Not defined (RQ-12) | Not defined (RQ-12) | RQ-12 | No role granted; mapping unresolved. |
| PM-F-05 | Audit entry created for an administrative action | None | None | System-only | `0006`; FR-A-06, AC-22 | The platform creates the entry (actor, action, time, affected record) when a Super Admin action completes. Super Admin is the audited actor, not the recorder. Access to the records is PM-F-06. |
| PM-F-06 | View administrative audit records | None | None | Not defined (RQ-11) | FR-A-06, AC-22 | Retention and access OPEN RQ-11. |
| PM-F-07 | Log/retry failed notifications | System-only | System-only | System-only | REC-07/RQ-12 | Conditional system behavior only; not a human-role permission. |

## G. Delete / remove summary

| Resource | Customer | Bus Operator | Super Admin | Confirmed rule |
| --- | --- | --- | --- | --- |
| Booking | Not defined | Not defined | Not defined | Customer cancellation denied (`0004`); booking-record deletion is Not defined for every role (PM-D-11). |
| Route / template / schedule | Not defined | Not defined | Not defined | “Manage” does not confirm delete; no confirmed delete rule. |
| Listing | None | Not defined (RQ-19) | Full, guarded | Hide/remove only with no active bookings (`0010`); definition RQ-08. Operator moderation permission not defined. |
| Credit record | Not defined (RQ-04, RQ-18, RQ-32) | Not defined (RQ-04, RQ-18, RQ-32) | Not defined (RQ-04, RQ-18, RQ-32) | No override confirmed (`0006`); record delete/edit rule not defined. |
| Settlement record | Not defined (RQ-16, RQ-29) | Not defined (RQ-16, RQ-29) | Not defined (RQ-16, RQ-29) | Lifecycle OPEN RQ-16/RQ-29. |
| Audit entry | Not defined (RQ-05, RQ-11) | Not defined (RQ-05, RQ-11) | Not defined (RQ-05, RQ-11) | Financial append-only REC-03 not approved; delete/edit access not defined. |
| Account / personal data | Not defined (RQ-33, RQ-22) | Not defined (RQ-33, RQ-22) | Not defined (RQ-33, RQ-22) | Retention/deletion OPEN RQ-22. |

## H. Authorization boundary notes

1. Role-based access enforcement is required (SEC-01), but no sign-in rule is decided (RQ-33).
2. Operator isolation is confirmed; cross-operator access is denied and recorded (SEC-02, AC-20, FAIL-09).
3. Super Admin cannot create operators or book tickets (`0006`); no override of credits or settlements is confirmed.
4. All financial snapshot, payable, reconciliation, and financial-audit permissions are unresolved or REC-conditional; none is granted here.
5. All notification receipt permissions are OPEN under RQ-12, despite confirmed events and channels under `0011`.
6. No permission is created for ticket issuance/retrieval, physical buses, bus-trip assignment, or operator booking visibility.
7. `System-only` rows describe platform actions or outcomes and grant no human-role permission.
