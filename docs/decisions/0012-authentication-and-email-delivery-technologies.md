# Decision 0012 — Authentication and Email Delivery Technologies

- **Status:** Confirmed
- **Source:** Project owner. Stated during Stage 3 Q&A ("we can use better auth & resend, mongo db as database") and confirmed on 2026-12-01.
- **Relationship:** Refines the `0001` constraint "No additional technologies have been selected" for authentication and email delivery only. Does not change `0008` or `0011`.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Authentication | **Better Auth** is the chosen authentication technology. |
| 2 | Transactional email delivery | **Resend** is the chosen email delivery service. |
| 3 | Database | MongoDB remains the database (`0001`); unchanged. |

## Constraints attached to these decisions

- Choosing a tool does not define behavior. Who can sign in, account creation and role provisioning, credential/session/token policy, account recovery, and which actions require verified email remain open (RQ-33, RQ-34, RQ-21, RQ-20).
- Notification events and channels remain as confirmed in `0008` and `0011`. Recipients and channel-per-event mapping remain open (RQ-12). Retention/access/deletion of email, phone and verification documents remains open (RQ-22).
- Compatibility of Better Auth and Resend with Express.js, MongoDB and Vercel has not been evaluated. It must be evaluated during Stage 5 (System Architecture). If a tool proves unsuitable, record a superseding decision.
- No dependency is installed and no implementation is approved by this record.
