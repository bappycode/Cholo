# Decision 0005 — Commission Base, Payout Threshold, and Credit Details

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to Q1.2b, Q1.3b, and Q2.4b
- **Relationship:** Refines `0003` and `0004`; does not change the commission timing, settlement cycle, or no-refund stance.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Commission base | The percentage commission applies to the **total amount charged, including taxes and fees** ("fare plus fees"). |
| 2 | Settlement threshold | On-request operator settlement has a **minimum payout threshold**. |
| 3 | Operator-cancellation credit | The fare credit after an operator cancellation is **issued automatically** and is **usable with any operator**. |

## Constraints attached to these decisions

- The **minimum payout amount in BDT** is not decided.
- Whether any **holds or reserves** apply in addition to the threshold is not specified.
- Credit **expiry, funding source (platform versus cancelling operator), and accounting/tax treatment** are not decided.
- Whether commission earned at payment success (`0003`) is retained or reversed when an operator cancels is not decided.
- No ledger, payout, credit, or tax implementation is approved by this record.

## Risk note

A credit usable with any operator but funded by a single cancelling operator creates cross-operator liability and reconciliation questions. These remain open in `OPEN_QUESTIONS.md` and must not be resolved by inference.
