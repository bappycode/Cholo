# Decision 0027 — Bookings Pages for Admin and Operator

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-14: "create a simple bookings page for both admin & operator dashboard … relevant information for both role, don't implement pagination I will do that by myself".
- **Relationship:** Builds on `0024`. Answers the operator part of RQ-40 (booking visibility for own trips). Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Page | `/dashboard/bookings` for admins and operators: every status, newest booking first, no pagination yet (the owner will add it). |
| 2 | Operator sees | Only bookings on their own buses: booking date, passenger name, route and bus, travel date and time, seats, amount, status and refund status. |
| 3 | Admin sees | Every booking, with the same columns plus the passenger's email and the operator's name. |
| 4 | API | `GET /dashboard/operator/bookings` and `GET /dashboard/admin/bookings`; the query is in `api/src/modules/dashboard/booking-list.ts`. |

## Open

- Whether operators need a passenger's phone or email (for example when a trip changes). They do not get either now.
