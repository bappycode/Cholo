# Actors — Cholo Stage 3

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No implementation authorized.**
- **Sources:** `0001`–`0013`; Stage 2 `PRD.md`, `SRS.md`, `FEATURE_MATRIX.md`, `OPEN_QUESTIONS.md`; Stage 3 `README.md`.
- **Rule:** States are not separate roles. `Not defined` grants no access.

## 1. User roles

| ID | Role | Classification | Confirmed source | Responsibility summary |
| --- | --- | --- | --- | --- |
| ROLE-C | Customer | Confirmed | `0002`, `0004`, `0007`, `0008`, `0011` | Searches by route and date, sees endpoints only, selects a trip and multiple seats, books the full route, pays online, redeems operator-cancellation credit with any operator. No customer cancellation or refund. |
| ROLE-O | Bus Operator | Confirmed | `0002`, `0006`, `0003`, `0011` | Self-registers (no documents, `0017`), cannot self-verify, is verified by Super Admin, manages only own routes, bus type/layout templates and schedules, may reschedule/cancel own trips, views own earnings, requests settlement and requests fare changes. |
| ROLE-A | Super Admin | Confirmed | `0002`, `0006`, `0010`, `0011` | Approves or rejects operator verification, moderates listings only when no active bookings exist, approves operator-requested fare changes, and has own administrative actions audited (entries are created by the platform). Administrative-only. |

## 2. Role states — not additional roles

| State family | States | Classification / caveat | Source |
| --- | --- | --- | --- |
| Operator verification | `Unverified --submit registration--> Under Review --approve--> Verified \| --reject--> Rejected` | Exact Stage 2 §2.1 lifecycle. Reapplication, rejected-operator capabilities, pre-verification capabilities, and status visibility are OPEN under RQ-13. | `0002`, `0006`, SRS §2.1, AC-01, AC-02 |
| Seat / booking | Selected (unconfirmed) → Awaiting Payment → Confirmed | A seat is not held at selection; it is held briefly while the customer pays (`0019`). Confirmation requires payment-status verification success with the provider and successful seat confirmation (FR-X-02). Concurrency RQ-01; payment failure/timeout RQ-02. | `0004`, FR-C-03, FR-X-02, AC-08 |
| Listing | Listed → Hidden / Removed | Admin may hide/remove only with no active bookings. “Active bookings” definition OPEN RQ-08. | `0006`, `0010`, FR-A-02, AC-18 |
| Fleet template | `Template: Configured --once tickets are sold--> Locked (layout + fare)` | Confirmed lock scope is layout and fare only, not necessarily the whole template. Exact trigger, affected fields and layout-change behavior OPEN RQ-09; fare-change effective scope OPEN RQ-10. | `0006`, `0010`, FR-O-04, AC-04, DI-06 |

## 3. Unauthenticated / guest actor

| ID | Actor | Status | Handling |
| --- | --- | --- | --- |
| ACT-GUEST | Unauthenticated visitor / guest | Defined in part (`0013`) | May search trips (search is public). May not book: signing in is required to book. Sign-in method, account creation, role provisioning and recovery are Not defined (RQ-33, RQ-34), and so is the exact step at which sign-in is requested. No other guest permission is granted. |

## 4. System actors

These are non-human actors already implied by the source documents. They are not new roles and do not receive human-role permissions.

| ID | Actor | Kind | Confirmed role / source | Open boundary |
| --- | --- | --- | --- | --- |
| SYS-PLATFORM | Cholo Platform | Internal platform actor | Legal merchant of record; handles customer payments and operator settlements; enforces operator data isolation; triggers confirmed notification events; records administrative audit entries (`0002`, `0003`, `0004`, `0006`, `0011`; FR-X-09, FR-A-06). | Reconciliation rules undecided (`0003`); REC-11/RQ-16. Financial audit is REC-03/RQ-11. No manual credit or settlement override confirmed (`0006`). |
| SYS-PROVIDER | SSLCommerz | External payment provider | Confirmed payment gateway replacing Stripe (`0003`). Payment-status verification confirms success with the provider (`0003`, `0004`). | Merchant setup, availability, compliance and integration blocked RQ-30. Method options RQ-31. Callback genuineness REC-01/RQ-06 is distinct from payment-status verification. |
| SYS-NOTIFY-INAPP | In-app notification channel | Confirmed delivery channel | In-app notifications are a confirmed channel (`0008`, `0011`; FR-X-08). | Recipients and channel-per-event mapping OPEN RQ-12. Retry behavior REC-07. |
| SYS-NOTIFY-EMAIL | Email notification channel | Confirmed delivery channel | Email is a confirmed notification channel and is used for verification (`0008`, `0011`). | Recipients and channel-per-event mapping OPEN RQ-12. Retention/access/deletion OPEN RQ-22. |
| SYS-AUTH | Authentication service | Confirmed technology (`0012`) | Better Auth is the chosen authentication technology. | No sign-in, role provisioning, session, credential, recovery, or verified-email gating rule is asserted. RQ-33, RQ-34, RQ-21, RQ-20 remain OPEN. Compatibility evaluated in Stage 5. |
| SYS-EMAIL-SERVICE | Transactional email service | Confirmed technology (`0012`) | Resend is the chosen email delivery service. | No event-to-recipient or event-to-channel mapping is asserted. RQ-12 and RQ-22 remain OPEN. Compatibility evaluated in Stage 5. |

## 5. Actors explicitly not added

| Actor | Status | Reason |
| --- | --- | --- |
| Support agent / operations staff | Not defined | No decision or Stage 2 requirement creates this role. |
| Bus conductor / driver | Not defined | No decision or Stage 2 requirement creates this role. |
| Payment-provider staff | Not an app role | SSLCommerz is an external system actor only. |
| Sub-operator / agent | Not defined | No decision grants delegated operator access. |
| Guest booker | Not permitted (`0013`) | Signing in is required to book. |

No permission is granted to any actor listed as Not defined.
