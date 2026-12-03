# Product Requirements Document — Cholo

- **Stage:** 2 — Requirements Engineering. **Approved (status recorded 2026-12-01); no implementation authorized.**
- **Sources:** `../../AGENTS.md`, `../../README.md`, Stage 1 discovery (`../01-discovery/`), decision records `0001`–`0011` (`../decisions/`).
- **Classification:** `Confirmed` = decision-supported; `OPEN` = undecided; `REC` = recommendation requiring approval and **not mandatory**; `Not defined` = core gap recorded as an open question.
- **Terminology:** *Payment-status verification* confirms success with the provider. *Callback authentication/verification* confirms a callback is genuine (REC-01/RQ-06). See `SRS.md`.
- **Companions:** `SRS.md`, `FEATURE_MATRIX.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `ACCEPTANCE_CRITERIA.md`, `OPEN_QUESTIONS.md`.

## 1. Purpose

Translate approved Stage 1 discovery into testable requirements without changing policy. Detailed behavior is in `SRS.md`, checks in `ACCEPTANCE_CRITERIA.md`, quality attributes in `NON_FUNCTIONAL_REQUIREMENTS.md`, and unresolved rules in `OPEN_QUESTIONS.md`.

## 2. Scope

In scope: responsive web for Customer, Bus Operator, Super Admin; registration/verification; operator-owned routes, bus types, seat layouts, manual/recurring schedules; route/date search with endpoints only; full-route multi-seat booking with online payment; operator reschedule/cancel; cross-operator credit; commission/earnings/settlements; admin moderation/fare approval; three notification events; administrative audit.

Out of scope (confirmed): stop-to-stop booking (`0002`, `0010`); customer cancellation and cash refunds (`0004`); offline payment (`0007`); admin creation of operators or booking tickets (`0006`); code, schemas, APIs, dependencies, new technology.

Core areas with no confirmed rule are listed as F-21–F-27 below and are **not** requirements.

## 3. Users and goals

| Role | Goal | Source |
| --- | --- | --- |
| Customer | Search, choose seats, pay online, redeem credit; notification events confirmed, receipt Not defined (RQ-12) | `0002`, `0004`, `0007`, `0011` |
| Bus Operator | Register, be verified, manage own routes/bus type-layout templates/schedules, view earnings, request settlement | `0002`, `0006`, `0003`, `0011` |
| Super Admin | Verify, moderate, approve fare changes; administrative-only | `0006`, `0010` |

## 4. Feature inventory

| ID | Feature | Role | Source | SRS ref | AC ref | Status / caveat |
| --- | --- | --- | --- | --- | --- | --- |
| F-01 | Operator self-registration (no documents, `0017`) | Operator | `0006` | FR-O-01 | AC-01 | Confirmed; authentication OPEN RQ-33 |
| F-02 | Operator verification | Admin | `0006` | FR-A-01 | AC-02 | Confirmed; reapplication RQ-13 |
| F-03 | Route management | Operator | `0002` | FR-O-03 | AC-03 | Confirmed |
| F-04 | Bus type / layout templates | Operator | `0006`, `0010` | FR-O-04 | AC-04 | Confirmed post-sale lock; fare approval `0010`; layout-change behavior OPEN RQ-09 |
| F-05 | Manual / recurring schedules | Operator | `0002` | FR-O-05 | AC-05 | Confirmed; exceptions RQ-14 |
| F-06 | Search by route and date | Customer | `0007`, `0010` | FR-C-01 | AC-06 | Confirmed |
| F-07 | Full-route multi-seat selection | Customer | `0002`, `0007` | FR-C-02 | AC-07 | Confirmed core; RQ-01, RQ-15 |
| F-08 | Booking and online payment | Customer | `0004`, `0007` | FR-C-03, FR-C-04, FR-X-01 | AC-08–AC-12, AC-24–AC-27 | Confirmed core; callback authentication REC-01 conditional; failures OPEN |
| F-09 | Payment-status-verified confirmation | Platform | `0003`, `0004` | FR-X-01, FR-X-02 | AC-08, AC-11, AC-24, AC-25 | Confirmed core; callback authentication REC-01; concurrency RQ-01 |
| F-10 | Operator reschedule / cancel | Operator | `0004` | FR-O-06 | AC-13, AC-14 | Confirmed core; RQ-07 |
| F-11 | Credit issuance / redemption | Platform/Customer | `0004`, `0005`, `0009` | FR-X-06, FR-C-07 | AC-14, AC-15, AC-28 | Confirmed attributes; REC-12; RQ-04, RQ-18, RQ-32 |
| F-12 | Commission snapshot | Platform | `0002`, `0003`, `0005` | FR-X-04 | AC-08, AC-17, AC-28 | REC-02; rate/posting RQ-03/RQ-16; no snapshot access granted; not mandatory |
| F-13 | Earnings / settlement request | Operator | `0003`, `0011` | FR-O-07 | AC-16, AC-28 | Confirmed core; lifecycle RQ-16, RQ-29 |
| F-14 | Settlement reconciliation | Platform | `0003` states undecided | FR-X-05 | AC-16, AC-28 | REC-11 / OPEN RQ-16; not mandatory |
| F-15 | Admin moderation | Admin | `0006`, `0010` | FR-A-02 | AC-18 | Confirmed; RQ-08, RQ-11 |
| F-16 | Fare-change approval | Admin | `0010` | FR-A-03 | AC-19 | Confirmed; RQ-10 |
| F-17 | Notifications | Recipients not defined (RQ-12) | `0008`, `0011` | FR-X-08 | AC-21 | Confirmed events/channels; recipients and channel per event RQ-12; REC-07 |
| F-18 | Administrative / financial audit trails | Platform | `0006`, `0009` | FR-A-06, FR-X-07 | AC-22 | Admin confirmed; financial REC-03; RQ-11 |
| F-19 | Operator data isolation | Platform | `0002`, `0006` | FR-X-09 | AC-20 | Confirmed core; RQ-19 |
| F-20 | Responsive web access | All | `0001` | NFR `ACC-01` | AC-23 | Confirmed; target RQ-26 |
| F-21 | Role authentication / sign-in | All | Not in decisions | No FR | No AC | Not defined — RQ-33 |
| F-22 | Account recovery | All | Not in decisions | No FR | No AC | Not defined — RQ-34 |
| F-23 | Physical bus management | Operator | Not in decisions | No FR | No AC | Not defined — RQ-35 |
| F-24 | Bus-to-trip assignment / overlap prevention | Operator | Not in decisions | No FR | No AC | Not defined — RQ-36 |
| F-25 | Ticket issuance / content / delivery | Customer/Operator | Not in decisions | No FR | No AC | Not defined — RQ-37 |
| F-26 | Ticket retrieval | Customer/Operator | Not in decisions | No FR | No AC | Not defined — RQ-38 |
| F-27 | Operator booking visibility | Operator | Not in decisions | No FR | No AC | Not defined — RQ-40 |

## 5. Policy pointers

Policies remain in the decision log and Stage 1 discovery: full-route/hidden stops (`0002`, `0010`); no cancellation/refund (`0004`); commission and settlement (`0003`, `0005`, `0011`); credit attributes (`0004`, `0005`, `0009`); verification/moderation/locking (`0006`, `0010`); identity/locale/notifications (`0008`, `0011`). No policy is inferred from REC rows or open questions.

## 6. Quality, verification, and blockers

See `NON_FUNCTIONAL_REQUIREMENTS.md`. Numeric targets are unapproved (RQ-23–RQ-26). REC items are not mandatory until approved.

**Implementation blockers:** RQ-01 (booking/seat concurrency), RQ-02 (payment failure/timeout), RQ-04 (credit amount/visibility), RQ-06 (callback verification/conflicts), RQ-16 (settlement/reconciliation), RQ-17 (legal review), RQ-18 (accounting/tax), RQ-30 (SSLCommerz setup/compliance). See `OPEN_QUESTIONS.md`.

## 7. Approval status

Approved by the project owner (status recorded 2026-12-01). Open questions and blockers remain open; no implementation is authorized.
