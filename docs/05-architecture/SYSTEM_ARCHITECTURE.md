# System Architecture — Cholo Stage 5

- **Stage:** 5 — Architecture. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** Stage 2 `SRS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`; Stage 3 `PERMISSION_MATRIX.md`; Stage 4 `INFORMATION_ARCHITECTURE.md`, `SCREEN_INVENTORY.md`; decisions `0001`–`0014`; `TECH_COMPATIBILITY.md`.
- **Labels:** `Confirmed`, `Verified`, `Proposed`, `OPEN` as defined in `README.md`. Everything marked `Proposed` is an architecture proposal for owner approval.

## 1. System context

```
 Customer / Operator / Super Admin  (responsive web browser, English, Asia/Dhaka)
              |  HTTPS
              v
 +-----------------------------+        +-------------------+
 |  Web client (Next.js, 0014) |------->|  Express.js API   |   Confirmed: Node.js + Express
 +-----------------------------+  HTTPS  |  (Vercel Function)|   Confirmed: Vercel
                                         +----+---+---+---+--+
                                              |   |   |   |
                         Better Auth (0012) <-+   |   |   +-> Resend (0012) -> email
                                                  |   |
                                   MongoDB  <-----+   +-> SSLCommerz (0003)
                                (Confirmed)            session / IPN / validation
```

Everything marked `Confirmed` comes from `AGENTS.md` and `0003`, `0012`. The web client is Next.js (`0014`). Express is the only API (`0014`).

## 2. Components and responsibilities

| Component | Responsibility | Status |
| --- | --- | --- |
| Web client | Renders the Stage 4 screens (29 inventoried) responsively; holds no business rules; never talks to SSLCommerz directly for validation. | Next.js (`0014`) |
| Express API | Single entry point for all business actions. Enforces role permissions (SEC-01), operator isolation (SEC-02), validation, idempotency (SEC-05) and audit creation (PM-F-05). | Confirmed technology; structure Proposed |
| Better Auth | Identity and session handling. Defines no sign-in, recovery or verification rule (RQ-33, RQ-34, RQ-21, RQ-20). | Confirmed technology; behavior OPEN |
| MongoDB | System of record for users' application data, trips, seats, bookings, credit, settlement, audit. Hosted on Atlas (`0014`). | Confirmed; Atlas (`0014`); region OPEN |
| SSLCommerz | Takes the customer's payment. Cholo is merchant of record (`0003`). | Confirmed; merchant setup Unverified (RQ-30) |
| Resend | Sends the email side of the three confirmed notification events (`0011`). | Confirmed technology; recipients OPEN (RQ-12) |
| Document storage | **Not needed** (`0017`): operators submit no verification documents. The MongoDB storage and 2 MB cap of `0014` are withdrawn. | Withdrawn |
| Scheduled jobs | Recurring-trip generation, closing stale pending bookings. | Proposed via Vercel Cron; rules OPEN (RQ-14, RQ-02) |

## 3. Proposed structure (`Proposed`)

- **One repository, two Vercel projects (web and API), one domain** (`0014`). The web project forwards `/api` to the API project, so the browser sees one origin, which keeps cookies and CORS simple (`TECH_COMPATIBILITY.md` 2.4, section 7). The exact routing method (rewrites or Microfrontends) is a Stage 12 detail.
- **Layered API** (routes → services → data access). Business rules live only in services so that one rule has one implementation. No further abstraction is proposed.
- **Roles enforced on the server only.** The client hides controls for usability, but every permission in the Stage 3 matrix is checked in the API.
- **Money and seat state are changed only by the server**, after provider validation, never from a client-supplied value.

## 4. Trust boundaries

| Boundary | Rule |
| --- | --- |
| Browser → API | Untrusted. Every request is authenticated and authorized server-side. |
| SSLCommerz → API (IPN, return URLs) | Untrusted until validated with the Order Validation API (SEC-04). The browser's return to the success URL is **not** proof of payment. |
| API → SSLCommerz / Resend | Server-to-server only; credentials in server environment variables, never in client code. |
| Operator → Operator | Isolated (SEC-02). One operator cannot read another's private data. |
| Super Admin actions | Always written to audit by the platform (`PM-F-05`). |

## 5. Booking and payment — architecture constraints

These are consequences of confirmed rules (`0004`, `0007`, Stage 2). They are not new rules.

1. **No hold at selection; a short hold while paying (`0004`, `0019`).** Selecting seats reserves nothing. Starting payment holds the chosen seats for a short window, so a seat is normally still free when payment succeeds. A payment that succeeds after the hold ended can still find the seat taken.
2. **Seat confirmed only after provider validation and seat confirmation.** The sequence is: create pending booking → start payment and hold the seats → customer pays at SSLCommerz → IPN/return arrives → call Order Validation API → attempt seat confirmation → mark booking Confirmed.
3. **Seat confirmation must be atomic** (PERF-02, DI-01): at most one confirmed booking per seat per trip. MongoDB provides single-document atomic updates and, on a replica set, multi-document transactions (`TECH_COMPATIBILITY.md` 2.3, 3.2). The choice of mechanism is a Stage 6/8 design decision.
4. **Idempotency.** The IPN may arrive more than once and the customer may return to the success URL more than once; processing must have the same effect each time (SEC-05, DI-02).
5. **Late or conflicting success is unresolved.** If payment succeeds after another customer has taken the seat, the rules say there is no refund (`0004`) yet the seat is unavailable (RQ-01, RQ-02, RQ-06). **Architecture cannot resolve this.** It is the first blocker for Stage 8.
6. **Credit is applied only against a confirmed price** (DI-07). Amount basis, partial redemption and remainder are open (RQ-04).

```
Pending booking ──pay──> SSLCommerz ──IPN──> Validate (server) ──> Confirm seat (atomic)
       |                                           |                      |
       |                                           └─ invalid ──> stays unconfirmed
       └─ no payment / failure ──> closure rule OPEN (RQ-02)         └─ seat taken ──> RQ-01 OPEN
```

## 6. Notification flow (`0011`)

Three events, in-app and email. Email goes through Resend over HTTPS. In-app delivery is pull-based because Vercel Functions do not hold connections (`TECH_COMPATIBILITY.md` 1.4). Recipients and channel per event: RQ-12. A failed email is not retried by Resend (4.3) and the owner chose no retry record for now (`0014`): a failed email is lost, the in-app notice remains.

## 7. Cross-cutting concerns

| Concern | Architecture position | Source |
| --- | --- | --- |
| Time | Store UTC, display Asia/Dhaka 12-hour. | `0011`, ACC-02 |
| Currency | BDT only. Amount representation (integer minor units vs decimal) is a Stage 6 decision. | `0001` |
| Audit | Append-only, created by the platform for administrative and financial actions. Retention and access are RQ-11. | SEC-09, DI-03 |
| Secrets | Environment variables only; none in the repository. | SEC-06, SEC-07 |
| Observability | Not defined in Stage 2; minimal logging only is `Proposed`. | Not defined |
| Availability, capacity, latency targets | Not approved (RQ-23, RQ-24, RQ-25). No sizing is claimed. | NFR |
| Accessibility | Built to the Stage 4 system; WCAG 2.1 AA proposed (RQ-26). | ACC-03 |

## 8. Requirement trace (high level)

| Stage 2/3/4 item | Architecture element |
| --- | --- |
| FR-C-01 search (public, `0013`) | API search endpoint without authentication |
| FR-C-02–FR-C-04 seats, booking, pay | Booking service + SSLCommerz client + atomic seat confirmation |
| FR-C-07 credit | Credit service; ledger rules RQ-04, RQ-05, RQ-18 |
| FR-A-01 verification | Admin service |
| FR-O-05 recurring trips | Scheduled job (RQ-14) |
| FR-O-07 settlement | Settlement service (RQ-16, RQ-29) |
| FR-X-07 audit | Audit writer in the service layer |
| SEC-01/02 | Authorization middleware on the API |
| SEC-04/05 | IPN handler with validation and idempotency |

## 9. What this document does not decide

Database region, the routing method, background-job mechanism beyond Cron, hosting plan, repository layout, API shape, data model, error-handling conventions, and every item in `OPEN_QUESTIONS.md`.
