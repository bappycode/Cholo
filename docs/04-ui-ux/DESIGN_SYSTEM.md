# Design System — Cholo Stage 4

- **Stage:** 4 — UI/UX & Design System. **Approved (recorded 2026-12-01, under the owner's delegation). No implementation authorized.**
- **Sources:** decisions `0001`–`0013`; Stage 2 NFR (`ACC-01`–`ACC-04`), `SRS.md`; Stage 3 `USER_JOURNEYS.md`; owner answers S4-QA-01 to S4-QA-04 in `OPEN_QUESTIONS.md`.
- **Classification:** Every token and component here is `Proposed` unless a line names a confirmed source. The palette was proposed by Claude at the owner's request (S4-QA-01) and needs owner approval. No technology (framework, component library, icon set, font delivery) is chosen; tokens are described independently of any implementation and Stage 5 decides how they are built.
- **Direction (owner answers):** clean and trustworthy look; light mode only for the first version; equal priority for mobile and desktop.

## 1. Principles (Proposed)

1. **Trust before polish.** This product takes online payment with no cancellation or refund (`0004`). Interfaces are calm, high-contrast and unambiguous; money amounts and confirmation state are never hidden or decorative.
2. **Say only what is confirmed.** The interface never states a rule, outcome or policy that Stage 2 leaves open (RQ-02, RQ-04, RQ-07, RQ-17, RQ-37).
3. **State is always visible.** Unconfirmed vs confirmed (ACC-04), operator lifecycle, trip and listing state are shown as text plus icon, never color alone.
4. **One clear primary action per screen.**
5. **Same system, two densities.** Customer screens are spacious; operator/admin screens are denser, using the same tokens.

## 2. Token structure

Tokens are named `category.role.step` (for example `color.neutral.900`, `space.4`). Components reference **semantic** tokens (`color.text.primary`), which map to the raw palette, so a later brand change touches one layer.

## 3. Color (Proposed)

### 3.1 Raw palette

| Token | Hex | Token | Hex |
| --- | --- | --- | --- |
| neutral.0 | #FFFFFF | primary.50 | #EFF6FF |
| neutral.50 | #F8FAFC | primary.100 | #DBEAFE |
| neutral.100 | #F1F5F9 | primary.600 | #1D4ED8 |
| neutral.200 | #E2E8F0 | primary.700 | #1E40AF |
| neutral.300 | #CBD5E1 | accent.100 | #FEF3C7 |
| neutral.500 | #64748B | accent.500 | #F59E0B |
| neutral.600 | #475569 | accent.700 | #92400E |
| neutral.700 | #334155 | success.50 | #ECFDF5 |
| neutral.900 | #0F172A | success.700 | #047857 |
| warning.50 | #FFFBEB | danger.50 | #FEF2F2 |
| warning.700 | #92400E | danger.600 | #DC2626 |
| | | danger.700 | #B91C1C |

`primary` (blue) carries brand, links, selection and primary actions. `accent` (amber) is for highlights only and never for text on white. Success, warning and danger are reserved for status meaning.

### 3.2 Semantic tokens

| Semantic token | Value | Use |
| --- | --- | --- |
| color.bg.page | neutral.50 | Page background |
| color.bg.surface | neutral.0 | Cards, panels, inputs |
| color.text.primary | neutral.900 | Body and headings |
| color.text.secondary | neutral.600 | Supporting text |
| color.text.link / color.action.primary | primary.600 | Links, primary buttons |
| color.action.primary-hover | primary.700 | Hover/pressed |
| color.border.control | neutral.500 | Input and seat borders (UI component contrast) |
| color.border.subtle | neutral.300 | Decorative dividers only; never the sole indicator |
| color.focus.ring | primary.600 | 2 px ring with 2 px offset |
| color.status.success / warning / danger / info | success.700 / warning.700 / danger.700 / primary.700 | Status text and icons, each on its `.50` tint |

### 3.3 Tested contrast (WCAG 2.1; ratios computed 2026-12-01)

Targets: 4.5:1 for normal text, 3:1 for UI components and large text.

| Pair | Ratio | Result |
| --- | --- | --- |
| Primary text on white | 17.85 | Pass |
| Secondary text on white / on neutral.50 | 7.58 / 7.24 | Pass |
| Placeholder or disabled-label text (neutral.500) on white | 4.76 | Pass |
| White on primary button (primary.600) / hover (primary.700) | 6.70 / 8.72 | Pass |
| Link (primary.600) on white | 6.70 | Pass |
| primary.700 on primary.50 (info banner) | 8.01 | Pass |
| success.700 on success.50 / on white | 5.21 / 5.48 | Pass |
| warning.700 on warning.50 | 6.84 | Pass |
| danger.700 on danger.50 / on white | 5.91 / 6.47 | Pass |
| White on danger button (danger.700) | 6.47 | Pass (use danger.700, not danger.600 at 4.83) |
| Input / seat border (neutral.500) on white | 4.76 | Pass (UI 3:1) |
| Selected seat: white on primary.600 | 6.70 | Pass |
| Unavailable seat: neutral.600 mark on neutral.200 | 6.15 | Pass |
| Focus ring (primary.600) on white | 6.70 | Pass |
| **neutral.300 border on white** | **1.48** | **Fails as an indicator, so decorative only** |
| **Unavailable seat fill (neutral.200) vs white** | **1.23** | **Fails as an indicator, so state needs an icon and a text label** |

Dark mode is out of scope for the first version (S4-QA-04).

## 4. Typography (Proposed)

- **Font stack:** system UI fonts (`system-ui`, `Segoe UI`, `Roboto`, `Helvetica Neue`, `Arial`, sans-serif). A web font would be a technology choice for Stage 5. English only (`0008`); no Bengali-script typography is designed.
- **Numerals:** tabular figures for fares, seat numbers, times and tables.

| Style | Size / line height (px) | Weight | Use |
| --- | --- | --- | --- |
| Display | 32 / 40 | 700 | Landing headline |
| H1 | 28 / 36 | 700 | Page title |
| H2 | 22 / 30 | 600 | Section |
| H3 | 18 / 26 | 600 | Card / panel title |
| Body | 16 / 24 | 400 | Default text; also form inputs (≥16 avoids mobile input zoom) |
| Body small | 14 / 20 | 400 | Secondary, table cells |
| Caption | 12 / 16 | 500 | Labels only; never essential information |

Maximum line length for reading text: about 70 characters.

## 5. Spacing, shape, elevation, motion (Proposed)

- **Spacing scale (px):** 4, 8, 12, 16, 24, 32, 48, 64 (tokens `space.1`–`space.8`).
- **Radius:** 4 (small controls, badges' inner elements), 8 (buttons, inputs, cards), 12 (dialogs, sheets), 999 (pills).
- **Elevation:** level 0 flat; level 1 card (subtle shadow plus border); level 2 menus; level 3 dialogs. Shadow is never the only separator.
- **Motion:** 150 ms for control feedback, 250 ms for panels and sheets, ease-out. Reduced-motion preference removes non-essential animation. Motion never signals a booking or payment outcome by itself.

## 6. Components (Proposed)

All interactive components define: default, hover, focus (visible ring), active, disabled, loading, and error where applicable. Minimum target 44 × 44 px.

### 6.1 Button

- Variants: **Primary** (primary.600 fill, white label), **Secondary** (white fill, primary.600 border and label), **Tertiary/text**, **Destructive** (danger.700 fill, white label).
- One Primary per view. Destructive is never styled as the primary call to action and always opens a confirmation (§6.8).
- Loading state keeps the label, shows a spinner and blocks repeat activation (prevents double submission in the UI; backend idempotency is REC-04/RQ-06, not assumed).

### 6.2 Form field

- Visible label above the control always (no placeholder-only labels); helper text below; error text below in danger.700 with an icon.
- Types needed by confirmed features: text, select/combobox (origin, destination), date, number (settlement amount), checkbox/radio.
- Validation messages state what to fix, never an internal rule that is not confirmed (e.g. the 5,000 BDT minimum is stated because it is confirmed, `0011`).

### 6.3 Seat map and seat

Data-driven from the operator's layout. Row/column structure is not assumed (S4-OQ-03).

| Seat state | Visual | Text/AT label | Source |
| --- | --- | --- | --- |
| Available | White fill, neutral.500 2 px border, number in neutral.900 | "Seat 12, available" | AC-07 |
| Selected (unconfirmed) | primary.600 fill, white number and check icon | "Seat 12, selected, not yet confirmed" | AC-07, ACC-04 |
| Unavailable | neutral.200 fill, neutral.600 number and a slash/cross icon | "Seat 12, unavailable" | FR-X-02 (reason not stated) |

- **Seat states are Available, Selected (unconfirmed) and Unavailable.** A seat another customer is paying for shows as Unavailable; there is no separate "held" label (`0004`, `0019`).
- A legend with all three states is always visible. Seat type (which sets the fare, `0007`) is shown by a text tag on the seat or in a seat detail; a layout has one or two seat types (`0013`); their names are not defined (S4-OQ-03). A type is told apart by a text tag plus a non-color marker, never color alone.
- Keyboard: arrow keys move between seats, Space/Enter toggles selection, selected count announced politely.

### 6.4 Status badge

Always an icon plus a text label on a tinted background; never color alone.

| Domain | Labels (only defined states) | Tone |
| --- | --- | --- |
| Operator verification | Unverified (neutral), Under Review (warning), Verified (success), Rejected (danger) | `0006`, SRS §2.1 |
| Listing | Listed (success), Hidden (neutral), Removed (neutral, distinct label) | SRS §2.2 |
| Trip | Scheduled (info), Rescheduled (warning), Cancelled (danger) | SRS §2.5 |
| Booking | Awaiting payment (warning), Confirmed (success) | SRS §2.4 |

No other booking, settlement, credit or fare-request statuses are defined, so none are designed (RQ-02, RQ-16, RQ-04, RQ-10).

### 6.5 Trip card

Confirmed content only: route endpoints, departure/arrival times, operator, bus type, fare per seat type. No intermediate stops (`0010`). Optional fields (seats left, amenities, ratings) are open (S4-OQ-04). The card has one primary action (select this trip).

### 6.6 Fare summary

Rows: fare per seat × count, applied credit (only if the customer applied it), **Total charged** (BDT, emphasized). No row for refund, cancellation or fees that are not defined. Commission is never shown to customers.

### 6.7 Alert / banner

Four tones: info, success, warning, danger; each with icon, heading (optional) and text; announced to screen readers (`role="status"` or `role="alert"` as appropriate). Example confirmed uses: moderation blocked because of active bookings (FAIL-07); settlement below the minimum (FAIL-06).

### 6.8 Confirmation dialog

For hide/remove listing, cancel trip, reject operator, approve fare change. Title states the action; body states the confirmed consequence only (e.g. cancel trip → customers receive automatic credit usable with any operator, no cash refund — `0004`, `0005`, `0009`); buttons are explicit verbs ("Cancel trip", "Keep trip"), not "OK". Focus is trapped and returns to the trigger on close.

### 6.9 Table and card list

Consoles use sortable tables on large widths and stacked cards below 768 px (`RESPONSIVE_BEHAVIOR.md`). Row actions are in a menu; the primary field comes first; empty, loading and error states are required.

### 6.10 Navigation

Header (marketplace), sidebar/drawer (consoles), step indicator (booking flow). The current location is marked with text weight and an indicator, not color alone.

### 6.11 File upload

No confirmed feature uses it: operators submit no documents (`0017`).

### 6.12 Notification item

A reusable list item (title, short text, time, read/unread). It exists so the in-app channel (`0008`, `0011`) has a component; **which role receives which event, and any inbox screen, are not designed** (RQ-12).

### 6.13 Empty, loading and error states

Every list or data view defines skeleton/loading, empty (with a next step) and error (retry where safe). Empty and error copy never states payment, refund or booking outcomes.

## 7. State and feedback rules

- A booking is shown as **Confirmed** only when the platform reports it Confirmed (FR-X-02). Any other state is shown as unconfirmed.
- Loading after pressing **Pay online** disables the action and announces progress; the interface does not infer success.
- Changes of booking state are announced to assistive technology.
- Errors keep user input where possible.

## 8. Content and formatting rules

- **Language:** English only, including the Super Admin experience (`0008`, `0011`). Plain, short sentences; no jargon.
- **Time:** Asia/Dhaka, 12-hour with AM/PM, e.g. `9:30 PM` (`0008`). All times are Asia/Dhaka; the zone is stated where a screen could be ambiguous.
- **Date:** unambiguous day-month-name form, e.g. `Mon, 14 Dec 2026` (Proposed; S4-OQ-02).
- **Currency:** BDT (`0001`). Draft display `BDT 1,250` with standard digit grouping. Symbol (৳) and lakh/crore grouping are open (S4-OQ-01).
- **Terminology (use consistently):** *Confirmed*, *Awaiting payment*, *Selected (not yet confirmed)*, *credit*, *route*, *trip*, *bus type*, *seat layout*, *settlement request*, *fare change request*. Avoid "reserved", "held" or "booked" for selected seats.
- **Policy copy:** a notice before payment is confirmed (`0013`): no refund, and credit if the operator cancels. Its wording is **not drafted** until the legal review (RQ-17) and credit rules (RQ-04) are resolved. Slots are marked `[policy copy pending]` in design; this is a placeholder, not copy.

## 9. Accessibility (Proposed target, not approved)

Stage 2 proposes WCAG 2.1 AA but has not approved it (RQ-26). The design system is built to that target so it can be adopted or adjusted:

- Contrast per §3.3; color is never the sole indicator (status, seat state, validation).
- Full keyboard operation; visible focus ring; logical focus order; focus management in dialogs and sheets.
- Labels and instructions for every field; errors identified in text and linked to the field.
- Seat map and booking flow are screen-reader operable; state changes use polite/assertive live regions as appropriate.
- Reflow at 320 px and 200% zoom; respects reduced motion; no content depends on hover.

## 10. Deferred to later stages

- Frontend framework, component library, icon set, font delivery, state management (Stage 5).
- Visual mockups and prototypes of individual screens (this stage specifies content, states and rules; mockups follow approval of the design direction).
- Any screen marked `Not designed` in `SCREEN_INVENTORY.md`.
