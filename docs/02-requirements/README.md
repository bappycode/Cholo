# 02 — Requirements

Purpose: translate confirmed Stage 1 discovery into testable requirements without changing policy.

Status: **Approved** (project owner; status recorded 2026-12-01). No implementation is authorized. Stage 3 (Draft) uses this stage as its baseline. All eight implementation blockers remain open.

Deliverables: `PRD.md`, `SRS.md`, `FEATURE_MATRIX.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `ACCEPTANCE_CRITERIA.md`, `OPEN_QUESTIONS.md`.

Classification: `Confirmed` items are decision-supported. `OPEN` items are unresolved. `REC` items are recommendations and are **not mandatory acceptance gates** until approved. `Not defined` marks core gaps; no access or behavior is implied.

Terminology: *payment-status verification* confirms success with the provider. *Callback authentication/verification* confirms a callback is genuine (REC-01/RQ-06). See `SRS.md`.

Implementation blockers are listed in `OPEN_QUESTIONS.md`: RQ-01, RQ-02, RQ-04, RQ-06, RQ-16, RQ-17, RQ-18, and RQ-30. Additional core gaps (authentication, recovery, physical buses, bus-trip assignment, ticket issuance/retrieval) are also open.

## Amendments after approval

- **2026-12-01 — decision `0013`:** the customer's credit balance is shown on the customer dashboard. Updated `FEATURE_MATRIX.md` (F-11 and role summary), `SRS.md` (FR-C-07, §1.5, §2.5, §2.6, §5), `ACCEPTANCE_CRITERIA.md` (AC-14, AC-15) and `OPEN_QUESTIONS.md` (RQ-04 wording). RQ-04 remains a blocker for credit amounts. `0013` also makes search public and requires sign-in to book, and lets Super Admin view submitted verification evidence; these are recorded in Stage 3 (PM-A-07–PM-A-09, PM-B-03) and leave RQ-33 and RQ-13 open for their remaining parts. No other requirement changed.
- **2026-12-02 — decision `0015`:** REC-06 (atomic seat confirmation) and REC-02 (commission snapshot) are approved. REC-01, REC-03, REC-04 and REC-05 remain unapproved recommendations. RQ-01 (outcome for a payment that arrives after the seat is taken) and RQ-03 (commission rate) remain open.
- **2026-12-02 — decision `0016`:** REC-01, REC-03, REC-04 and REC-05 are approved. Callback-genuineness method (RQ-06, RQ-30) and audit retention/access (RQ-11) remain open.
- **2026-12-02 — decision `0017`:** operators submit no verification documents. Updated `SRS.md` (FR-O-01, §2.1, VAL-07), `ACCEPTANCE_CRITERIA.md` (AC-01), `FEATURE_MATRIX.md` and `PRD.md` (F-01), `NON_FUNCTIONAL_REQUIREMENTS.md` (SEC-08) and `OPEN_QUESTIONS.md` (RQ-22). Super Admin approval and the four operator states are unchanged. What an operator submits and what Super Admin reviews are open (S7-OQ-15, RQ-13).
- **2026-12-02 — decision `0019`:** seats are held briefly while the customer pays (selection still holds nothing); an unpaid booking is closed when the hold ends; sign-in is email and password plus Google; payments are built in the sandbox only until a business is registered. Updated `SRS.md` (§2.3, §2.4, BR-11, §1.5, §5), `NON_FUNCTIONAL_REQUIREMENTS.md` (AVAIL-03) and `OPEN_QUESTIONS.md` (RQ-01, RQ-02, RQ-20, RQ-33, RQ-34). The outcome for a payment that succeeds after the hold ended is still open (RQ-01).
