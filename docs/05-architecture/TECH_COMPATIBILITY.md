# Technology Compatibility — Cholo Stage 5

- **Stage:** 5 — Architecture. **Approved (recorded 2026-12-02).**
- **Checked:** 2026-12-01, official vendor documentation only. Nothing was installed, built or tested.
- **Labels:** `Verified` = stated in the cited vendor document. `Unverified` = not established. `Consequence` = what the fact means for Cholo (Claude's analysis, `Proposed`).

## 1. Express.js on Vercel

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 1.1 | An Express app deployed to Vercel becomes a **single Vercel Function** and uses Fluid compute by default. | Verified | https://vercel.com/docs/frameworks/backend/express |
| 1.2 | `express.static()` does not serve static assets; static files must live in `public/**`. | Verified | same |
| 1.3 | All Vercel Functions limits apply: bundle up to 250 MB uncompressed; request and response body **4.5 MB maximum**; with Fluid compute the default duration is 300 s. | Verified | https://vercel.com/docs/functions/limitations |
| 1.4 | Functions are not long-lived servers. WebSockets/subscriptions are not suited to them; clients subscribe elsewhere. | Verified (guide wording) | https://vercel.com/kb/guide/using-express-with-vercel |
| 1.5 | Background work options on Vercel: `waitUntil` (short tasks after the response), Cron Jobs (schedules), Queues, Workflows. Hobby plan allows few cron jobs (listed as 2 on Hobby, 40 on Pro). | Verified | https://vercel.com/kb/guide/background-workers-on-vercel ; https://vercel.com/docs/limits/overview |

**Consequences (`Proposed`):**
- Express on Vercel is **possible** under `AGENTS.md`, with no adapter beyond Vercel's own Express support. `0001`'s "Deployment: Vercel" and "Backend: Express" are compatible.
- The API is one function, so any long job must be split, scheduled via Cron, or moved off-request.
- **Verification documents (withdrawn by `0017`; kept as a vendor fact):** a 4.5 MB body limit means large scans cannot be uploaded through the Express function. Document intake needs a direct-to-storage approach or a strict file-size cap. Storage is `OPEN` (S5-OQ-03).
- **In-app notifications (RQ-12):** no persistent connections, so notification delivery to the browser is pull-based (page load/refresh/polling). A real-time push channel is not available without a new technology.
- **Recurring schedule generation (PERF-04, RQ-14)** and any periodic checks (for example closing stale unpaid bookings, RQ-02) need Cron Jobs, whose count depends on the Vercel plan (`Unverified`: plan is not decided).

## 2. Better Auth with Express and MongoDB (`0012`)

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 2.1 | Better Auth has an official Express integration (`toNodeHandler`). The Better Auth handler must be mounted **before** `express.json()`, or auth requests hang. Express 4 and 5 use different route patterns. | Verified | https://better-auth.com/docs/integrations/express |
| 2.2 | Better Auth has an official MongoDB adapter (`@better-auth/mongo-adapter`); no schema migration is needed; the adapter creates its own indexes (the database user needs index-creation rights). | Verified | https://better-auth.com/docs/adapters/mongo |
| 2.3 | Transactions in the adapter require a **replica set or sharded cluster**; a standalone MongoDB server does not support them. | Verified | same |
| 2.4 | Better Auth reads session state with `getSession` using headers from the Node request (`fromNodeHeaders`). CORS must be configured when the frontend is on another origin. | Verified | https://better-auth.com/docs/integrations/express |

**Consequences (`Proposed`):**
- Better Auth is **compatible with Express and MongoDB** in documentation. Which sign-in methods, roles and recovery flows to enable remains `OPEN` (RQ-33, RQ-34, RQ-21, RQ-20): `0012` chose the technology only.
- Role provisioning (Customer, Operator, Super Admin; PM-A rows) is not defined by Better Auth. The mapping of roles to Better Auth users is a Stage 7/8 design task and depends on RQ-33.
- Same-origin hosting (frontend and API under one domain) avoids cross-origin cookie complexity (`Proposed`, S5-OQ-01).
- Whether Better Auth works well when its handler runs inside a single Vercel Function is `Unverified` (no vendor statement found). It is a candidate for the proof-of-concept in `OPEN_QUESTIONS.md`.

## 3. MongoDB (Atlas) with Vercel Functions

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 3.1 | Each serverless instance can open its own connection pool; connection counts can rise with traffic, so connection reuse and small pool sizes are recommended. | Verified (MongoDB forum, Vercel guide) | https://www.mongodb.com/community/forums/t/large-number-of-connections-with-mongoose-and-vercel/204917 ; https://vercel.com/kb/guide/using-express-with-vercel |
| 3.2 | Atlas Free clusters run as a 3-node replica set (replication factor fixed at 3), which is what multi-document transactions need. Free clusters limit operations per second and connections. | Verified | https://mongodb.com/docs/atlas/reference/free-shared-limitations/ |
| 3.3 | Atlas supports Singapore, Mumbai and other Asian regions; Free-tier availability differs by region and provider. Bangladesh has no region. | Verified in part; Free-tier regions Unverified | https://mongodb.com/docs/atlas/reference/amazon-aws/ |

**Consequences (`Proposed`):**
- **Hosting MongoDB is not decided.** Atlas is the usual fit with Vercel, but no decision names it (S5-OQ-02). Self-hosting is not compatible with "keep it simple".
- Seat-confirmation atomicity (PERF-02, DI-01) can use MongoDB's single-document atomic operations or transactions. Which one is a Stage 6/8 design choice, and it depends on resolving RQ-01.
- Database region and the Vercel function region should be close to each other. Latency from Bangladesh to either is `Unverified` (not measured).

## 4. Resend (`0012`)

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 4.1 | Resend sends over an HTTPS API and has an official Vercel Functions guide and a Node.js SDK; the sending domain must be verified. | Verified | https://resend.com/docs/send-with-vercel-functions |
| 4.2 | Vercel blocks port 25, so plain SMTP is harder from Functions; an HTTP email API avoids that. | Verified | https://vercel.com/kb/guide/sending-emails-from-an-application-on-vercel |
| 4.3 | Resend enforces API rate limits and daily/monthly quotas. When a quota stops a send, the API returns 429 and **does not queue or retry** the email. | Verified | https://resend.com/docs/knowledge-base/resend-sending-limits |

**Consequences (`Proposed`):**
- Resend is **compatible** with Express on Vercel.
- Resend does not retry failed sends. The owner chose no application-side retry for now (`0014`), so a failed email for the three confirmed events (`0011`) is lost. Recipients and channel per event remain RQ-12.
- Plan quotas depend on the owner's Resend plan (`Unverified`).

## 5. SSLCommerz (`0003`)

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 5.1 | Integration has three steps: create a transaction session (server-side POST), receive the IPN, and call the Order Validation API. The success, fail and cancel URLs are supplied when the session is created. | Verified | https://developer.sslcommerz.com/ ; https://sandbox-gw.sslcommerz.com/docs |
| 5.2 | All SSLCommerz API calls must be made from the **server** to avoid tampering. The IPN is server-to-server, so no customer session exists on that call; the IPN URL is configured in the merchant panel. | Verified | https://sandbox-gw.sslcommerz.com/docs |
| 5.3 | A callback must be validated with the Order Validation API (transaction, amount, currency) before updating state. If `risk_level` is 1 and the status is VALID, the transaction should be held and the customer verified. | Verified | https://securepay.sslcommerz.com ; https://developer.sslcommerz.com/docs.html |
| 5.4 | Sandbox and live use different endpoints; only TLS 1.2 or higher is accepted. | Verified | https://developer.sslcommerz.com/ |
| 5.5 | Store ID and password come from SSLCommerz; merchant account approval, availability, fees and compliance for Cholo are **not established** (RQ-30). | Unverified | RQ-30 |
| 5.6 | Third-party npm packages for SSLCommerz exist (not vendor-published). The API is plain HTTPS, so no package is required. | Verified (existence); no package is approved | https://www.npmjs.com/package/sslcommerz-ts |

**Consequences (`Proposed`):**
- SSLCommerz is **technically compatible** with an Express API on Vercel: the IPN is an inbound HTTPS request, session creation and validation are outbound HTTPS requests.
- This supports the Stage 2 rules: validation-before-confirmation maps to the Order Validation API (SEC-04). The IPN can arrive late or more than once, so the handler must be idempotent (SEC-05, DI-02).
- Hosted checkout redirects the customer away and back, so the screens designed in Stage 4 (SCR-C-04 payment hand-off, S4-OQ-09) are redirect-based. Embedded checkout is not required.
- The IPN endpoint must be reachable from the public internet; its response-time limits are `Unverified`.
- **No payment work may start before RQ-30 is resolved** (`AGENTS.md`).

## 6. Summary

| Pair | Result |
| --- | --- |
| Express + Vercel | Compatible, single function, with limits (4.5 MB body, no long-lived connections). |
| Better Auth + Express | Compatible (official guide). Handler order matters. |
| Better Auth + MongoDB | Compatible (official adapter). Transactions need a replica set. |
| MongoDB + Vercel | Compatible with connection discipline. Atlas not yet decided as the host. |
| Resend + Vercel | Compatible (HTTPS API). No retry on quota errors. |
| SSLCommerz + Express/Vercel | Compatible in design. Merchant approval unverified (RQ-30). |
| Next.js + Express on one domain | Two Vercel projects behind one domain (`0014`). Routing method decided at Stage 12. |

## 7. Next.js with Express on one domain (`0014`)

| # | Finding | Status | Source |
| --- | --- | --- | --- |
| 7.1 | A single Vercel project is normally one framework. Next.js can serve pages and its own API routes in one project. | Verified | https://vercel.com/kb/guide/structure-your-application |
| 7.2 | **Vercel Services** lets one project run several frameworks (for example a Next.js frontend at `/` and a backend at `/api`) on one domain with rewrite rules. It is labelled **Beta**. | Verified | https://vercel.com/kb/guide/vercel-services ; https://vercel.com/docs/services/experimental |
| 7.3 | Separate Vercel projects from one repository are supported (each with its own root directory). A production domain can be assigned to only one project, so one domain across two projects needs rewrites or Microfrontends. | Verified | https://vercel.com/docs/monorepos ; https://vercel.com/guides/how-can-i-serve-multiple-projects-under-a-single-domain |
| 7.4 | A Vercel template exists with a Next.js dashboard and an Express API under one domain using Microfrontends routing. | Verified | https://vercel.com/templates/next.js/saas-microservices |
| 7.5 | Vercel's Express guide recommends hosting the frontend in a separate project so it uses the CDN. | Verified | https://community.vercel.com/t/express-101-everything-about-deploying-your-express-app-on-vercel/4870 |

**Consequences (`Proposed`):**
- One domain is achievable with Next.js and Express, but not as one ordinary single-framework project.
- Option A: one project using Vercel Services (Beta). Closest to "one project", but depends on a Beta feature.
- Option B: two Vercel projects in one repository, the web project forwarding `/api` to the API project (rewrites or Microfrontends). Stable, but two deployments to manage.
- Option C: drop Express and use Next.js route handlers as the API. This conflicts with the confirmed backend (`0001`) and is not proposed.
- Whichever option is chosen, Express stays the only API (S5-OQ-08), so business rules are not written twice.
