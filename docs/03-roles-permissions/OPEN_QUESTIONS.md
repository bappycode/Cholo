# Open Questions — Cholo Stage 3

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No rule below is decided by this document.**
- **Sources:** Stage 2 `OPEN_QUESTIONS.md`, `SRS.md`, `FEATURE_MATRIX.md`, `ACCEPTANCE_CRITERIA.md`; decisions `0001`–`0013`; Stage 3 Q&A answers in this file.
- **Status:** `OPEN` = unresolved. `Blocker` = implementation must not start until resolved. `REC` = unapproved recommendation, not a mandatory gate. `Not defined` = core gap; no access granted. `System-only` = platform action with no human-role permission.

## 1. Stage 3 Q&A outcomes

| ID | Question posed | Owner answer | Stage 3 handling |
| --- | --- | --- | --- |
| S3-QA-01 | Treat Stage 2 as baseline for drafting Stage 3 with eight blockers OPEN? | Approve as baseline | Stage 3 drafted from Stage 2. Blockers RQ-01, RQ-02, RQ-04, RQ-06, RQ-16, RQ-17, RQ-18, RQ-30 remain OPEN. |
| S3-QA-02 | Sign-in, account creation, recovery, credential handling, verified-email gating? | “we can use better auth & resend, mongo db as database” | Better Auth and Resend confirmed by the owner and recorded in `0012` (2026-12-01); MongoDB is already Confirmed by `0001`. No sign-in, role assignment, session, recovery, or email-gating behavior inferred. |
| S3-QA-03 | Notification recipients and channel-per-event mapping? | Keep OPEN under RQ-12 | All notification receive permissions remain Not defined. |
| S3-QA-04 | Super Admin visibility beyond moderation; operator booking visibility? | Keep all OPEN | RQ-19, RQ-11, RQ-40 remain OPEN; no access granted. |
| S3-QA-05 | Unverified capabilities, reapplication, active-booking definition, lock trigger, fare-change scope? | Keep all OPEN | RQ-13, RQ-08, RQ-09, RQ-10 remain OPEN. |
| S3-QA-06 | Ticket issuance/retrieval and credit balance visibility? | Keep all OPEN | RQ-37, RQ-38, RQ-04 remain OPEN. |
| S3-QA-07 | Record Stages 0–2 as approved in their status lines? | Yes, after a consistency check | Check found the documents consistent; stale status lines updated 2026-12-01. No requirement text changed. |
| S3-QA-08 | Better Auth and Resend as decisions? | Owner is sure | Decision record `0012` created; `AGENTS.md`, root `README.md` and decision log synchronized. |
| S3-QA-09 | Remove the empty `03-user-flows/` folder? | Yes, if not needed | Not needed (journeys live in `USER_JOURNEYS.md`). The assistant cannot delete files, so its README is now a superseded note; the owner can delete the folder. |
| S3-QA-11 | Approve Stage 3 and proceed to Stage 4? | Delegated to the assistant (“you do and approve”) | Verification pass completed; Stage 3 recorded as Approved on 2026-12-01. The owner may revoke or request an independent review. |
| S3-QA-10 | Who creates administrative audit entries? | Delegated to the assistant after review | The platform creates them (AC-22 wording, ACTORS `SYS-PLATFORM`); PM-F-05 is `System-only`. The owner may override. |
| S3-QA-12 | Post-approval decisions during Stage 4 Q&A | Owner decisions 2026-12-01: Super Admin may view submitted evidence; one or two seat types; credit shown on customer dashboard and notice at purchase intent; public search, sign-in to book | Recorded in `0013`. Matrix rows PM-A-06–PM-A-09, PM-B-03 and PM-E-01 amended; no other permission changed. |

## 2. Permission conflicts and missing decisions

No direct contradiction was found between confirmed decisions. The apparent tensions below are unresolved gaps, not new business rules.

| ID | Type | Conflict / gap | Decision / requirement refs | Stage 3 treatment | Needs decision before implementation? |
| --- | --- | --- | --- | --- | --- |
| PC-01 | Missing access rule | RBAC is required, but no sign-in, account creation, role provisioning, session, or recovery rule exists. | SEC-01, SEC-07; RQ-33, RQ-34, RQ-21; S3-QA-02 | All account-entry permissions Not defined. Better Auth is a confirmed technology (`0012`) only. Public search and sign-in to book are decided in `0013` (PM-A-07–PM-A-09); sign-in mechanics remain Not defined. | Yes |
| PC-02 | Missing gate | Email verification is confirmed, but which actions require it is unresolved. | `0008`; SEC-03; RQ-20 | No verified-email gate asserted. | Yes |
| PC-03 | Notification gap | Three events and two channels are confirmed, but recipients and per-event channel mapping are not. | `0011`; FR-X-08, AC-21; RQ-12; S3-QA-03 | J-C-04 documents events/channels only; all receive permissions Not defined; event-to-channel configuration not granted. | Yes |
| PC-04 | Isolation boundary | Cross-operator access is denied, but public-listing visibility for operators/admins and broader admin detail views are unresolved. | `0002`, `0006`; SEC-02, FR-X-09, AC-20, FAIL-09; RQ-19; S3-QA-04 | No visibility beyond confirmed scope. | Yes |
| PC-05 | Admin boundary | “Administrative-only” plus moderation powers are confirmed; financial/audit/operator-detail access is not. | `0006`, `0010`; FR-A-02, FR-A-06; RQ-11, RQ-19; S3-QA-04 | Listing-level moderation and own admin audit only. | Yes |
| PC-06 | Audit boundary | Admin audit entries are confirmed; financial audit and audit access/retention are not. | `0006`; FR-A-06, FR-X-07; RQ-11; REC-03 | Financial REC rows remain conditional. | Yes |
| PC-07 | Moderation guard | Admin may hide/remove only with no active bookings, but “active” is undefined and admin booking visibility is unresolved. | `0010`; FR-A-02, AC-18, VAL-05; RQ-08, RQ-11, RQ-19; S3-QA-05 | Platform-enforced guard kept; no state list or admin booking-record view asserted. | Yes |
| PC-08 | Fleet ownership gap | Operators own templates, but physical buses and bus-to-trip assignment are not granted. | `0002`, `0006`; RQ-35, RQ-36 | Not defined; no extra permission. | Yes |
| PC-09 | Fleet editing gap | Only layout and fare lock after sale; exact trigger, affected fields and layout-change behavior are undefined. | `0006`, `0010`; FR-O-04, AC-04, DI-06; RQ-09; S3-QA-05 | Edit permission guarded by confirmed layout/fare lock only; whole-template lock not implied. | Yes |
| PC-10 | Fare scope gap | Fare changes require admin approval, but affected published trips are undefined. | `0010`; FR-A-03, AC-19; RQ-10; S3-QA-05 | Approval permission confirmed; scope OPEN. | Yes |
| PC-11 | Onboarding gap | Reapplication, pre-verification capabilities, and status visibility are unresolved; Operators no longer submit documents (`0017`). | `0006`; FR-A-01, AC-02; SRS §5; RQ-13, RQ-11, RQ-22; PM-B-03; S3-QA-05 | Self-verification explicitly denied (PM-B-04/PM-B-05 = `None`); RQ-13 remains OPEN for other onboarding gaps. | Yes |
| PC-12 | Booking visibility gap | Operators may reschedule/cancel own trips, but no booking visibility is granted. | `0004`; FR-O-06; RQ-40; S3-QA-04 | Visibility Not defined. | Yes |
| PC-13 | Ticket gap | Booking confirmation event is confirmed, but ticket issuance/content/delivery/retrieval are core gaps. | `0011`; RQ-37, RQ-38; S3-QA-06 | No ticket permission asserted. | Yes |
| PC-14 | Credit gap | Redemption is confirmed, but balance visibility, amount basis, remainder and liability timing are not. | `0004`, `0005`, `0009`; FR-C-07, FR-X-06; RQ-04, RQ-18, RQ-32; REC-12; S3-QA-06 | Redeem-only permission; all other credit detail OPEN. | Yes |
| PC-15 | Settlement boundary | 5,000 BDT is a submission threshold only; broader eligibility, payout lifecycle and reconciliation are unresolved. | `0003`, `0011`; FR-O-07, AC-16; RQ-16, RQ-29; REC-11 | Submission (PM-E-06) is distinct from request visibility, approval, payout and payout guarantee (PM-E-07, PM-E-13–PM-E-15), all Not defined; no override confirmed (`0006`). | Yes |
| PC-16 | Payment alternative gap | Failed/timeout/concurrent/conflicting payment outcomes must remain OPEN. | `0003`, `0004`; RQ-01, RQ-02, RQ-06; AC-24–AC-27; FAIL-11–FAIL-14 | No hold, rejection, confirmation, refund, or compensation rule inferred. | Yes |
| PC-17 | Technology canonicalization | Better Auth and Resend were supplied in Q&A and are now recorded in `0012`. Compatibility with Express.js, MongoDB and Vercel is not yet evaluated. | `AGENTS.md`; `0012`; S3-QA-02, S3-QA-08 | Technology confirmed; behavior stays OPEN (RQ-33, RQ-34, RQ-21, RQ-20, RQ-12, RQ-22). | Compatibility check in Stage 5 |
| PC-18 | Provider verification | SSLCommerz is selected, but setup/compliance/integration remain unverified. | `0003`; RQ-30; FR-C-04; SEC-04 | Payment integration permissions are not an implementation approval. | Yes |
| PC-19 | Source ambiguity | Stage 2 “own bookings/credit” wording could be read as a viewing grant, but SRS §1.5/§5, RQ-02, RQ-04 and RQ-38 leave visibility open. | `0002`, `0004`, `0005`, `0011`; SRS §2.4, §5; RQ-02, RQ-04, RQ-38; PM-D-05, PM-E-01; S3-QA-06 | Treated as data-isolation context only; booking-status visibility remains Not defined. Credit-balance visibility is decided in `0013` (customer dashboard). RQ-38 is ticket retrieval, not booking status. | Yes |

## 3. Confirmed permissions vs recommendations

### Confirmed by decision records and Stage 2 baseline

- Customer: search, select seats, book, pay online, redeem credit; view own credit balance on the customer dashboard (`0013`).
- Guest (unauthenticated): search trips; booking requires sign-in (`0013`).
- Operator: self-register (no documents, `0017`); manage own routes/templates/schedules; reschedule/cancel own trips; view own earnings; request settlement; request fare changes.
- Super Admin: approve/reject verification; moderate listings under guard; approve fare changes; have own administrative actions audited (entries created by the platform).
- Hard denies: no admin creation of operators or ticket booking (`0006`); no customer cancellation/refund (`0004`); cross-operator access denied (SEC-02). Super Admin override of credits or settlements is not confirmed (`0006`) and is Not defined.

### Technology decisions

- Better Auth for authentication (`0012`).
- Resend for email delivery (`0012`).
- MongoDB is confirmed by `0001`.

### Recommendations, not mandatory

REC-01 through REC-12 remain unapproved. In particular, callback authenticity (REC-01), commission snapshot (REC-02), append-only financial audit (REC-03), idempotency (REC-04), atomic confirmation (REC-06), notification retry (REC-07), recovery (REC-08), encrypted transport (REC-09), NFR targets (REC-10), reconciliation (REC-11), and credit liability representation (REC-12) grant no role permission in Stage 3.

## 4. Unresolved requirements carried forward

All Stage 2 RQ IDs remain unchanged. No RQ was closed by Stage 3 except by explicit owner answer where the answer was to keep the item OPEN. RQ-39 remains intentionally unused.

| Area | IDs | Stage 3 status |
| --- | --- | --- |
| Booking / payment / callbacks | RQ-01, RQ-02, RQ-06, RQ-30, RQ-31 | OPEN / blocked as before. |
| Credit and finance | RQ-03, RQ-04, RQ-05, RQ-16, RQ-17, RQ-18, RQ-27, RQ-29, RQ-32 | OPEN / blocked as before. |
| Identity / security / privacy | RQ-20, RQ-21, RQ-22, RQ-33, RQ-34 | OPEN; technology direction does not resolve behavior. |
| Notifications | RQ-12 | OPEN by owner answer. |
| Fleet / schedules | RQ-08, RQ-09, RQ-10, RQ-14, RQ-15, RQ-35, RQ-36 | OPEN as before. |
| Trip changes | RQ-07 | OPEN as before. |
| Onboarding / visibility | RQ-11, RQ-13, RQ-19, RQ-28, RQ-40 | OPEN by owner answer or Stage 2 status. |
| Customer visibility wording | RQ-02, RQ-04; PC-19 | OPEN; treated as isolation context only. RQ-38 is ticket retrieval, not booking status. |
| Tickets | RQ-37, RQ-38 | OPEN by owner answer. |
| Quality targets | RQ-23, RQ-24, RQ-25, RQ-26 | OPEN; REC-10 not approved. |

## 5. Approval status

Stage 3 is Approved (recorded 2026-12-01). On 2026-12-01 the Stage 0–2 status lines, `AGENTS.md`, the root `README.md` and the decision log (`0012`) were updated; no requirement text was changed and no implementation artifact was created.
