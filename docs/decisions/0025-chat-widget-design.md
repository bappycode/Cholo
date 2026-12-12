# Decision 0025 — Chat Widget

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-12: "create a chatbot, where anyone that can be admin, operator, passenger can chat, they will click on it and then in the text box they will write their saying and send, but don't create the api calls now … just design it it's for all the stakeholders".
- **Relationship:** New feature. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Who | Every signed-in user: passenger, operator, admin. Not shown to guests. |
| 2 | Where | A round chat button in the bottom-right corner of every page (`web/components/chat/chat-widget.tsx`, mounted in `app/layout.tsx`). |
| 3 | Window | Header "Cholo Assistant" with the user's name and role, a greeting, the conversation, and a text box with a Send button. Enter sends, Shift+Enter adds a line, Escape closes. Full width on phones, 380px on larger screens. |
| 4 | Sending | The chat box posts `{ message }` to `POST /api/v1/chats/message` (signed-in users only, any role; up to 1,000 characters) and shows `{ reply }`. Replies come from Google Gemini (`@google/genai`, model from `GEMENI_AI_MODEL`), added by the owner. A typing bubble shows while waiting; errors show in red. The window says "Replies are written by AI and can be wrong." The conversation stays in the page only. |

## Open

- Gemini answers with no Cholo instructions yet: it does not know Cholo's routes, bookings or rules, and earlier messages are not sent with a new one.
- Whether conversations are stored, for how long, and who can read them.
- Whether answers differ by role (for example, an operator asking about their buses).
- Whether guests may chat.
