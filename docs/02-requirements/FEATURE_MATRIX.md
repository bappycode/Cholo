# Feature Matrix — Cholo

- **Stage:** 2 — Requirements Engineering. **Approved (status recorded 2026-12-01).** Access levels express requirements, not implemented screens or APIs.
- **Sources:** Decision records `0001`–`0011`; behavior in `SRS.md`; checks in `ACCEPTANCE_CRITERIA.md`.
- **Rule:** `Not defined` is used wherever an access policy is unresolved. No role is granted access by implication.
- **Terminology:** *Payment-status verification* confirms success with the provider. *Callback authentication/verification* confirms a callback is genuine (REC-01/RQ-06). See `SRS.md`.

## Access legend

- **Full** — may perform the action within the role's permitted scope.
- **Own** — may perform only on resources owned by that actor.
- **Approve / Request / Receive** — the confirmed narrow action only.
- **None** — no access.
- **Not defined (RQ-xx)** — unresolved; **no access is granted** by this document.

## Matrix

| ID | Feature | Customer | Bus Operator | Super Admin | Source | SRS ref | AC ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F-01 | Operator self-registration (no documents, `0017`) | None | Full | None | `0006` | FR-O-01 | AC-01 | Confirmed; authentication RQ-33 |
| F-02 | Operator verification decision | None | Not defined (RQ-13) | Approve / Reject | `0006` | FR-A-01 | AC-02 | Confirmed decision; reapplication RQ-13 |
| F-03 | Route creation and management | None | Own | Listing view for moderation only; other view Not defined (RQ-19) | `0002`, `0006`, `0010` | FR-O-03, FR-A-02 | AC-03, AC-18 | Moderation guarded |
| F-04 | Bus type / layout templates | None | Own | Not defined (RQ-19) | `0006`, `0010` | FR-O-04 | AC-04 | Post-sale lock confirmed; fare approval `0010`; layout-change behavior RQ-09 |
| F-05 | Manual / recurring schedules | None | Own | Not defined (RQ-19) | `0002` | FR-O-05 | AC-05 | Exceptions RQ-14 |
| F-06 | Trip search by route and date | Full | None | None | `0007`, `0010` | FR-C-01 | AC-06 | Endpoints only |
| F-07 | Full-route seat selection | Full | None | None | `0002`, `0007` | FR-C-02 | AC-07 | Seat limit RQ-15 |
| F-08 | Booking and online payment | Full | None | None | `0004`, `0007` | FR-C-03, FR-C-04, FR-X-01 | AC-08–AC-12, AC-24–AC-27 | Callback authentication REC-01 conditional; failures RQ-01/02/06 |
| F-09 | Booking confirmation | Confirmation event triggered (`0011`); recipient Not defined (RQ-12); ticket retrieval Not defined (RQ-38) | Not defined (RQ-12, RQ-40) | Not defined (RQ-12) | `0003`, `0004`, `0011` | FR-X-01, FR-X-02 | AC-08, AC-11, AC-24, AC-25 | Confirmation follows payment-status verification; callback authentication REC-01 |
| F-10 | Operator reschedule / cancellation | Notification recipient Not defined (RQ-12) | Own | Listing state view for moderation only | `0004`, `0010`, `0011` | FR-O-06 | AC-13, AC-14 | Ticket impact RQ-07 |
| F-11 | Credit issuance / redemption | Redeem own; balance shown on customer dashboard (`0013`) | None | None | `0004`, `0005`, `0009`, `0013` | FR-X-06, FR-C-07 | AC-14, AC-15, AC-28 | REC-12; amount RQ-04; accounting RQ-18/32 |
| F-12 | Commission snapshot | None | Own earnings summary confirmed (`0002`, `0003`); snapshot/payable calculation Not defined (RQ-03, RQ-16) | Not defined (RQ-11, RQ-19) | `0002`, `0003`, `0005` | FR-X-04 | AC-08, AC-17, AC-28 | REC-02; no snapshot access granted; rate/posting RQ-03/RQ-16; not mandatory |
| F-13 | Earnings / settlement request | None | Own | Not defined (RQ-11, RQ-19) | `0003`, `0011` | FR-O-07 | AC-16, AC-28 | Minimum 5,000 BDT; lifecycle RQ-16 |
| F-14 | Settlement reconciliation | None | Not defined (RQ-16) | Not defined (RQ-11, RQ-16) | `0003` | FR-X-05 | AC-16, AC-28 | REC-11 / OPEN RQ-16; not mandatory |
| F-15 | Admin listing moderation | None | Not defined (RQ-19) | Full, only if no active bookings | `0006`, `0010` | FR-A-02 | AC-18 | Audit retention RQ-11 |
| F-16 | Admin fare-change approval | None | Request own | Approve | `0010` | FR-A-03 | AC-19 | Effective scope RQ-10 |
| F-17 | Notifications (in-app/email channels) | Not defined (RQ-12) | Not defined (RQ-12) | Not defined (RQ-12) | `0008`, `0011` | FR-X-08 | AC-21 | Events/channels confirmed; recipients and channel per event OPEN RQ-12; retry REC-07 |
| F-18 | Administrative / financial audit | None | Not defined (RQ-11) | Own admin actions; access scope Not defined (RQ-11) | `0006`, `0009` | FR-A-06, FR-X-07 | AC-22 | Admin confirmed; financial REC-03 |
| F-19 | Operator data isolation | None | Own data only | Not defined (RQ-19) | `0002`, `0006` | FR-X-09 | AC-20 | Public-listing visibility RQ-19 |
| F-20 | Responsive web access | Full | Full | Full | `0001` | NFR `ACC-01` | AC-23 | Conformance target RQ-26 |
| F-21 | Role authentication / sign-in | Not defined (RQ-33) | Not defined (RQ-33) | Not defined (RQ-33) | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-22 | Account recovery | Not defined (RQ-34) | Not defined (RQ-34) | Not defined (RQ-34) | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-23 | Physical bus management | None | Not defined (RQ-35) | Not defined (RQ-35) | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-24 | Bus-to-trip assignment / overlap prevention | None | Not defined (RQ-36) | Not defined (RQ-36) | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-25 | Ticket issuance / content / delivery | Not defined (RQ-37) | Not defined (RQ-37) | None | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-26 | Ticket retrieval | Not defined (RQ-38) | Not defined (RQ-38) | None | Not in decisions | No FR | No AC | Core gap; no requirement |
| F-27 | Operator booking visibility | None | Not defined (RQ-40) | Not defined (RQ-40) | Not in decisions | No FR | No AC | Core gap; no requirement |

## Role boundary summary

- **Customer:** search, book, pay, redeem credit; notification events are confirmed but receipt is not assigned (`0011`, RQ-12). No cancellation, no refund. Credit balance is shown on the customer dashboard (`0013`); credit amount basis remains open (RQ-04). Search is public and booking requires sign-in (`0013`). Ticket content/retrieval and sign-in/recovery mechanics are not defined (RQ-33, RQ-34, RQ-37, RQ-38).
- **Bus Operator:** manage only own routes, bus type/layout templates, and schedules; may reschedule/cancel own trips and request settlement/fare changes. Cross-operator access denied. Physical bus records/management, bus-to-trip assignment, booking visibility, notification receipt, sign-in, and recovery are not defined or granted (RQ-35, RQ-36, RQ-40, RQ-12, RQ-33, RQ-34).
- **Super Admin:** verify operators, moderate listings under the booking guard, approve fare changes, audit own actions. Cannot create operators or book tickets (`0006`). Access to operator operational/financial detail, audit scope, notification receipt, and sign-in are not defined (RQ-19, RQ-11, RQ-12, RQ-33). No credit or settlement override is confirmed (`0006`).
