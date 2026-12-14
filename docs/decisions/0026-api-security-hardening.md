# Decision 0026 — API Security Hardening

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-14, answering the findings of a server-side security audit.
- **Relationship:** Changes no business rule. Adds the `helmet` package.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Public routes | `GET /bookings`, `GET /payments`, `GET /buses`, `GET /chats/general` and `GET /chats/stream` are removed. |
| 2 | Pay button | One click only: it stays disabled until the page is reloaded. |
| 3 | Rate limits | Per minute: chat 10, booking and seat hold 20, payment start 20 (each per user); SSLCommerz callbacks 100 per IP. Kept in memory (`api/middleware/rateLimit.ts`). |
| 4 | Chat | Text inside the user's data is never treated as an instruction; replies are no longer logged. |
| 5 | Sign-in redirect | `next` may only be a path on Cholo's own website. |
| 6 | Errors and headers | `helmet` sets security headers; errors answer without code details; `form-data` is forced to a patched version. |

## Open

- One account can still hold many seats without paying (owner: acceptable for now).
- Email verification (required by `0019`) is not enforced yet (owner: later).
- Two tabs, or a reload, can still start two payments for one booking; a second successful payment is not refunded automatically.
- Behind a proxy (such as Vercel) Express needs "trust proxy" for the per-IP limit, and limits are not shared between servers.
