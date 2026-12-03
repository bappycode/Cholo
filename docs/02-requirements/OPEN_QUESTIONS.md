# Open Questions — Cholo Stage 2

- **Stage:** 2 — Requirements Engineering. **Approved baseline (status recorded 2026-12-01). No rule below is decided here.**
- **Sources:** `SRS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `ACCEPTANCE_CRITERIA.md`, `0001`–`0011`.
- **Categories:** Contradiction, Missing rule, Legal/accounting, Payment provider, Parameter, Recommendation, Core gap.
- **Status:** `Blocker` = the relevant implementation must not start until resolved. `Open` = unresolved but not classified as a blocker here. No item is resolved by this document.
- **Terminology:** *Payment-status verification* confirms success with the provider (`0003`, `0004`). *Callback authentication/verification* confirms the callback is genuine and is REC-01/RQ-06.

## Open questions

| ID | Category | Question / issue | Impact | Source refs | Status / blocker |
| --- | --- | --- | --- | --- | --- |
| RQ-01 | Contradiction | No seat hold at selection (a short hold applies while paying, `0019`) + confirmation only after payment: what happens when two payment-status successes target the same seat, or a success arrives after the seat is taken or after timeout? | Oversell and paid-but-unseated risk. | FR-C-03, FR-X-02, AC-08, AC-24, AC-25, DI-01/02 | **Blocker — booking/seat implementation** |
| RQ-02 | Missing rule | Customer-facing outcome for payment failure, timeout, late payment-status success, and pending-booking closure. | UX, pending-booking closure, late-callback handling; a seat is held only while paying and released when the hold ends (`0019`). | FR-C-04, AC-09/10/25/26, AVAIL-03 | **Blocker — payment failure handling** |
| RQ-03 | Recommendation / Parameter | Approve commission snapshot rule and provide commission percentage value. | Revenue calculation. | FR-X-04, AC-17, DI-04, REC-02 | Open — financial parameter |
| RQ-04 | Missing rule | Credit amount basis (fare vs total charged), partial redemption, and remainder. (Balance visibility decided in `0013`: shown on the customer dashboard.) | Liability accuracy and customer visibility. | FR-C-07, FR-X-06, AC-14/15, DI-07, REC-12 | **Blocker — credit implementation** |
| RQ-05 | Recommendation | Approve immutable ledger rules: corrections as new entries. | Auditability. | FR-X-07, SEC-09, DI-03, REC-03/REC-05 | Open — ledger rule |
| RQ-06 | Payment provider / Recommendation | Callback authentication method (confirming genuineness), delayed callbacks, duplicate callbacks, and conflicting provider statuses. Payment-status verification remains the confirmed success basis (`0003`, `0004`). | Payment integrity. | FR-X-01, AC-11/12/24–27, SEC-04/05, DI-02, REC-01/REC-04 | **Blocker — payment callback implementation** |
| RQ-07 | Missing rule | Effect of operator reschedule on existing tickets. | Passenger trust. | FR-O-06, AC-13 | Open — trip-change design |
| RQ-08 | Missing rule | Which booking states count as "active bookings" for moderation and locking. | Moderation guard. | FR-A-02, AC-18, VAL-05 | Open — moderation guard |
| RQ-09 | Missing rule | Exact layout/fare lock trigger, affected fields, and any layout-change behavior after sale. Fare changes follow `0010`/AC-19. | Fleet editing after sale. | FR-O-04, AC-04, DI-06 | Open — fleet lock |
| RQ-10 | Missing rule | Which published trips an approved fare change affects. | Pricing consistency. | FR-A-03, AC-19 | Open — fare scope |
| RQ-11 | Missing rule | Audit retention, access scope, and required fields; which roles may read audit/financial records. | Compliance/support. | FR-A-06, FR-X-07, AC-18/22, SEC-09, SCAL-03 | Open — audit design |
| RQ-12 | Missing rule | Channel-per-event mapping and recipients for the three confirmed events; `0011` confirms events and channels but not who receives them. | Notification behavior. | FR-X-08, AC-21, AVAIL-04, F-17 | Open — notification design |
| RQ-13 | Missing rule | Rejected operator reapplication, pre-verification capabilities, and verification-status visibility. | Onboarding/access. | FR-A-01, AC-02, F-02 | Open — onboarding |
| RQ-14 | Missing rule | Recurring schedule generation and exception handling. | Schedule accuracy. | FR-O-05, AC-05, PERF-04 | Open — schedule design |
| RQ-15 | Parameter | Maximum seats per booking. | Checkout validation. | FR-C-02, AC-07 | Open — parameter |
| RQ-16 | Missing rule | Settlement lifecycle, payout failures, duplicate requests, reconciliation discrepancies, and exception handling. | Financial accuracy. | FR-O-07, FR-X-05, AC-16/28, AVAIL-05, DI-05, REC-11 | **Blocker — settlement/reconciliation** |
| RQ-17 | Legal | Consumer-protection treatment of no refunds + platform-funded non-expiring credit. Owner-reported "no known obligations" is not a legal conclusion (`0008`). | Legal exposure. | BR-02, BR-06, FR-X-06 | **Blocker — legal review** |
| RQ-18 | Accounting | Accounting/tax treatment of credit issuance/redemption, retained commission on cancellation, and credit liability representation. | Financial statements/tax. | FR-X-06, AC-14/28, DI-07-LIABILITY, REC-12 | **Blocker — accounting/tax review** |
| RQ-19 | Missing rule | Cross-operator visibility of public listings vs strictly private data; any admin view of operator detail. | Isolation boundary. | FR-X-09, AC-20, SEC-02 | Open — isolation boundary |
| RQ-20 | Missing rule | Which actions require verified email first. **Partly resolved (`0019`): booking, paying, operator registration.** | Security/friction. | SEC-03 | Open — verification gate |
| RQ-21 | Missing rule | Credential, session, and token policy. | Security baseline. | SEC-07, RQ-33 | Open — security design |
| RQ-22 | Legal / Privacy | Retention/access/deletion for email and phone (verification documents no longer collected, `0017`). | Privacy compliance. | SEC-08 | Open — privacy review |
| RQ-23 | Parameter | Approve search/callback latency targets. | Testability/capacity. | PERF-01/03 | Open — target approval |
| RQ-24 | Parameter | Approve availability target and operating windows. | Reliability commitment. | AVAIL-01 | Open — target approval |
| RQ-25 | Parameter | Approve scalability capacity targets. | Infrastructure planning. | SCAL-01 | Open — target approval |
| RQ-26 | Parameter | Approve accessibility conformance target (proposed WCAG 2.1 AA). | Inclusive access. | ACC-03, AC-23 | Open — target approval |
| RQ-27 | Missing rule | Dispute/chargeback handling under no-refund policy. | Financial risk. | BR-02, BR-06 | Open — disputes |
| RQ-28 | Missing rule | Duplicate operator registration / identity uniqueness. | Verification integrity. | FR-O-01, AC-01 | Open — identity uniqueness |
| RQ-29 | Missing rule | Settlement request frequency, limits, and duplicate handling beyond threshold. | Payout operations. | FR-O-07, AC-16 | Open — payout operations |
| RQ-30 | Verification task | Verify SSLCommerz merchant setup, availability, compliance, and callback authentication requirements before payment work. | Payment feasibility. | PRD §6, SEC-04, FR-X-01 | **Blocker — payment integration** |
| RQ-31 | Payment provider | Which SSLCommerz payment method options are in scope. | Checkout/reconciliation. | FR-C-04, AC-09 | Open — checkout methods |
| RQ-32 | Missing rule | When cancellation credit is recognized as a liability/recorded: cancellation or redemption. | Ledger timing. | FR-X-06, AC-14/28, DI-07-LIABILITY | Open — credit timing |

### Core functional gaps — no requirement added

| ID | Category | Gap | Why no FR was added | Status / blocker |
| --- | --- | --- | --- | --- |
| RQ-33 | Core gap | Customer/operator/admin authentication and sign-in | Roles and email verification exist (`0002`, `0008`), sign-in is email and password plus Google (`0019`); other rules open. | Open — account design |
| RQ-34 | Core gap | Account recovery for all roles | Recovery by emailed link (`0019`); details open. | Open — account design |
| RQ-35 | Core gap | Physical bus management and identification | Operators configure bus types/layouts (`0002`), but physical bus records are not decided. | **Blocker — physical fleet implementation** |
| RQ-36 | Core gap | Bus-to-trip assignment and overlapping-assignment prevention | Manual/recurring schedules exist (`0002`), but assignment/overlap rules are not decided. | **Blocker — trip/fleet implementation** |
| RQ-37 | Core gap | Ticket issuance, content, and delivery | Stage 1 marks ticket receipt open (`../01-discovery/BUSINESS_WORKFLOWS.md`); the notification event is confirmed (`0011`) but content is not. No ticket-generation behavior is asserted in ACs or SRS. | **Blocker — ticket implementation** |
| RQ-38 | Core gap | Ticket retrieval by customer/operator | Visibility/retrieval rules are not decided. | **Blocker — ticket implementation** |
| RQ-40 | Core gap | Operator booking visibility scope | Stage 1 marks visibility open; no decision grants access. | Open — booking visibility |

## Implementation blockers

The following are explicitly **not resolved** and block the named implementation work:

| RQ | Blocks |
| --- | --- |
| RQ-01 | Seat inventory, booking confirmation, concurrency handling |
| RQ-02 | Payment failure/timeout and late-callback handling |
| RQ-04 | Credit issuance, visibility, redemption, and liability amounts (visibility decided in `0013`; amounts remain open) |
| RQ-06 | Payment callback verification, duplicate/conflict handling |
| RQ-16 | Settlement lifecycle and reconciliation |
| RQ-17 | Legal review of no-refund + platform-funded credit |
| RQ-18 | Accounting/tax treatment and credit liability |
| RQ-30 | SSLCommerz merchant setup, compliance, payment integration |

No refund or compensation policy is defined for any blocker.

## Recommendations requiring approval

These are proposed requirements not directly supported by a confirmed decision record. `REC` items are **not mandatory** until approved.

| ID | Proposed requirement | Basis | Approval needed |
| --- | --- | --- | --- |
| REC-01 | FR-X-01 — authenticate payment callbacks (confirm genuineness) before reliance on them for state changes | **Approved (`0016`)**; method OPEN | Method only (RQ-06, RQ-30) |
| REC-02 | FR-X-04 / DI-04 — commission snapshot with approved rate/base/amount | **Approved (`0015`)**; rate still OPEN (RQ-03) | Rate only (RQ-03) |
| REC-03 | FR-X-07 / SEC-09 — append-only financial audit | **Approved (`0016`)**; retention/access OPEN | Retention/access (RQ-11) |
| REC-04 | DI-02 / SEC-05 — idempotency across callbacks/bookings/credits/payouts | **Approved (`0016`)** | No |
| REC-05 | DI-03 — ledger corrections as new entries | **Approved (`0016`)** | No |
| REC-06 | DI-01 / PERF-02 — atomic seat confirmation to prevent oversell | **Approved (`0015`)**; mechanism designed in Stage 6; loser outcome still OPEN (RQ-01) | Loser outcome only (RQ-01) |
| REC-07 | AVAIL-04 — notification failures logged/retryable | Operational requirement | Yes (RQ-12) |
| REC-08 | AVAIL-05 — financial recovery from ledger/provider records | Operational requirement | Yes (RQ-16) |
| REC-09 | SEC-06 — encrypted transport | Derived from `AGENTS.md` security priority | Yes |
| REC-10 | Proposed NFR targets (latency, availability, scalability, WCAG 2.1 AA) | Candidate values only | Yes (RQ-23–RQ-26) |
| REC-11 | FR-X-05 / DI-05 — settlement reconciliation only; payable posting is distinct and remains OPEN | Stage 2 brief; `0003` says reconciliation undecided | Yes (RQ-16); posting RQ-03/RQ-16 |
| REC-12 | FR-X-06 / DI-07-LIABILITY — credit liability representation and recognition timing, separate from confirmed DI-07 attributes | Stage 2 brief; accounting unresolved | Yes (RQ-18, RQ-32) |

## Numbering note

RQ-39 is intentionally unused. No question was assigned that ID; existing RQ IDs and all references are preserved unchanged.

## Validation note

No requirement in this stage is treated as approved policy. Every OPEN, REC, and core-gap item in `SRS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, and `ACCEPTANCE_CRITERIA.md` maps to an RQ or REC entry above. The eight mandated blockers remain open. Callback authentication (REC-01/RQ-06) is distinct from payment-status verification (`0003`, `0004`). Ticket issuance/retrieval remain core gaps (RQ-37, RQ-38); booking confirmation is the confirmed event. Commission recognition is distinct from payable calculation/posting (RQ-03, RQ-16); operator earnings visibility is separate from commission snapshot access. Confirmed DI-07 credit attributes are not conditional on REC-12; only DI-07-LIABILITY is proposed. Notification channel mapping and recipients remain OPEN per the `0011` constraint (RQ-12). Booking failure/closure states remain OPEN (RQ-02); physical bus management remains OPEN (RQ-35). RQ-39 is intentionally unused.
