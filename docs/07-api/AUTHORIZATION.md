# API Authorization — Cholo Stage 7

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 3 `PERMISSION_MATRIX.md`, `ROLE_BOUNDARIES.md`; Stage 2 `NON_FUNCTIONAL_REQUIREMENTS.md` (SEC-01, SEC-02); `ENDPOINTS.md`; decisions `0006`, `0013`.
- **Rule:** an endpoint is allowed for a role only where the Stage 3 matrix grants the action. `Not defined`, `None` and `System-only` rows grant no endpoint (section 3). Roles are enforced on the server only (SEC-01).

## 1. Endpoint by role

`Y` = allowed. `Own` = allowed on the caller's own records only. `-` = refused. `S` = system action, no human caller.

| Endpoint | Guest | Customer | Operator | Super Admin | Rule |
| --- | --- | --- | --- | --- | --- |
| `API-P-01` search | Y | Y | - | - | Public (`0013`). Operator and admin access to search is `Not defined` (PM-C-01, RQ-19), so it is refused. |
| `API-C-01` seats | Y | Y | - | - | PM-A-07, PM-D-02 (`0017`). Guests view only; selecting seats needs sign-in (PM-A-08). |
| `API-C-02` create booking | - | Y | - | - | PM-D-03. |
| `API-C-03` start payment | - | Own | - | - | PM-D-04. |
| `API-C-04` read booking | - | Own | - | - | PM-D-05 (`0017`). |
| `API-C-05` credit balance | - | Own | - | - | PM-E-01. |
| `API-S-01`, `API-S-02` provider | S | S | S | S | PM-D-06, PM-D-07. No session; trust comes only from the validation call. |
| `API-O-01`, `API-O-02` onboarding | - | - | Own | - | PM-B-01. Operator not yet `Verified`. |
| `API-O-10`–`API-O-13` routes | - | - | Own, `Verified` | - | PM-C-02–PM-C-04. |
| `API-O-20`–`API-O-23` layouts | - | - | Own, `Verified` | - | PM-C-02–PM-C-04. |
| `API-O-30`, `API-O-31` fares | - | - | Own, `Verified` | - | PM-C-03, PM-C-10. |
| `API-O-40`–`API-O-42` schedules | - | - | Own, `Verified` | - | PM-C-02–PM-C-04. |
| `API-O-50`–`API-O-52` trips | - | - | Own, `Verified` | - | PM-D-08, PM-D-09. |
| `API-O-60`, `API-O-61` money | - | - | Own, `Verified` | - | PM-E-05, PM-E-06. |
| `API-A-01`–`API-A-03` verification | - | - | - | Y | PM-B-04, PM-B-05. |
| `API-A-10`–`API-A-12` moderation | - | - | - | Y, guarded | PM-C-08. |
| `API-A-20`, `API-A-21` fares | - | - | - | Y | PM-C-11. |
| `API-X-02` me | - | Y | Y | Y | Returns only the caller's own id and role. |
| `API-X-01` Better Auth | Y | Y | Y | Y | Behavior `Not designed`. |

## 2. Ownership and isolation (SEC-02, FR-X-09, FAIL-09)

1. Every operator endpoint takes the operator id from the **session**, never from the request path or body.
2. Every read and write of an operator-owned record is filtered by that id (`../06-database/INTEGRITY_AND_INDEXES.md` 2). A record owned by another operator is reported as **not found** (`404`), so its existence is not revealed (`Proposed`).
3. Customer endpoints filter by the customer's id the same way. A customer reads only their own booking and credit.
4. The Super Admin sees listing state and verification data only. No booking record, financial figure or operator private data is returned to the Super Admin (PM-D-12, PM-E-08–PM-E-14: `Not defined`).
5. Where each cross-operator attempt is **recorded** is not decided: the platform audit covers administrative actions only (FR-A-06, PM-F-05). Stage 8 decides it (S7-OQ-10).
6. An operator that is not `Verified` is refused on every operator endpoint except onboarding (PM-B-07). This is the conservative reading: no pre-verification capability is granted (S7-OQ-11).
7. A Super Admin action that changes state completes first, then the platform creates the audit entry (actor, role, action, target, time). A failed action creates no entry for a change that did not happen. Audit access and retention: RQ-11.

## 3. Permission rows with no endpoint

Every Stage 3 row is accounted for. A row with no endpoint is deliberate, not forgotten.

| PM rows | Reason there is no endpoint | Where decided |
| --- | --- | --- |
| PM-A-02–PM-A-06, PM-A-09 | Account creation, recovery, credentials, email-verification gating and guest extras are `Not defined`. | RQ-33, RQ-34, RQ-20, RQ-21 |
| PM-B-02, PM-B-03, PM-B-06, PM-B-08 | Verification status view and reapplication are `Not defined`; evidence viewing is withdrawn because no documents exist (`0017`); creating operators administratively is denied. | RQ-13; `0006` |
| PM-C-05 | Delete is `Not defined` for every resource. No `DELETE` route exists in this API. | — |
| PM-C-06, PM-C-07 | Physical buses and assignment. | RQ-35, RQ-36 |
| PM-C-09 | Denial is enforced by the ownership filter (section 2), not by a route. | SEC-02 |
| PM-C-12 | Fare-request status for the operator. | RQ-10 |
| PM-D-10 | Customer cancellation is denied (`0004`). | BR-02 |
| PM-D-11 | Booking deletion is `Not defined`. | — |
| PM-D-12 | Operator view of bookings. | RQ-40 |
| PM-D-13, PM-D-14 | Ticket issuance and retrieval. | RQ-37, RQ-38 |
| PM-E-04, PM-E-07–PM-E-15 | Credit override, settlement approval, commission snapshot, payable, reconciliation, financial audit, request view, payout. No role is granted these. | `0006`; RQ-03, RQ-11, RQ-16, RQ-19 |
| PM-F-01–PM-F-04, PM-F-06, PM-F-07 | Notification receipt and mapping, audit view, retry. | RQ-12, RQ-11; REC-07 unapproved |

Rows that **are** served: PM-A-01 (`API-X-01`, mount only), PM-A-07 (`API-P-01`, `API-C-01`), PM-A-08 (refusal of guests), PM-B-01, PM-B-04, PM-B-05, PM-B-07 (`API-O-01`, `API-O-02`, `API-A-01`–`API-A-03`, the `Verified` rule), PM-C-01–PM-C-04, PM-C-08, PM-C-10, PM-C-11, PM-D-01–PM-D-09, PM-E-01–PM-E-03, PM-E-05, PM-E-06, PM-F-05 (see `ENDPOINTS.md`).

## 4. System-only actions

PM-D-06 (confirm booking), PM-D-07 (authenticate callback), PM-E-03 (issue credit) and PM-F-05 (create audit entry) have no route a human can call. They run inside `API-S-01`, `API-S-02`, `API-O-52` and the Super Admin actions. No request can set a booking to `Confirmed`, write a seat claim, or create a credit or audit entry directly.
