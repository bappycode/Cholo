# Decision 0007 — Search, Fares, and Booking Details

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to questions Q4.1–Q4.4
- **Relationship:** Refines `0002`, `0004`, and `0005`; does not change the full-route-only rule or payment stack.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Search | Customers search by **route and date**. |
| 2 | Seat selection | A customer may book **multiple seats** in one booking and **chooses the seats**. |
| 3 | Fares | **Operators set fixed fares per route/seat type**; fares are not variable per trip. |
| 4 | Payment timing | Payment is **completed online at booking time**. No offline payment methods are in scope. |

## Constraints attached to these decisions

- Whether intermediate stops are displayed in search results is not defined; only their non-bookability is confirmed (`0002`).
- A maximum number of seats per booking is not defined.
- How fixed fares may change for future trips, and how that interacts with fleet templates locked after sale (`0006`), is not defined.
- Payment method options within SSLCommerz are not defined.
- No search, seat-selection, fare, or checkout implementation is approved.
