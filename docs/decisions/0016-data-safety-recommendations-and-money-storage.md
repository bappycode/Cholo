# Decision 0016 — Data-Safety Recommendations and Money Storage

- **Status:** Confirmed
- **Source:** Project owner, Stage 6 Q&A, 2026-12-02 ("Yes for your questions"), answering Claude's two questions: whether to approve the remaining data-safety recommendations, and whether to store money in paisa.
- **Relationship:** Completes the approvals begun in `0015`. Approves REC-01, REC-03, REC-04 and REC-05 from Stage 2 `OPEN_QUESTIONS.md`.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Payment notices (REC-01) | A payment notice is relied on for a state change only after its genuineness is established. Method is open (RQ-06). |
| 2 | Duplicates (REC-04) | Repeated payment notices, bookings, credits and payouts take effect only once (SEC-05, DI-02). |
| 3 | Financial and audit records (REC-03, REC-05) | Financial and audit entries are append-only. Mistakes are corrected by new entries, never by editing (SEC-09, DI-03). |
| 4 | Money storage | Money is stored as **integer paisa** (1 BDT = 100 paisa), currency BDT only. |

## Constraints attached

- How genuineness is established (RQ-06, RQ-30), what the customer sees when a notice is duplicate, late or conflicting (RQ-01, RQ-02), audit retention and access (RQ-11), and ledger structure (RQ-16, RQ-18, RQ-32) remain open.
- No implementation is approved.
