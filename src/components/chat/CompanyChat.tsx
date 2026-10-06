"use client";

import { useEffect, useId, useRef, useState } from "react";

type Turn = { role: "user" | "assistant"; content: string };

const starters = ["What courses do you offer?", "Show me a career path", "How do I contact you?"];

export function CompanyChat() {
  const titleId = useId();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<Turn[]>([
    {
      role: "assistant",
      content:
        "Hello. I can help with IntelliAfrica courses, career paths, consulting, and contact details. Completing a course does not award a vendor certification.",
    },
  ]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...messages, { role: "user" as const, content }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next.slice(-8).map((item) => ({ role: item.role, content: item.content })),
        }),
      });
      const data = (await response.json()) as { reply?: string };
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply || "Please use the contact form and the team will reply.",
        },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        { role: "assistant", content: "The assistant could not reply just now. Please use the contact form." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="ia-chat">
      {open ? (
        <section className="ia-chat-panel" role="dialog" aria-labelledby={titleId}>
          <header className="ia-chat-head">
            <div>
              <strong id={titleId}>IntelliAfrica assistant</strong>
              <p>Courses, career paths, and consulting</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant">
              ×
            </button>
          </header>
          <div className="ia-chat-log">
            {messages.map((message, index) => (
              <p key={`${message.role}-${index}`} className={message.role === "user" ? "is-user" : "is-bot"}>
                {message.content}
              </p>
            ))}
            {busy ? <p className="is-bot">One moment…</p> : null}
          </div>
          <div className="ia-chat-starters">
            {starters.map((item) => (
              <button key={item} type="button" onClick={() => send(item)} disabled={busy}>
                {item}
              </button>
            ))}
          </div>
          <form
            className="ia-chat-form"
            onSubmit={(event) => {
              event.preventDefault();
              void send(draft);
            }}
          >
            <textarea
              ref={inputRef}
              value={draft}
              rows={2}
              maxLength={800}
              placeholder="Ask about a course or service"
              aria-label="Message"
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void send(draft);
                }
              }}
            />
            <button type="submit" disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        className="ia-chat-launcher"
        type="button"
        aria-expanded={open}
        aria-label={open ? "Close the IntelliAfrica assistant" : "Open the IntelliAfrica assistant"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3h9A2.5 2.5 0 0 1 19 5.5v7A2.5 2.5 0 0 1 16.5 15H10l-3.6 3.2c-.7.6-1.4.1-1.4-.7V15A2.5 2.5 0 0 1 5 12.5v-7Z" />
        </svg>
      </button>
    </div>
  );
}
