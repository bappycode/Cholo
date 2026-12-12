"use client"

import { useEffect, useRef, useState } from "react"
import { Bot, MessageCircle, SendHorizontal, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"

// One chat bubble. "bot" messages are Cholo's side of the chat.
type ChatMessage = {
  id: number
  from: "user" | "bot"
  text: string
}

// How each role is named in the chat header.
const ROLE_LABELS: Record<string, string> = {
  PASSENGER: "Passenger",
  OPERATOR: "Bus operator",
  ADMIN: "Admin",
}

// Chat button in the bottom-right corner, for every signed-in user: passengers, operators and admins
// (decision 0025). Design only: messages are kept on this page and nothing is sent to the API yet.
export function ChatWidget() {
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const [draft, setDraft] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight })
  }, [messages, isOpen])

  // Put the cursor in the text box when the chat opens.
  useEffect(() => {
    if (isOpen) inputRef.current?.focus()
  }, [isOpen])

  // Only signed-in users get the chat.
  if (!session) return null

  const name = session.user.name
  const role = ROLE_LABELS[(session.user as { role?: string }).role ?? "PASSENGER"] ?? "Passenger"

  function send() {
    const text = draft.trim()
    if (!text) return

    setMessages((current) => [...current, { id: Date.now(), from: "user", text }])
    setDraft("")

    // TODO(api): send `text` to the chat API here and add its answer as a { from: "bot" } message.
  }

  // Enter sends; Shift+Enter makes a new line.
  function onKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* The chat window */}
      {isOpen ? (
        <section
          aria-label="Chat with Cholo"
          onKeyDown={(event) => event.key === "Escape" && setIsOpen(false)}
          className="fixed inset-x-3 bottom-20 z-50 flex h-[min(560px,75dvh)] flex-col overflow-hidden rounded-xl border bg-background shadow-2xl sm:inset-x-auto sm:right-5 sm:w-[380px]"
        >
          {/* Header */}
          <header className="flex items-center gap-3 border-b bg-primary px-4 py-3 text-primary-foreground">
            <span className="grid size-9 place-items-center rounded-full bg-primary-foreground/15">
              <Bot className="size-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-heading font-semibold">Cholo Assistant</p>
              <p className="truncate text-xs opacity-80">
                {name} · {role}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-primary-foreground hover:bg-primary-foreground/15 hover:text-primary-foreground"
            >
              <X />
            </Button>
          </header>

          {/* Messages */}
          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <BotBubble text={`Hi ${name}! How can we help you today?`} />

            {messages.map((message) =>
              message.from === "user" ? (
                <div key={message.id} className="flex justify-end">
                  <p className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm whitespace-pre-wrap text-primary-foreground">
                    {message.text}
                  </p>
                </div>
              ) : (
                <BotBubble key={message.id} text={message.text} />
              )
            )}
          </div>

          {/* Until the API exists, say so plainly instead of pretending to answer. */}
          <p className="border-t bg-muted/50 px-4 py-1.5 text-center text-xs text-muted-foreground">
            Preview: replies are not connected yet.
          </p>

          {/* Text box */}
          <form
            onSubmit={(event) => {
              event.preventDefault()
              send()
            }}
            className="flex items-end gap-2 border-t p-3"
          >
            <label htmlFor="chat-input" className="sr-only">
              Your message
            </label>
            <textarea
              id="chat-input"
              ref={inputRef}
              rows={1}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder="Write your message…"
              className="field-sizing-content max-h-32 min-h-9 flex-1 resize-none rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            />
            <Button type="submit" size="icon-lg" disabled={!draft.trim()} aria-label="Send message">
              <SendHorizontal />
            </Button>
          </form>
        </section>
      ) : null}

      {/* The round button that opens and closes the chat */}
      <Button
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        className="fixed right-5 bottom-5 z-50 size-14 rounded-full shadow-lg [&_svg:not([class*='size-'])]:size-6"
      >
        {isOpen ? <X /> : <MessageCircle />}
      </Button>
    </>
  )
}

// A message from Cholo's side, with a small bot icon.
function BotBubble({ text }: { text: string }) {
  return (
    <div className="flex items-end gap-2">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-muted">
        <Bot className="size-4 text-muted-foreground" aria-hidden />
      </span>
      <p className="max-w-[80%] rounded-2xl rounded-bl-sm bg-muted px-3 py-2 text-sm whitespace-pre-wrap">{text}</p>
    </div>
  )
}
