# Open Questions — Cholo Stage 4

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01). Items marked OPEN, Proposed or UX-REC stay unresolved; no rule below is decided by this document.**
- **Sources:** Stage 2 `OPEN_QUESTIONS.md`; Stage 3 `OPEN_QUESTIONS.md`; Stage 4 `SCREEN_INVENTORY.md`, `DESIGN_SYSTEM.md`, `RESPONSIVE_BEHAVIOR.md`, `INFORMATION_ARCHITECTURE.md`; decisions `0001`–`0013`.
- **Status:** `OPEN` = unresolved. `Proposed` = design choice awaiting owner approval. `UX-REC` = unapproved UX recommendation, not a requirement. `Blocked` = depends on an unresolved Stage 2/3 requirement.

## 1. Stage 4 Q&A outcomes

| ID | Question posed | Owner answer | Stage 4 handling |
| --- | --- | --- | --- |
| S4-QA-01 | Existing brand colors or logo? | Propose a palette | Palette, type and tokens proposed in `DESIGN_SYSTEM.md` (contrast tested). Needs owner approval. No logo was designed. |
| S4-QA-02 | Device priority? | Equal priority | Every key screen specifies mobile and desktop layouts (`RESPONSIVE_BEHAVIOR.md`). |
| S4-QA-03 | Visual feel? | Clean and trustworthy | High-contrast light UI, restrained accent, status by icon plus text. |
| S4-QA-04 | Dark mode in the first version? | Light mode only | No dark tokens defined. |
| S4-QA-05 | May Super Admin view operators' submitted documents? | Yes, to judge whether an operator is valid | Decision `0013`. Evidence viewer designed (layout only). **Superseded by `0017`: no documents are submitted, so no viewer exists.** |
| S4-QA-06 | Seat types? | One or two seat types is okay | Decision `0013`. Interpretation (at most two types per layout) to confirm: S4-OQ-17. |
| S4-QA-07 | Operator cancels after payment: what does the customer get? | No refund; credit appears on the customer dashboard for the next purchase | Decision `0013` (consistent with `0004`, `0005`, `0009`). |
| S4-QA-08 | When is the customer told? | While intending to buy a ticket | Decision `0013`. Wording pending legal review (RQ-17). |
| S4-QA-09 | Public search or sign-in first? | Search is public; booking needs login | Decision `0013`. Trigger step open: S4-OQ-15. |
| S4-QA-10 | Confirm: at most two seat types per layout? | "ok" | Confirmed; matches `0013`. S4-OQ-17 resolved. |
| S4-QA-11 | Sign-in at Book, after seat selection? | "yes" | Confirmed as the trigger step; selection is kept through sign-in (`UX-REC`). S4-OQ-15 resolved. Method and recovery remain open (RQ-33, RQ-34). |
| S4-QA-12 | What else on the customer dashboard? | "you choose" | Owner delegated. Claude's choice (`UX-REC`, not a requirement): credit balance now; bookings and tickets are added only once RQ-02, RQ-37, RQ-38 are decided. S4-OQ-16 resolved as UX-REC. |

## 2. Design questions needing an owner decision

| ID | Question | Why it matters | Needed before Stage 5? |
| --- | --- | --- | --- |
| S4-OQ-01 | Currency display: "BDT 1,250", "৳1,250", or other; standard (1,250,000) or lakh/crore (12,50,000) grouping? | Money must be unambiguous. Draft uses "BDT" with standard grouping. | No (before UI build) |
| S4-OQ-02 | Date display format. | Draft uses `Mon, 14 Dec 2026`. | No |
| S4-OQ-03 | **Partly resolved (`0013`: one or two seat types).** Still open: type names, who defines them, decks, sleeper berths, blocked cells. (Fares are fixed per route/seat type (fares are fixed per route/seat type, `0007`)? | The seat map and the operator layout editor depend on it. Not defined in Stage 2. | Yes (data model, Stage 6) |
| S4-OQ-04 | Trip result card: which fields beyond endpoints, time, operator, bus type and fare (seats-remaining count? amenities? operator logo)? | Amenities are configurable by operators, but display is not decided. | No |
| S4-OQ-05 | **Placement decided (`0013`: shown while the customer intends to buy, before paying).** Wording still open. | Legal review pending (RQ-17); credit rules RQ-04. No copy is drafted. | Yes (legal) |
| S4-OQ-06 | **Resolved (`0013`): yes.** Originally: may Super Admin view submitted verification evidence? | Approve/reject is confirmed but evidence viewing is Not defined (PM-B-03; RQ-13, RQ-11, RQ-22). Without it the decision screen cannot be completed. | Yes. **Superseded by `0017`: no documents, no viewer.** |
| S4-OQ-07 | Which figures does the operator "earnings summary" show? | Only "own earnings summary" is confirmed; commission snapshot and payable are not (RQ-03, RQ-16). | No |
| S4-OQ-08 | **Resolved (`0013`): search is public; signing in is required to book.** | Decides the landing page and navigation. Blocked by RQ-33. | Yes |
| S4-OQ-09 | Payment hand-off pattern (redirect, hosted page or embedded). | Depends on SSLCommerz integration (RQ-30, RQ-31). Not designed. | Yes (Stage 5/8) |
| S4-OQ-10 | **Approved (owner: "yes proceed", 2026-12-01).** Approve the proposed palette, type scale and component set. | Needed to move from rules to mockups. | No |
| S4-OQ-11 | Approve the accessibility target (WCAG 2.1 AA proposed) — RQ-26. | The system is built to it, but it is not approved. | No |
| S4-OQ-12 | How should unavailable seats be surfaced if a seat becomes unavailable while a customer is selecting (selection holds nothing; a short hold applies while paying, `0019`)? | Depends on RQ-01; no mechanism is invented. | Yes |
| S4-OQ-13 | In-app notification placement, recipients and per-event channel. | RQ-12. Only the item component is defined. | Yes |
| S4-OQ-15 | **Resolved (S4-QA-11): at Book.** At which step is sign-in requested: on pressing "Book" after seat selection, or earlier (on opening a trip)? Is the selection kept through sign-in? | `0013` says login is needed "to book". Mockups assume sign-in at the review step, selection kept (`UX-REC`). | No |
| S4-OQ-16 | **Resolved as UX-REC (S4-QA-12): credit only for now.** What else belongs on the customer dashboard besides the credit balance (bookings, tickets, profile)? | Booking status RQ-02; tickets RQ-37, RQ-38. Mockups show credit only. | No |
| S4-OQ-17 | **Resolved (S4-QA-10): yes.** Confirm "1, 2 seat types": at most two types per layout? | Recorded in `0013` as one or two. | No |
| S4-OQ-14 | **Yes (owner, 2026-12-01).** Will mockups/prototypes of individual screens be produced in this stage after the direction is approved? | This stage specifies content, states and rules; visuals follow approval of the design system. | No |

## 3. Dependencies on open Stage 2/3 requirements

| Screen area | Blocked by | Effect |
| --- | --- | --- |
| Payment outcomes other than Confirmed | RQ-02, RQ-01, RQ-06 | Not designed. |
| Credit balance and redemption amounts | RQ-04 | Balance is shown on the dashboard (`0013`) but no amount basis; redeem control has no computed amount. |
| Booking status, tickets | RQ-02, RQ-37, RQ-38 | `SCR-C-07`, `SCR-C-08` Not designed. |
| Sign-in, recovery, email verification gating | RQ-33, RQ-34, RQ-21, RQ-20 | `SCR-C-10` Not designed; landing page unresolved. |
| Operator verification status and onboarding | RQ-13, RQ-28 | `SCR-O-02` Not designed; `SCR-O-01` Partial. |
| Fleet lock behavior | RQ-09, RQ-10 | Partial layout/fare edit screens. |
| Trip changes | RQ-07, RQ-40 | Reschedule impact and booking view Not designed. |
| Settlement | RQ-16, RQ-29, RQ-03 | Submission only; no lifecycle screens. |
| Notifications | RQ-12 | Component only. |
| Physical buses, assignment | RQ-35, RQ-36 | `SCR-O-10` Not designed. |
| Audit, financial views | RQ-11, RQ-19 | `SCR-A-04`, `SCR-A-05` Not designed. |

All eight Stage 2 implementation blockers (RQ-01, RQ-02, RQ-04, RQ-06, RQ-16, RQ-17, RQ-18, RQ-30) remain OPEN. Stage 4 resolves none of them.

## 4. UX recommendations (not mandatory)

| ID | Recommendation | Basis |
| --- | --- | --- |
| UX-REC-01 | On seat selection, show a persistent line that selected seats are not reserved until payment is verified and the seat is confirmed. | Confirmed rule (`0004`, FR-X-02); wording is the recommendation. |
| UX-REC-02 | Show the total charged and the (legally approved) no-cancellation/no-refund notice before the **Pay online** action. | Trust in a no-refund model; wording and placement blocked by RQ-17. |
| UX-REC-03 | Use confirmation dialogs with explicit verb labels for hide/remove, cancel trip, reject operator. | Irreversible or customer-affecting actions. |
| UX-REC-04 | On mobile, keep the fare summary and primary action in a sticky bar. | One-handed completion of the booking flow. |
| UX-REC-05 | Keep the four-step booking indicator visible throughout the flow. | Orientation. |
| UX-REC-06 | When moderation is blocked by active bookings, show the reason without exposing any booking record. | Admin has no booking view (RQ-11, RQ-19). |

## 5. Approval status

Stage 4 is **Approved** (2026-12-01). It changes no Stage 0–3 requirement, decision or permission; open items carry forward.
