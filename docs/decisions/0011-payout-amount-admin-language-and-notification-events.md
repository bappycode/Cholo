# Decision 0011 — Payout Amount, Admin Language, and Notification Events

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 final answers to Q1.3c, Q5.2b, and Q5.4b
- **Relationship:** Refines `0005`, `0008`, and `0009`; completes the Stage 1 question set.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Minimum payout | On-request operator settlement has a minimum of **5,000 BDT**. |
| 2 | Admin language | The Super Admin experience is **English**, matching customer and operator experiences. |
| 3 | Notification events | In-app and email notifications are triggered for **booking confirmation**, **operator reschedule/cancel**, and **credit issued**. |

## Constraints attached to these decisions

- The confirmed settlement control is the minimum payout threshold; no hold or reserve has been specified or approved.
- Notification events for standalone payment success or payout processing are not confirmed. Booking confirmation follows online payment at booking (`0007`); do not infer a separate notification contract.
- Which channel is used for each confirmed event is not specified.
- No payout, localization, or notification implementation is approved.
