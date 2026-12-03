# Stage 7 — API Design

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** approved Stage 2 requirements (`../02-requirements/`), Stage 3 permissions (`../03-roles-permissions/`), Stage 4 screens (`../04-ui-ux/`), Stage 5 architecture (`../05-architecture/`), Stage 6 database (`../06-database/`), decision records `0001`–`0018` (`../decisions/`).
- **Purpose:** define the HTTP API of the Express server: the endpoints, who may call each one, what each request must contain, and how errors look. This is a design on paper. No route is coded, no package is installed, no schema is created.
- **Not in scope:** security and payment rules (Stage 8: callback authentication method, late-payment outcome, rate limits, audit of denials), tests (Stage 9), code (Stage 11), deployment (Stage 12).

## Classification

| Label | Meaning |
| --- | --- |
| `Designed` | The endpoint follows entirely from confirmed decisions and approved rules. |
| `Partial` | The endpoint exists, but named parts are blocked by an open rule. The blocked part is listed. |
| `Not designed` | A requirement gap blocks it. No endpoint is invented. |
| `Confirmed` | Decided by the owner (`0001`–`0016`). |
| `Proposed` | Claude's technical design choice, offered for approval with this stage. Not a business rule. |
| `Unverified` | Depends on vendor behavior not yet tested. |
| `OPEN` | Needs an owner decision (see `OPEN_QUESTIONS.md`). |

## Rules for this stage

1. **No business rule is invented.** Where an endpoint would need an open rule (booking failure states, credit amount, settlement lifecycle, tickets, buses), it is `Partial` or `Not designed`.
2. **No permission by implication.** An endpoint exists for a role only where the Stage 3 matrix grants that action. Every `Not defined` or `None` permission row has no endpoint (`AUTHORIZATION.md`, section 3).
3. **The server decides money and seat state.** No price, total, commission or seat status is ever taken from a request (`../05-architecture/SYSTEM_ARCHITECTURE.md` section 3).
4. **No technology is added.** Everything uses Express, Better Auth, MongoDB, SSLCommerz and Resend (`0003`, `0012`, `0014`).
5. **One API.** Express is the only API (`0014`). The web client calls it under `/api`.

## Deliverables

| File | Content |
| --- | --- |
| `CONVENTIONS.md` | Paths, formats, money and time, authentication hand-off, idempotency, pagination. |
| `ENDPOINTS.md` | Every endpoint with role, status and blockers, plus the booking and payment sequence. |
| `AUTHORIZATION.md` | Endpoint-by-role matrix, ownership rules, and the Stage 3 permission rows that have no endpoint. |
| `VALIDATION_AND_ERRORS.md` | Validation per endpoint and the error format and codes. |
| `OPEN_QUESTIONS.md` | Items that block or limit the API, and the Stage 6 changes this stage needs. |

## Carried forward from Stage 6

S6-OQ-03 (seat type names, decks, berths), S6-OQ-05 (a trip references its layout, proposed in Stage 6) and S6-OQ-06 (role storage and Better Auth ids) are not settled by this stage. The layout endpoints stay data-driven and the sign-in and role endpoints stay `Not designed`.

## Status

Stage 7 is **Approved** (2026-12-02). Open items carry forward (`OPEN_QUESTIONS.md`). Stage 8 (security, booking and payments) may begin only after the owner confirms the start.
