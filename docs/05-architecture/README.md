# Stage 5 — Architecture

- **Stage:** 5 — Architecture. **Approved (recorded 2026-12-02, under the owner's delegation). No implementation authorized.**
- **Sources:** `../../AGENTS.md`, `../../README.md`, approved Stage 2 requirements (`../02-requirements/`), approved Stage 3 roles/permissions (`../03-roles-permissions/`), approved Stage 4 UI/UX (`../04-ui-ux/`), decision records `0001`–`0014` (`../decisions/`), and official vendor documentation checked on 2026-12-01 (listed in `TECH_COMPATIBILITY.md`).
- **Purpose:** show how the confirmed technologies fit together, state what was verified, and name the architecture decisions the owner must make before Stage 6 (Database).
- **Not in scope:** database schema (Stage 6), API contracts (Stage 7), security/booking/payment rules (Stage 8), code, installs, accounts, or any technology not already confirmed.

## Classification

| Label | Meaning |
| --- | --- |
| `Confirmed` | Decided by the owner (`0001`–`0013`, `AGENTS.md`). |
| `Verified` | A vendor fact read in official documentation on 2026-12-01 (source in `TECH_COMPATIBILITY.md`). Not tested in practice. |
| `Unverified` | Not checked, or depends on the owner's account or contracts. |
| `Proposed` | An architecture proposal by Claude. Not approved. |
| `OPEN` | Needs an owner decision (see `OPEN_QUESTIONS.md`). |

## Rules for this stage

1. **No new technology is chosen here.** Frontend framework, document storage, queue/worker and any library beyond the confirmed stack are `OPEN` until the owner approves them (`AGENTS.md`, approval gate).
2. **No business rule is invented.** Where architecture would need a rule that Stage 2 left open (for example RQ-01 concurrent payment success), the gap is named, not filled.
3. **Verified is not proven.** Compatibility claims come from documentation only. A proof-of-concept needs separate approval.

## Deliverables

| File | Content |
| --- | --- |
| `SYSTEM_ARCHITECTURE.md` | Context, components, responsibilities, trust boundaries, booking/payment/notification flows as architecture constraints, requirement trace. |
| `TECH_COMPATIBILITY.md` | Findings per technology (Express on Vercel, Better Auth, MongoDB, Resend, SSLCommerz) with sources and consequences. |
| `OPEN_QUESTIONS.md` | Decisions and unknowns, with the stage each blocks. |

## Status

Stage 5 is **Approved** (2026-12-02). The blocking questions in `OPEN_QUESTIONS.md` are answered; the remaining items carry forward. Stage 6 may begin only after the owner confirms the start.
