# Decision 0024 — Dashboard APIs

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-11: "build the apis for passenger dashboard, operator dashboard & Admin dashboard", using MongoDB aggregation pipelines and indexes, readable code. Contents chosen from offered options: passenger "Summary numbers, My bookings list, Refunds"; operator "Summary numbers, Sales per bus/route, Sales by day, Upcoming trips"; operator money "Ticket sales only"; admin "Platform summary, Sales per operator, Sales by day, Payment problems".
- **Relationship:** Adds dashboard contents beyond the credit balance of `0013` (credit is still not built, RQ-04). Commission is not applied (RQ-03 open). Changes no other confirmed decision.

## Endpoints (all `GET /api/v1/dashboard/...`, money in paisa)

| Role | Path | Returns |
| --- | --- | --- |
| Passenger | `/passenger/summary` | Paid bookings: upcoming trips, trips taken, seats booked, total spent. |
| Passenger | `/passenger/bookings?when=upcoming\|past&page=N` | Own bookings of every status, 20 per page; upcoming soonest first, past newest first. An unpaid booking whose hold ran out shows as `Closed`. |
| Passenger | `/passenger/refunds` | Late-payment refunds (`0023`) with their status. |
| Operator | `/operator/summary` | Buses, paid bookings, seats sold, ticket sales. |
| Operator | `/operator/sales-by-bus` | Per bus and route: bookings, seats sold, sales. |
| Operator | `/operator/sales-by-day` | Per day, last 30 days, by confirmation date in Asia/Dhaka. Days with no sales are left out. |
| Operator | `/operator/upcoming-trips` | Next 20 trips not yet departed that have at least one seat sold, with seats sold and total seats. |
| Admin | `/admin/summary` | Users by role, buses, bookings by status, seats sold, ticket sales. |
| Admin | `/admin/sales-by-operator` | Per operator (name, email): bookings, seats sold, sales. |
| Admin | `/admin/sales-by-day` | Platform per day, last 30 days. |
| Admin | `/admin/payment-problems` | Refunds SSLCommerz refused, and paid payments that did not match their booking (`0023`). |

## Rules

| # | Area | Decision |
| --- | --- | --- |
| 1 | Access | Passenger and operator routes return only the signed-in user's own data; admin routes need the `ADMIN` role. |
| 2 | Money | "Sales" and "spent" are the sum of `totalChargedPaisa` of `Confirmed` bookings. No commission is subtracted. |
| 3 | Upcoming / past | Decided by the trip's date and departure time in Bangladesh time. |
| 4 | Indexes | Created when the API starts: bookings `{customerId, status}`, `{operatorId, status, confirmedAt}`, `{status, confirmedAt}`, `{refund.status}` (sparse); payments `{valid, status}`; operatorBuses `{operatorId}`; user `{role}`. |

## Constraints attached

- The credit balance (`0013`) is not on the passenger dashboard until the credit system exists (RQ-04).
- Operator earnings after commission wait for RQ-03.
- Upcoming trips only lists trips with a sale, because trips run daily and are not stored.
