# Decision 0019 — Seat Hold While Paying, Sign-in Methods, Sandbox-first Payments

- **Status:** Confirmed
- **Source:** Project owner, Stage 8 Q&A, 2026-12-02. Answers recorded: "we need to seat hold for that moment I think"; "2-3 minutes or 5 minutes I think"; "Email + password, plus Google sign-in"; "No registered yet we will start with sandbox".
- **Relationship:** Changes the "no seat hold" part of `0004` for the payment window only. Answers part of RQ-01, RQ-02, RQ-20, RQ-33, RQ-34 and RQ-30. Adds Google sign-in to `0012` (Better Auth). Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Seat hold | A customer's seats are **held for a short time while they pay**. Selecting seats still holds nothing (`0004`). The hold starts when payment starts and ends when payment is confirmed, fails, is cancelled, or the time runs out. |
| 2 | Hold length | Short: the owner named 2–3 or 5 minutes. Stage 8 proposes **5 minutes** as an adjustable setting. |
| 3 | Unpaid booking | A booking whose hold ends without a confirmed payment is closed. It is not confirmed and its seats are free again. |
| 4 | Sign-in | **Email and password, plus Google sign-in.** A verified email is needed before booking, paying, or registering as an operator. Password recovery is by an emailed link. |
| 5 | Payments | Cholo has no registered business yet. The SSLCommerz integration is built and tested in the **sandbox only**. Live payments wait for business registration and merchant approval (RQ-30). |

## Constraints attached

- What happens to a payment that **succeeds after the hold ended** and the seat is already taken is not decided (RQ-01). Stage 8 proposes credit for the full amount.
- Whether a Google account counts as a verified email, and Google sign-in details, are Stage 8 proposals.
- Recording the verified-email gate and recovery link comes from the option the owner picked; the owner may change them.
- Confirmation still requires payment-status verification with the provider (`0003`, `0004`).
- No implementation is approved.
