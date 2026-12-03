# Information Architecture — Cholo Stage 4

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 3 `ACTORS.md`, `ROLE_BOUNDARIES.md`, `PERMISSION_MATRIX.md`, `USER_JOURNEYS.md`; Stage 2 `SRS.md`, `FEATURE_MATRIX.md`; decisions `0001`–`0013`.
- **Rule:** An entry is listed only if its permission is confirmed or it is marked `Not designed`. A menu entry never implies access that Stage 3 leaves `Not defined`.

## 1. Experience areas

Cholo has three role-based areas (Stage 3, ROLE-C / ROLE-O / ROLE-A). All are responsive web (`0001`) and English (`0008`, `0011`).

| Area | Role | Nature | Source |
| --- | --- | --- | --- |
| Marketplace | Customer | Task-led, transactional: search, select seats, pay, redeem credit. | `0007`; J-C-01–J-C-03 |
| Operator console | Bus Operator | Work-oriented: manage own routes, templates, schedules, trips, fares, earnings, settlement. | `0002`; J-O-01–J-O-05 |
| Admin console | Super Admin | Administrative-only: verification, moderation, fare approval. | `0006`, `0010`; J-A-01–J-A-04 |

Roles never share an area. A user in one role does not see another role's navigation (SEC-01). Cross-operator access is denied and recorded (SEC-02, FAIL-09); the UI shows the access-denied state `SCR-X-01` and never another operator's data.

## 2. Entry and account access — Not designed

Search is public and signing in is required to book (`0013`). How roles are provisioned, sign-in, account recovery, session handling and verified-email gating are `Not defined` (RQ-33, RQ-34, RQ-21, RQ-20; PM-A-01–PM-A-06; guest rules PM-A-07–PM-A-09). Better Auth is the chosen technology (`0012`) but defines no behavior.

Consequence for navigation: the marketplace is drawn with a **header slot reserved for account entry** and no committed sign-in flow. Because search is public, Search (SCR-C-01) is drawn as the public entry screen; the exact step at which sign-in is requested is `Not defined` (S4-OQ-15).

## 3. Marketplace (Customer) sitemap

```
Marketplace
├── Search (route + date)                       SCR-C-01   Designed
│   └── Results (endpoints only)                SCR-C-02   Designed
│       └── Seat selection (multi-seat)         SCR-C-03   Partial
│           └── Review & pay online             SCR-C-04   Partial
│               └── Payment outcome             SCR-C-05   Partial (confirmed state only)
├── Customer dashboard (credit balance)         SCR-C-06   Partial (amount basis RQ-04)  [redeem control lives in SCR-C-04]
├── My bookings / booking status                SCR-C-07   Not designed (RQ-02)
├── Ticket view / retrieval                     SCR-C-08   Not designed (RQ-37, RQ-38)
├── Notifications (in-app)                      SCR-C-09   Not designed (RQ-12)
└── Account (sign in, verify email, recovery)   SCR-C-10   Not designed (RQ-33, RQ-34, RQ-20)
```

Navigation model: a single top header (logo, Search, account-entry slot). The booking flow is a linear four-step path (Search → Seat selection → Review & pay → Outcome) with a visible step indicator and a back action at each step. Items marked `Not designed` do **not** appear as live menu entries until their requirement is resolved; they are not stubbed with invented content.

## 4. Operator console sitemap

```
Operator console
├── Registration                                SCR-O-01   Partial
├── Verification status                         SCR-O-02   Not designed (RQ-13)
├── Routes                                      SCR-O-03   Designed
├── Bus types & seat layouts (templates)        SCR-O-04   Partial
├── Schedules (manual / recurring)              SCR-O-05   Partial
├── Trips (reschedule / cancel)                 SCR-O-06   Partial
├── Fares (request change)                      SCR-O-07   Partial
├── Earnings                                    SCR-O-08   Partial (shell only)
├── Settlement request                          SCR-O-09   Partial
├── Physical buses & bus assignment             SCR-O-10   Not designed (RQ-35, RQ-36)
├── Bookings for own trips                      SCR-O-11   Not designed (RQ-40)
└── Notifications                               SCR-O-12   Not designed (RQ-12)
```

Navigation model: left sidebar on large screens, collapsing to a menu drawer on small screens. Grouping is by job (Fleet: Routes, Templates, Schedules; Trips & fares; Money: Earnings, Settlement). Operator-owned data only (FR-X-09).

**Pre-verification access is `Not defined` (RQ-13; PM-B-07).** Before verification the console can show only registration. Every selling-related entry is hidden or disabled until Verified; what an Unverified, Under Review or Rejected operator may do beyond registration is not designed.

## 5. Admin console sitemap

```
Admin console
├── Operator verification                       SCR-A-01   Partial
├── Listing moderation                          SCR-A-02   Partial
├── Fare-change approvals                       SCR-A-03   Partial
├── Audit records                               SCR-A-04   Not designed (RQ-11)
└── Settlement / financial views                SCR-A-05   Not designed (RQ-16, RQ-11, RQ-19)
```

Navigation model: left sidebar (large screens) / drawer (small screens), queue-first: each entry opens a work queue. English only (`0011`). No customer booking records, operator financial detail, or commission data appear anywhere in the admin console (RQ-11, RQ-19; PM-D-05, PM-D-12, PM-E-08).

## 6. Shared screens

| ID | Screen | Status | Notes |
| --- | --- | --- | --- |
| SCR-X-01 | Access denied / not found | Designed | Used for cross-operator attempts (FAIL-09) and any role-scope denial. Shows no data from the denied resource. |
| SCR-X-02 | System error / unavailable | Designed | Generic. Does not state any payment, refund, or booking outcome. |

## 7. Content hierarchy rules

1. **One primary action per screen**; destructive or irreversible actions are never the primary button style.
2. **Confirmed vs unconfirmed must be visible** (ACC-04): selected seats and awaiting-payment bookings are labelled unconfirmed everywhere they appear; only a Confirmed booking is shown as confirmed (FR-X-02).
3. **Money first on commerce screens**: fare per seat, total charged and any applied credit are shown together before the pay action (amounts per RQ-04 where defined).
4. **Endpoints only** in the marketplace (`0010`): intermediate stops are never displayed or searchable (AC-06).
5. **Role-scoped lists** in consoles always show the owner context (e.g. "Your routes") so cross-operator data is never implied.
