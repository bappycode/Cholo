# Cholo

Production-grade multi-operator bus ticket marketplace for Bangladesh.

## Overview

Cholo is a responsive web application for a bus ticket marketplace serving the Bangladesh market. Prices and monetary values are expressed in BDT. The confirmed backend is Node.js with Express.js, backed by MongoDB, with Vercel as the deployment target and a deliberately simple infrastructure approach.

Stages 0–7 (initialization, discovery, requirements, roles and permissions, UI/UX, architecture, database, API) are approved. Several requirements remain open (see `docs/02-requirements/OPEN_QUESTIONS.md`), and nothing in this repository authorizes implementation.

## Confirmed decisions

| Area | Decision |
| --- | --- |
| Product | Cholo |
| Market | Bangladesh |
| Currency | BDT |
| Platform | Responsive web application |
| Frontend | Next.js (`0014`) |
| Backend | Node.js + Express.js |
| Database | MongoDB (hosted on MongoDB Atlas, `0014`) |
| Payment gateway | SSLCommerz (confirmed; replaces the earlier Stripe preference) |
| Deployment | Vercel |
| Infrastructure approach | Keep it simple |
| Authentication | Better Auth (`0012`) |
| Email delivery | Resend (`0012`) |

Canonical records: `0001` through `0022` in `docs/decisions/`. Stage 1 questions are closed in `docs/01-discovery/OPEN_QUESTIONS.md`.

## Development status

- **Stage:** Stages 0–8 approved; Stage 9 (testing) has not started. Documentation only.
- **Application code:** None.
- **Database schemas:** None.
- **API implementations:** None.
- **Dependencies installed:** None.
- **Payment integration:** Not implemented; merchant eligibility is unresolved.

## Documentation map

| Path | Purpose |
| --- | --- |
| `AGENTS.md` | Permanent AI engineering instructions and approval gate |
| `docs/01-discovery/` | Discovery research and problem framing |
| `docs/02-requirements/` | Approved requirements (PRD, SRS, feature matrix, non-functional requirements, acceptance criteria, open questions) |
| `docs/03-roles-permissions/` | Roles, permissions and user journeys (Stage 3 — Approved) |
| `docs/04-ui-ux/` | UI/UX direction and design system (Stage 4 — Approved) |
| `docs/05-architecture/` | System architecture and technology compatibility (Stage 5 — Approved) |
| `docs/06-database/` | Database design (Stage 6 — Approved) |
| `docs/07-api/` | API design (Stage 7 — Approved) |
| `docs/08-security/` | Security and data-protection planning |
| `docs/09-testing/` | Test strategy and quality planning |
| `docs/10-roadmap/` | Delivery roadmap and sequencing |
| `docs/11-deployment/` | Vercel deployment planning |
| `docs/decisions/` | Canonical decision log |

## Open items

- Verify SSLCommerz merchant setup and compliance before any payment work.
- Evaluate Express.js deployment compatibility with Vercel during architecture planning.
- Resolve the eight Stage 2 implementation blockers (RQ-01, RQ-02, RQ-04, RQ-06, RQ-16, RQ-17, RQ-18, RQ-30) before related implementation.
- Define credit accounting/tax treatment and channel-per-event notification mapping.
- Evaluate Better Auth and Resend compatibility with Express.js, MongoDB and Vercel during architecture planning.
- Confirm additional technologies only through explicit decisions.

## Governance

All agents must follow `AGENTS.md`. Implementation requires explicit approval; unresolved items must not be assumed away.
