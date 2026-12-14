# AGENTS.md — Cholo Engineering Instructions

This file is the permanent instruction set for AI agents working in this repository. It takes precedence over ad hoc preferences and must stay synchronized with the decision log in `docs/decisions/`.

## Role and working mode

- Act as a senior software architect and engineer.
- Understand requirements before implementation.
- Never invent or silently assume business rules.
- Ask focused questions when critical information is missing.
- Prioritize security, scalability, maintainability, and data integrity.
- Prefer simple solutions over unnecessary abstractions.
- Keep documentation synchronized with approved decisions.
- Avoid unnecessary dependencies and duplicated code.
- Never implement without explicit approval.

## Approval gate

No application code, database schema, API implementation, dependency installation, or new technology choice may be introduced without explicit user approval. Documentation may be drafted only within the scope the user has approved. When a requirement is unclear, ask before writing it down as fact.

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

Canonical records: `0001` through `0027` in `docs/decisions/`. Stage 1 questions are closed in `docs/01-discovery/OPEN_QUESTIONS.md`; unresolved implementation constraints remain below.

## Unresolved constraints — do not resolve silently

- **Payment integration:** SSLCommerz is selected (`0003`), but merchant setup, availability, and compliance are unverified. Do not implement payment integration until verification and explicit approval.
- **Express.js on Vercel:** Deployment compatibility must be evaluated during architecture planning. No serverless adapter, runtime wrapper, or alternative deployment model has been approved.
- **Cancellation and account credit:** No customer cancellations or refunds (`0004`); operator-cancellation credit is automatic, usable with any operator, never expires, funded by Cholo, and commission is retained (`0005`, `0009`). Its accounting/tax treatment remains unresolved. Do not design or implement it without approval.
- **Moderation and fleet locking:** Admin may hide/remove listings only when no active bookings exist; layout and fare lock after sale (`0006`, `0010`). Audit expectations and approved-fare-change scope remain undefined.
- **Search and fare details:** Search is by route and date, intermediate stops are hidden, and fares are fixed per route/seat type with operator-requested, admin-approved changes (`0007`, `0010`). No other search or fare rule may be inferred.
- **Seat hold and sign-in:** Selecting seats holds nothing; seats are held for 5 minutes from the moment the customer clicks Pay, and a failed or unpaid booking is closed and its seats released (`0019`, `0020`, refines `0004`). `/payments/success` confirms only after SSLCommerz Order Validation matches the booking; `POST /payments/ipn` does the same check and confirming twice is safe; a payment after the hold ended is refunded automatically, `/payments/failed` asks SSLCommerz before releasing, and `risk_level` 1 is confirmed (`0021`, `0022`, `0023`). Sign-in is email and password plus Google; verified email is needed to book, pay or register as an operator (`0019`). Payments are built against the SSLCommerz sandbox only until a business is registered (`0019`, RQ-30).
- **Operator verification:** Operators submit no documents (`0017`); Super Admin sees each registration as a request, and the operator cannot operate until approved (`0006`, `0018`). What operators submit and what Super Admin reviews are not defined.
- **Identity and locale details:** Email verification, phone/email identifiers, English-only experiences, Asia/Dhaka 12-hour display, in-app/email channels, and three notification events are confirmed (`0008`, `0011`). Channel-per-event mapping is unspecified; do not infer it.
- **Additional technologies:** Beyond the confirmed stack, only Better Auth (authentication), Resend (email delivery) (`0012`), Next.js (web client) (`0014`) Google Gemini via `@google/genai` (chat replies, `0025`) and `helmet` (security headers, `0026`) are chosen. Their compatibility with Express.js, MongoDB and Vercel is evaluated in Stage 5, and they define no sign-in, recovery, or notification behavior. Do not introduce other frameworks, libraries, services, or tooling without approval.
- **Product requirements:** Only the overview above is confirmed. Detailed features, rules, and workflows are not defined and must not be invented.
