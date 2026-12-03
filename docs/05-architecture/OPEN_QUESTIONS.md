# Open Questions — Cholo Stage 5

- **Stage:** 5 — Architecture. **Approved (recorded 2026-12-02). Items still marked open carry forward; no rule below is decided by this document.**
- **Sources:** `SYSTEM_ARCHITECTURE.md`, `TECH_COMPATIBILITY.md`; Stage 2 `OPEN_QUESTIONS.md`; Stage 4 `OPEN_QUESTIONS.md`.
- **Status:** `OPEN` = needs an owner decision. `Proposed` = Claude's recommendation, not approved. `Blocked` = depends on an unresolved Stage 2 item.

## 1. Architecture decisions for the owner

| ID | Question | Why it matters | Proposed (not approved) | Blocks |
| --- | --- | --- | --- | --- |
| S5-OQ-01 | **Resolved (`0014`): two Vercel projects behind one domain.** Original question: mechanism for Next.js and Express on one domain (`TECH_COMPATIBILITY.md` section 7). | Next.js and Express are two frameworks. | Two projects behind one domain (stable); Services only if the owner accepts a Beta feature. | Stage 12 |
| S5-OQ-02 | **Host decided: Atlas (`0014`).** Which region and tier? | Transactions need a replica set; connection handling and latency depend on it. | Atlas, nearest Asian region available to the plan. | Stage 6 |
| S5-OQ-03 | **Withdrawn (`0017`): operators submit no documents; storage and file types are no longer needed.** Earlier answer (`0014`): stored in MongoDB, 2 MB per file. Which file types are accepted? Original question: where are operator verification documents stored? Vercel Functions accept at most 4.5 MB per request, so large scans cannot pass through the API. | `0013` lets Super Admin view them. A new storage service is a new technology; a size cap is a business rule. | Decide between (a) a strict file-size cap with storage in MongoDB, or (b) a separate object-storage service (new technology, needs approval). | Stage 6, Stage 8 |
| S5-OQ-04 | **Decided (`0014`): Next.js.** Original question: which frontend framework? MERN implies React; a single-page React app and a server-rendered framework differ in hosting and public-search behavior. | New technology choice; needs approval. | React single-page app, because search needs no sign-in and pages are interactive. | Stage 7, Stage 11 |
| S5-OQ-05 | **Resolved (`0014`): no retry record for now.** Original question: is a retry record for failed emails required (Resend does not retry)? | Reliability of the three notification events. | Yes, a minimal retry record. | Stage 6 |
| S5-OQ-06 | Which Vercel plan and which Resend/Atlas tier are intended? | Cron job count, function limits, email quotas and connection limits depend on the plan. | Decide before Stage 12; not needed for Stage 6. | Stage 12 |
| S5-OQ-07 | Is a proof-of-concept (no product code) wanted to check Better Auth, MongoDB and SSLCommerz sandbox inside one Vercel function? | Everything in `TECH_COMPATIBILITY.md` is from documentation only. | Yes, in Stage 11 start, with explicit approval. | Stage 11 |

| S5-OQ-08 | **Resolved (`0014`): Express is the only API.** Original question: may Next.js route handlers be used for any API, or is Express the only API? | Two backends would duplicate rules and permission checks. | Express is the only API; Next.js renders the UI. | Stage 7 |

## 2. Stage 2/3 items that architecture cannot resolve

| Item | RQ | Effect on architecture |
| --- | --- | --- |
| Payment success after the seat hold has ended (`0019`) | RQ-01, RQ-02, RQ-06 | Seat-confirmation and payment-handling design cannot be finished. First Stage 8 blocker. |
| SSLCommerz merchant setup, compliance, callback authentication | RQ-30, RQ-31 | No payment work may start. |
| Sign-in, recovery, sessions, verified-email gate | RQ-33, RQ-34, RQ-21, RQ-20 | Better Auth configuration cannot be designed. |
| Credit amount basis, ledger and liability | RQ-04, RQ-05, RQ-18, RQ-32 | Ledger design is partial. |
| Retention, access, deletion for personal data | RQ-22, RQ-11 | Storage and audit design are partial. |
| Latency, availability, capacity targets | RQ-23, RQ-24, RQ-25 | No sizing or performance claims can be made. |
| Settlement lifecycle | RQ-16, RQ-29 | Settlement service cannot be designed. |
| Ticket issuance, content, retrieval | RQ-37, RQ-38 | Ticket delivery architecture cannot be designed. |

## 3. Approval

Stage 5 is **Approved**. It changes no Stage 0–4 requirement, decision or permission. S5-OQ-01, S5-OQ-02, S5-OQ-04, S5-OQ-05 and S5-OQ-08 are resolved. S5-OQ-03 (file types), S5-OQ-06 and S5-OQ-07 carry forward and do not block Stage 6.
