# 04 — UI/UX & Design System

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01, under the owner's delegation). No implementation authorized.**
- **Sources:** `../../AGENTS.md`, `../../README.md`, approved Stage 2 requirements (`../02-requirements/`), approved Stage 3 roles/permissions/journeys (`../03-roles-permissions/`), decision records `0001`–`0013` (`../decisions/`), and the Stage 4 Q&A recorded in `OPEN_QUESTIONS.md`.
- **Baseline:** Stages 0–3 are approved. All eight Stage 2 implementation blockers remain OPEN, as do the Stage 2/3 `Not defined` items. This stage designs only what those documents define.

## Classification

| Label | Meaning |
| --- | --- |
| `Derived` | Taken directly from an approved decision, Stage 2 requirement, or Stage 3 permission/journey. |
| `Proposed` | A design choice made in this stage (visual identity, layout, component behavior). Not a business rule. Needs owner approval. |
| `UX-REC` | An unapproved UX recommendation. Not mandatory and not a requirement. |
| `Partial` | The confirmed part of a screen is designed; the open parts are marked and not designed. |
| `Not designed` | Blocked by an unresolved requirement. The screen is listed so it is not forgotten, but no layout or behavior is defined. |
| `Not defined` / OPEN | Inherited from Stage 2/3. No access, behavior, copy, or layout is assumed. |

## Rules for this stage

- A screen never grants a permission. Screen access follows `../03-roles-permissions/PERMISSION_MATRIX.md`; `Not defined`, `None` and `System-only` rows produce no screen action for that role.
- No business rule, policy wording, refund or compensation behavior, ticket content, or notification recipient is invented. Where a screen needs one, the slot is marked `Not designed` and linked to its RQ.
- No technology was chosen in Stage 4 (the frontend framework was later chosen in `0014`; component library, icon set, font delivery, state management). Tokens and components are defined independently of any implementation (Stage 5 decides).
- English only, Asia/Dhaka, 12-hour time (`0008`, `0011`). Light mode only for the first version (owner answer S4-QA-04).

## Deliverables

| File | Purpose |
| --- | --- |
| `INFORMATION_ARCHITECTURE.md` | Role-based sitemaps, navigation model, content hierarchy, access boundaries. |
| `SCREEN_INVENTORY.md` | Every screen with status, source journey/permission/requirement refs, states, and blockers; key screen specifications. |
| `RESPONSIVE_BEHAVIOR.md` | Breakpoints, layout adaptation, and per-screen mobile/desktop behavior (equal priority). |
| `DESIGN_SYSTEM.md` | Principles, tokens (color with tested contrast, type, spacing, shape, motion), components, states, content and formatting rules, accessibility. |
| `OPEN_QUESTIONS.md` | Stage 4 Q&A outcomes, design questions, dependencies on open requirements, UX recommendations. |

## Approval status

Stage 4 is **Approved** (recorded 2026-12-01, under the owner's delegation). Open items carry forward.

- **Mockups:** see `MOCKUPS.md` (illustrative, not requirements).
