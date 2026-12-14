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
| 5 | What it knows | With each message the API sends the AI rules plus the signed-in user's own data, built in `api/src/modules/chats/chat.data.ts` from the dashboard queries (`0024`): a passenger gets their summary, newest 20 upcoming and 20 past bookings, and refunds; an operator gets their summary, sales by bus and by day, and upcoming trips; an admin gets the platform summary, sales by operator and by day, and payment problems. The user id comes from the sign-in cookie, never from the message, so a user cannot make the AI read anyone else's data. The AI is told to answer only from that data and not to make up rules or prices. |
| 6 | FAQ | General questions are answered from `api/src/modules/chats/chat-faq.md`, sent with every message. It describes only what is confirmed **and** built; confirmed rules not built yet are listed under "Not available yet" so the assistant says so instead of promising them. A question covered by neither the FAQ nor the user's data gets "I do not know". The file is read when the API starts: restart the API after editing it. |

## Open

- Earlier messages are not sent with a new one, so the assistant cannot follow up on what was said before.
- Replies take about 5–30 seconds (the `gemma-4-26b-a4b-it` model, thinking set to minimal).
- Whether conversations are stored, for how long, and who can read them.
- Whether guests may chat.
