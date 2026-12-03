# Responsive Behavior — Cholo Stage 4

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01, under the owner's delegation). No implementation authorized.**
- **Sources:** decision `0001` (responsive web application); Stage 2 NFR `ACC-01`, `ACC-03`, AC-23; Stage 4 `SCREEN_INVENTORY.md`, `DESIGN_SYSTEM.md`; owner answer S4-QA-02 (equal priority for mobile and desktop).
- **Classification:** All breakpoints, sizes and layout choices here are `Proposed` (not business rules). The accessibility conformance target is not approved (RQ-26; proposed WCAG 2.1 AA).

## 1. Principle: equal priority

Mobile and desktop are designed together; neither is a scaled-down version of the other. Each key screen below states both layouts. The customer marketplace and the operator/admin consoles share one design system but may differ in density.

## 2. Breakpoints (Proposed)

| Name | Width (CSS px) | Typical device | Columns | Page margin |
| --- | --- | --- | --- | --- |
| xs | 0–479 (design base 360) | Phone | 4 | 16 |
| sm | 480–767 | Large phone / small tablet | 4 | 24 |
| md | 768–1023 | Tablet | 8 | 32 |
| lg | 1024–1279 | Small laptop / landscape tablet | 12 | 32 |
| xl | 1280+ | Desktop | 12 (max content width 1200) | auto |

Rules: no horizontal scrolling of page content at any width from 320 px (WCAG 1.4.10 reflow, proposed target); content remains usable at 200% text zoom; layouts reflow rather than scale.

## 3. Touch and pointer

- Minimum interactive target **44 × 44 CSS px** (Proposed; stricter than the 24 px WCAG 2.2 AA minimum). Seat targets follow this rule on touch widths.
- Every action reachable by keyboard; visible focus ring on every interactive element.
- Hover is never the only way to reveal information.

## 4. Navigation adaptation

| Area | xs–sm | md | lg–xl |
| --- | --- | --- | --- |
| Marketplace header | Logo + Search + account-entry slot; menu collapses into a single menu button if more items are added later | Same, inline | Same, inline |
| Operator console | Top bar + drawer menu | Collapsible sidebar | Persistent left sidebar |
| Admin console | Top bar + drawer menu | Collapsible sidebar | Persistent left sidebar |

The booking flow keeps a compact step indicator (Search → Seats → Review & pay → Outcome) at every width.

## 5. Per-screen behavior

| Screen | Mobile (xs–sm) | Desktop (lg–xl) |
| --- | --- | --- |
| SCR-C-01 Search | Stacked fields (origin, destination, date), full-width primary button. | Inline horizontal form; swap-route control between origin and destination. |
| SCR-C-02 Results | Single-column trip cards; fare and time visible without expanding; filters (if added) in a sheet. | Two-zone layout: optional filters left, cards right. Card fields as in `SCREEN_INVENTORY.md`. |
| SCR-C-03 Seat selection | Seat map fills width and is scrollable vertically only; a **sticky bottom bar** shows selected seats, total and the continue action. | Seat map left, a summary panel right with the same content as the mobile bar. |
| SCR-C-04 Review & pay | Single column; fare summary above the **Pay online** button; sticky pay bar. | Two columns: trip/seat details left, fare summary and pay action right. |
| SCR-C-05 Outcome | Single centered column. | Single centered column (max ~640). |
| Console tables (routes, trips, queues) | Rows become **stacked cards** with the primary field first and row actions in a menu; no horizontal-scroll tables. | Full tables with sortable columns, row actions inline. |
| SCR-O-04 Seat layout editor | Editing a layout is a tablet/desktop-oriented task (precise placement). On xs–sm it provides a stacked list/grid editor with the same data; it never silently drops functions. | Visual grid editor with a properties panel. |
| SCR-A-01–A-03 Queues | Card list; Approve/Reject (or Approve) pinned to the card; confirmation in a bottom sheet. | Table + detail pane; confirmation in a dialog. |
| Dialogs / confirmations | Bottom sheet for short confirmations; full-screen for long forms. | Centered modal. |

## 6. Seat map (SCR-C-03) adaptation

- Rendered from the operator's layout data; its row/column structure is not assumed (S4-OQ-03).
- Each seat shows its number; state is conveyed by icon and text label as well as color (see `DESIGN_SYSTEM.md` §6.3).
- Scales by reflowing seat size between 44 px and 56 px; if the layout is too wide for xs, it scrolls vertically, not horizontally.

## 7. Content adaptation

- Times, dates and BDT amounts follow `DESIGN_SYSTEM.md` §8 at all widths and never truncate with an ellipsis.
- Long operator or route names wrap (two lines) before truncating; the full text is available on focus/tap.
- Form errors appear inline next to the field and as a summary at the top of the form.
