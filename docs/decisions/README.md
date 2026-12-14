# Decision Log

Canonical record of approved decisions for Cholo.

- `0001-initial-confirmed-decisions.md` — Confirmed product, stack, deployment, and constraints at project initialization.
- `0002-stage-1-confirmed-product-decisions.md` — Confirmed roles, ownership rules, booking scope, scheduling, revenue, and payment responsibility from Stage 1.
- `0003-payment-and-financial-decisions.md` — SSLCommerz replaces Stripe; Cholo is merchant of record; commission at payment success; on-request settlement.
- `0004-booking-cancellation-and-trip-change-decisions.md` — No customer cancellation or refunds; seat confirmed on payment; operator reschedule/cancel with fare credit.
- `0005-commission-base-payout-and-credit-details.md` — Commission on total charged; minimum payout threshold; automatic cross-operator credit.
- `0006-verification-and-admin-authority.md` — Registration + identity evidence; Super Admin verification and listing moderation; reusable locked templates; admin-only role. Evidence part superseded by `0017`.
- `0007-search-fares-and-booking-details.md` — Route/date search; multiple customer-chosen seats; operator-set fixed fares; online payment at booking.
- `0008-identity-locale-notifications-and-compliance.md` — Email verification; phone/email identifiers; English only; Asia/Dhaka 12-hour; in-app + email; no known obligations reported.
- `0009-credit-funding-and-commission-on-cancellation.md` — Commission retained on cancellation; credit never expires and is funded by Cholo.
- `0010-fleet-locking-moderation-and-fare-changes.md` — Layout + fare locked after sale; no moderation with active bookings; intermediate stops hidden; fare changes need admin approval.
- `0011-payout-amount-admin-language-and-notification-events.md` — 5,000 BDT minimum payout; English admin; three confirmed notification events.
- `0012-authentication-and-email-delivery-technologies.md` — Better Auth for authentication and Resend for email delivery; no behavior defined; compatibility evaluated in Stage 5.
- `0013-evidence-access-seat-types-credit-visibility-and-guest-search.md` — Super Admin may view verification evidence; one or two seat types per layout; credit shown on customer dashboard and no-refund/credit notice at purchase intent; public search, sign-in to book. Evidence-viewing part superseded by `0017`.
- `0014-frontend-database-host-document-storage-and-domain.md` — Next.js frontend; MongoDB Atlas; verification documents stored in MongoDB with a size cap; one-domain intent. Document-storage part superseded by `0017`.
- `0015-seat-confirmation-integrity-and-commission-snapshot.md` — Atomic seat confirmation (REC-06) and commission snapshot (REC-02) approved; REC-01, REC-03, REC-04, REC-05 not approved.
- `0016-data-safety-recommendations-and-money-storage.md` — REC-01, REC-03, REC-04, REC-05 approved; money stored as integer paisa.
- `0017-operator-documents-removed-and-api-answers.md` — Operators submit no documents; booking status readable by its customer; guests view seat availability; first fare set directly; Stage 6 additions approved.
- `0018-operator-registration-request-and-approval-wait.md` — Super Admin sees each registration as a request; the operator cannot operate until approved.
- `0019-seat-hold-while-paying-sign-in-and-sandbox-payments.md` — Short seat hold while paying; unpaid bookings close; email+password and Google sign-in; payments built in sandbox until a business is registered.
- `0020-hold-starts-at-pay-and-failed-payment-releases-seats.md` — Book creates an unheld booking; Pay starts a 5-minute hold; payment success confirms, failure releases seats right away; success and failure return through the API (sandbox only, no payment validation yet).
- `0021-payment-success-validated-with-sslcommerz.md` — Payment success confirms only after SSLCommerz Order Validation matches tran_id, amount and currency; every check stored in `payments`; risk_level 1 confirmed in sandbox only; IPN not built.
- `0022-ipn-validation-and-safe-double-confirmation.md` — IPN route validates with SSLCommerz like the success return; VALIDATED accepted on match; IPN and browser arriving together confirm once.
- `0023-late-payment-refund-failed-check-and-risk.md` — Late payment refunded automatically with "Ticket holding expired"; /payments/failed asks SSLCommerz first; risk_level 1 confirmed; mismatch logged only; confirm in one transaction.
- `0024-dashboard-apis.md` — Passenger, operator and admin dashboard APIs (aggregation pipelines, indexes); ticket sales without commission; credit balance still waits for RQ-04.
- `0025-chat-widget-design.md` — Chat button and window for every signed-in role; answered by Gemini from the user's own dashboard data and the FAQ (`chat-faq.md`) only.
- `0026-api-security-hardening.md` — Open data and test routes removed, rate limits, safer redirect and errors, `helmet`.
- `0027-bookings-pages-for-admin-and-operator.md` — Bookings table for admins and operators; operators see their own buses and passenger names only.

Add new records here only after a decision is explicitly approved. Keep `AGENTS.md` and `README.md` synchronized with this log.
