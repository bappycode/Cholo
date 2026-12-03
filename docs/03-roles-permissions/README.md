# 03 — Roles, Permissions & User Journeys

- **Stage:** 3 — Roles, Permissions & User Journeys. **Approved (recorded 2026-12-01). No implementation authorized.**
- **Sources:** `../../AGENTS.md`, `../../README.md`, Stage 1 discovery (`../01-discovery/`), Stage 2 requirements (`../02-requirements/`), decision records `0001`–`0013` (`../decisions/`), and the Stage 3 Q&A answers recorded in `OPEN_QUESTIONS.md`.
- **Baseline:** Stage 2 is approved (status recorded 2026-12-01) and is the baseline for Stage 3. All eight Stage 2 implementation blockers remain OPEN.
- **Amendments:** 2026-12-01 — decision `0013` amended PM-A-06–PM-A-09 (public search, sign-in to book), PM-B-03 (Super Admin evidence view), PM-E-01 (credit balance on the customer dashboard) and the related actors, boundaries and journeys. 2026-12-02 — decision `0017` withdrew PM-B-03 (operators submit no documents), amended PM-B-01 and PM-A-07 (guests may view seat availability) and the related actors, boundaries and journeys. Stage 3 remains Approved; no other permission changed. 2026-12-02 — decision `0019` defined PM-A-01, PM-A-03 and PM-A-05 (sign-in, recovery, verified-email gate) and added a short seat hold while paying (PM-D-02, actors, journeys).
- **Classification:** `Confirmed` = decision-supported. `OPEN` = unresolved. `REC` = unapproved recommendation, not a mandatory gate. `Not defined` = unresolved or no confirmed permission rule; no access is granted. In `PERMISSION_MATRIX.md`, `None` is reserved for confirmed role-scope denials and `System-only` denotes platform actions with no human-role permission.
- **Rule:** `Not defined` and `System-only` never grant human-role access. No permission, business policy, schema, API, dependency installation, or implementation behavior is created by this stage.
- **Terminology:** *Payment-status verification* confirms success with the provider (`0003`, `0004`). *Callback authentication/verification* confirms a callback is genuine and is REC-01/RQ-06, not a confirmed rule.

## Purpose

Define the actors, role-specific responsibilities, authorization boundaries, permission matrix, and main user journeys for Cholo without changing confirmed policy or resolving open questions.

## Deliverables

| File | Purpose |
| --- | --- |
| `ACTORS.md` | User roles, role states, and relevant system actors. |
| `ROLE_BOUNDARIES.md` | Confirmed responsibilities and explicit access boundaries per role. |
| `PERMISSION_MATRIX.md` | Viewing, creating, editing, approving, managing, deleting, executing, and receiving permissions. |
| `USER_JOURNEYS.md` | Main journeys for Super Admin, Bus Operator, and Customer with alternatives and failures. |
| `OPEN_QUESTIONS.md` | Permission conflicts, missing decisions, unresolved requirements, and Stage 3 Q&A outcomes. |

## Scope

In scope: role identification, access boundaries, permission classification, role journeys, and unresolved authorization questions.

Out of scope: application code, database schemas, API design, dependency installation, deployment design, payment integration, ticket content design, notification recipient assignment, and any new business rule.

## Technology decisions (`0012`)

The project owner stated in Stage 3 Q&A: “we can use better auth & resend, mongo db as database,” and confirmed the choice on 2026-12-01.

| Item | Classification | Handling in Stage 3 |
| --- | --- | --- |
| MongoDB | Confirmed (`0001`) | Unchanged. |
| Better Auth | Confirmed technology (`0012`) | Recorded as the authentication technology only. No sign-in, role-assignment, session, or recovery behavior is inferred. |
| Resend | Confirmed technology (`0012`) | Recorded as the email delivery service only. No event-to-recipient or event-to-channel mapping is inferred. |

Behavior remains open (RQ-33, RQ-34, RQ-21, RQ-20, RQ-12, RQ-22). Compatibility with Express.js, MongoDB and Vercel is evaluated in Stage 5.

## Approval status

Stage 3 is **Approved** (recorded 2026-12-01). The project owner delegated the approval decision to Claude after the Stage 3 audit, and a final verification pass found no unresolved inconsistency (all cross-references resolve; every `None`, `Full`, `Approve`/`Reject` and `System-only` cell traces to a decision or Stage 2 requirement). Approval resolves no Stage 2 blocker or open question and authorizes no implementation. Stage 4 may begin and must keep every `Not defined` and OPEN item visibly undefined.
