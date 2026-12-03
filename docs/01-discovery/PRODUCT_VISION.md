# Product Vision — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Stage 1 draft; contains confirmed decisions, labeled hypotheses, and resolved questions. Nothing here is an approved requirement yet.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`. Stage 1 questions are closed in `OPEN_QUESTIONS.md`.

## Purpose

This document frames what Cholo is and the problem it is intended to solve. It does not define requirements, screens, data models, or architecture.

## Confirmed product definition

Cholo is a Bangladesh-focused, multi-operator bus ticket marketplace delivered as a responsive web application, priced in BDT. The confirmed technical direction and initial constraints are in decision `0001`; the confirmed roles, ownership rules, booking scope, scheduling, revenue, and payment responsibility are in decision `0002`.

Confirmed boundaries relevant to the vision:

- **Participants:** Super Admin (administrative-only), Bus Operator, Customer (`0002`, `0006`).
- **Supply side:** Operators self-register, are verified by an admin, and create and manage their own routes, bus types, seat layouts, and schedules — both manual and recurring (`0002`).
- **Demand side:** Customers search by route and date with intermediate stops hidden (`0007`, `0010`), book the full route only (`0002`), and choose multiple seats (`0007`); stop-to-stop bookings are out of scope. Customers cannot cancel and there are no refunds (`0004`).
- **Commercial basis:** Platform commission earned at payment success; platform is merchant of record and handles payments and settlements via SSLCommerz (`0002`, `0003`). Integration is not approved.

## Value hypothesis — unvalidated

> Customers get a single place to find and book bus tickets across operators. Operators get a channel to publish trips and sell seats without building their own ticketing systems. The platform earns a commission on successful bookings.

This is a discovery hypothesis derived from the marketplace description, not a confirmed customer need or a validated value proposition. Evidence and success measures have not been provided.

## Scope posture for an initial launch

- Keep the solution appropriate for an initial launch and avoid unnecessary complexity (`AGENTS.md`).
- Do not add features to "complete" the vision without approval.
- Intermediate stop-to-stop booking is not part of the vision (`0002`).

## Not yet defined

- Target customer segments and their primary pain points.
- What happens after payment success in a booking's lifecycle (ticket issuance, trip completion, and operator-cancellation credit mechanics).
- Success metrics, launch geography beyond Bangladesh, and launch scale expectations.
- Whether the vision includes any operator-facing value beyond route/trip management and settlements.

Tracked in `OPEN_QUESTIONS.md`; do not fill these in by inference.
