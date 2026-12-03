# Business Workflows — Cholo

- **Stage:** 1 — Product Discovery
- **Status:** Draft. Steps marked **Confirmed** come from the decision log; steps marked **Open** are unresolved and must not be implemented as written.
- **Sources:** Decision records `0001` through `0011` in `../decisions/`. Stage 1 questions are closed in `OPEN_QUESTIONS.md`.

## 1. Customer journey

| Step | Status | Known / open |
| --- | --- | --- |
| Find a trip | Partly confirmed | Customers search by route and date; intermediate stops are hidden (`0007`, `0010`); result ordering and fare display details are undefined |
| Select trip and seat | Partly confirmed | Full-route booking only (`0002`); multiple seats chosen by the customer (`0007`); seat confirmed only after payment succeeds (`0004`). Seat limits are undefined |
| Book and pay | Confirmed | Payment is online at booking (`0007`) via SSLCommerz (`0003`); commission earned at payment success (`0003`); seat confirmed on payment success (`0004`). Specific payment method options are undefined |
| Receive ticket | Open | Ticket content, delivery channel, and proof-of-purchase rules are undefined |
| Cancel / request refund | Confirmed | Customers may not cancel and there are no refunds (`0004`). If an operator cancels, fare value is automatically credited to the customer's account for any operator, no expiry, funded by Cholo, commission retained (`0005`, `0009`); accounting is open |

## 2. Operator journey

| Step | Status | Known / open |
| --- | --- | --- |
| Register | Confirmed | Self-registration is allowed (`0002`) |
| Verification | Confirmed / Open | Super Admin verifies using business registration and identity documents (`0006`); review criteria and timing are open |
| Create routes | Confirmed / Open | Operators create and manage their own routes (`0002`); naming, stop representation, and moderation are open |
| Configure bus types and seat layouts | Confirmed / Open | Operators configure their own bus types and seat layouts (`0002`) as reusable templates; layout and fare lock once tickets are sold (`0006`, `0010`); defaults are open |
| Create schedules | Confirmed / Open | Manual and recurring schedules are supported (`0002`); operators may reschedule or cancel after sales (`0004`); recurrence limits and exception handling are open |
| View bookings | Open | Visibility scope, timing, and export needs are undefined |
| Earnings and settlement | Confirmed | Platform settles operators (`0002`) on request (`0003`) with a 5,000 BDT minimum payout (`0005`, `0011`); no hold or reserve is confirmed |

## 3. Admin journey

| Step | Status | Known / open |
| --- | --- | --- |
| Approve operators | Confirmed / Open | Super Admin approves/rejects using registration and identity documents (`0006`); decision criteria and timing are open |
| Moderate listings | Confirmed / Open | Super Admin may hide or remove listings but not those with active bookings (`0006`, `0010`); audit expectations are undefined |
| Configure commissions | Partly confirmed | Commission earned at payment success (`0003`) on total charged including taxes/fees (`0005`); rate is undefined. Fare changes require Super Admin approval (`0010`) |
| Handle refunds | Confirmed / Open | No refund policy exists (`0004`); admin role in operator-cancellation credit is undefined |
| Manage settlements | Partly confirmed | Settlements are a platform responsibility (`0002`), on request (`0003`), with a minimum payout threshold (`0005`); review and exception handling are undefined |
| Platform management | Confirmed / Open | Super Admin is administrative-only and cannot create operators or book tickets (`0006`); other scope is undefined |

## 4. Operational lifecycle

| Area | Status | Known / open |
| --- | --- | --- |
| Seat availability | Open | How inventory is calculated, held during payment, released, and prevented from overselling is undefined |
| Trip changes | Partly confirmed | Operators may reschedule or cancel after sales (`0004`); customer notification and credit mechanics are undefined |
| Cancellations | Confirmed | No customer cancellation and no refunds (`0004`); operator cancellation produces account credit with undefined mechanics |
| Financial reconciliation | Partly confirmed | Platform is merchant of record and handles collection and settlement (`0002`, `0003`); commission retained on cancelled trips (`0009`); reconciliation of fees, chargebacks, payouts, and platform-funded credits is undefined |

## 5. Bangladesh-specific workflow considerations

Confirmed:

- Email is used for verification; phone and email are both identifiers (`0008`).
- Customer and operator experiences are English-only (`0008`).
- Schedules use Asia/Dhaka with 12-hour display (`0008`).
- Notifications use in-app and email channels for booking confirmation, operator reschedule/cancel, and credit issued (`0008`, `0011`).
- All experiences, including Super Admin, are English-only (`0008`, `0011`).
- The owner reports no known regulatory obligations to model at this stage (`0008`); this is not a legal conclusion.

Unspecified:

- Which channel is used for each confirmed notification event.
- Whether obligations emerge later and require a new decision.

Stage 1 questions are closed in `OPEN_QUESTIONS.md`.
