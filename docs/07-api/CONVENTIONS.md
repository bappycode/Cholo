# API Conventions — Cholo Stage 7

- **Stage:** 7 — API. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** `../05-architecture/SYSTEM_ARCHITECTURE.md`, `../05-architecture/TECH_COMPATIBILITY.md`; `../06-database/DATA_MODEL.md`; Stage 2 `NON_FUNCTIONAL_REQUIREMENTS.md`; decisions `0011`, `0012`, `0014`, `0016`.
- **Labels:** every row below is `Proposed` unless a `Source` column says `Confirmed`.

## 1. Paths and format

| Topic | Convention | Source |
| --- | --- | --- |
| Cholo base path | `/api/v1/...`. A breaking change would use a new version path. | Proposed |
| Better Auth path | Better Auth serves its own paths (default `/api/auth/...`). Cholo does not design them. It is mounted before the JSON body parser (`../05-architecture/TECH_COMPATIBILITY.md` 2.1). | `0012`; behavior `OPEN` (RQ-33) |
| One origin | The web project forwards `/api` to the API project, so the browser sees one origin. No cross-origin (CORS) setup is designed. | `0014`; Proposed detail |
| Body format | JSON, UTF-8, `camelCase` field names. No file upload or download exists (`0017`). | Proposed |
| Resource names | Plural nouns for collections. Actions that are not plain create or update use a verb path (`/approve`, `/cancel`). | Proposed |
| Ids | Strings. The API never exposes a database-internal type. | Proposed |
| Language | English only, error messages included. | `0008`, ACC-02 |

## 2. Money and time

| Topic | Convention | Source |
| --- | --- | --- |
| Money | **Integer paisa** (1 BDT = 100 paisa). Field names end in `Paisa`. Currency is always BDT and is never sent. No decimals, no floating point. | `0001`, `0016` |
| Money in, money out | A client never sends a price, total, commission or balance. The server computes them from stored fares. | `../05-architecture/SYSTEM_ARCHITECTURE.md` 3 |
| Timestamps | ISO 8601 in UTC, ending in `Z`. The client shows them in Asia/Dhaka, 12-hour. | `0011`; Proposed format |
| Search date | A calendar date `YYYY-MM-DD`, read as a day in Asia/Dhaka and converted to a UTC range by the server. | Proposed |

## 3. Authentication hand-off

- Better Auth owns identity and sessions (`0012`). The API reads the session on every request that is not public. How a person signs in, recovers an account, or verifies an email is `Not defined` (RQ-33, RQ-34, RQ-20, RQ-21).
- Public routes are only: trip search (`API-P-01`), seat availability (`API-C-01`) and the two provider callback routes (`API-S-01`, `API-S-02`). Everything else needs a session.
- The user's **role** (customer, operator, super admin) is read from the user record. Where it is stored is `OPEN` (S6-OQ-06).

## 4. Order of checks on every request

1. **Authenticate** (not signed in → `401`).
2. **Authorize the role** (wrong role → `403`).
3. **Apply ownership** (operator data is filtered by the operator's own id; another operator's resource is reported as not found).
4. **Validate input** (`VALIDATION_AND_ERRORS.md`).
5. **Check state guards** (for example a locked layout, a listing with active bookings).
6. **Run the action**, then create any platform audit entry (PM-F-05).

Business rules live only in the service layer. A route handler contains no rule (`../05-architecture/SYSTEM_ARCHITECTURE.md` 3).

## 5. Idempotency (SEC-05, DI-02, `0016`)

| Where | Mechanism |
| --- | --- |
| Booking creation, settlement-request creation | Client sends an `Idempotency-Key` header (a random value per user action). Repeating the same key with the same body returns the first result and creates nothing new. The same key with a different body is refused (`IDEMPOTENCY_CONFLICT`). |
| Payment callbacks | The payment's unique `transactionId` (`../06-database/DATA_MODEL.md` 4.11). A repeated notice has no further effect. |
| Credit entries and payouts | Created only by a confirmed server action, never by a direct request, so they have no key of their own. |

The key is stored in the `idempotencyKey` field of the booking or settlement request, with a unique index per user (`0017`). How long a key is honored is `OPEN`.

## 6. Lists and pagination

List endpoints take `limit` and `cursor`. Default and maximum page sizes are `Proposed` at 20 and 50. Results are ordered newest first unless the endpoint says otherwise. No total count is returned.

## 7. Limits imposed by the platform

| Limit | Effect on the API | Source |
| --- | --- | --- |
| Request and response body maximum 4.5 MB | Requests are small JSON; no file upload exists (`0017`). | `../05-architecture/TECH_COMPATIBILITY.md` 1.3 |
| No long-lived connections | No streaming or push. In-app notices are fetched by the client (`SYSTEM_ARCHITECTURE.md` 6). | `TECH_COMPATIBILITY.md` 1.4 |
| Server-to-server only for the provider | Session creation and payment validation are made by the API, never by the browser. | `TECH_COMPATIBILITY.md` 5.2 |

## 8. Not defined here

Rate limiting and abuse controls (no requirement exists; Stage 8), request tracing and logging format (observability is `Not defined` in Stage 2), cache headers (Stage 11), and the response time targets (RQ-23, not approved).
