# Decision 0025 — Chat Widget (Design Only)

- **Status:** Confirmed
- **Source:** Project owner, 2026-12-12: "create a chatbot, where anyone that can be admin, operator, passenger can chat, they will click on it and then in the text box they will write their saying and send, but don't create the api calls now … just design it it's for all the stakeholders".
- **Relationship:** New feature. Changes no other confirmed decision.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Who | Every signed-in user: passenger, operator, admin. Not shown to guests. |
| 2 | Where | A round chat button in the bottom-right corner of every page (`web/components/chat/chat-widget.tsx`, mounted in `app/layout.tsx`). |
| 3 | Window | Header "Cholo Assistant" with the user's name and role, a greeting, the conversation, and a text box with a Send button. Enter sends, Shift+Enter adds a line, Escape closes. Full width on phones, 380px on larger screens. |
| 4 | No API yet | Messages stay in the page only and are lost on reload. The window says "Preview: replies are not connected yet." The place to call the API is marked `TODO(api)` in `send()`. |

## Open (decide before connecting the API)

- Who answers: an AI assistant, Cholo support staff, or both.
- Whether conversations are stored, for how long, and who can read them.
- Whether answers differ by role (for example, an operator asking about their buses).
- Whether guests may chat.
