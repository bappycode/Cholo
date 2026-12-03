# Decision 0008 — Identity, Locale, Notifications, and Compliance Input

- **Status:** Confirmed
- **Source:** Project owner, Stage 1 answers to questions Q5.1–Q5.5
- **Relationship:** Refines the Bangladesh-specific scope; does not change any prior decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Verification and identification | **Email is used for verification**. **Both phone and email are used for identification**. |
| 2 | Languages | **English only** for customer and operator experiences. |
| 3 | Timezone and display | **Asia/Dhaka** with **12-hour** time display for schedules. |
| 4 | Notification channels | **In-app and email** notifications. |
| 5 | Regulatory input | The owner reports **no known regulatory obligations to model at this stage**. |

## Constraints attached to these decisions

- Phone-based verification (for example, SMS OTP) is not confirmed; phone is an identifier only.
- The admin experience language is not specified.
- Which events trigger in-app or email notifications is not specified.
- Decision 5 is an owner statement, not a legal conclusion. It does not assert that no laws apply. If obligations are identified later, record them as a new decision before modeling them.
- No identity, localization, notification, or compliance implementation is approved.
