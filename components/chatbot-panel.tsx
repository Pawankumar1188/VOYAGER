"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bot, Send, User } from "lucide-react";

type Sender = "user" | "bot";

interface ChatMessage {
  id: string;
  sender: Sender;
  text: string;
}

function createBotReply(userText: string): string {
  const normalized = userText.trim().toLowerCase();

  if (normalized.includes("budget")) {
    return "Tip: Try narrowing your budget range and duration first, then apply filters for better matches.";
  }
  if (normalized.includes("family")) {
    return "For family trips, select Family traveller type and child-friendly in special requirements.";
  }
  if (normalized.includes("flight")) {
    return "Use direct-only and time preferences in Filters to refine onward and return flight options.";
  }
  return "I can help with planning prompts, filters, and route ideas. Ask anything about your trip.";
}

export function ChatbotPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hi! I am Voyager Assistant. Ask me for trip ideas, filter tips, or route planning help.",
    },
  ]);
  const [input, setInput] = useState("");

  const canSend = useMemo(() => input.trim().length > 0, [input]);

  const sendMessage = (event: FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text,
    };

    const botMessage: ChatMessage = {
      id: `b-${Date.now() + 1}`,
      sender: "bot",
      text: createBotReply(text),
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);
    setInput("");
  };

  return (
    <div className="flex h-full flex-col">
      <div className="border-b px-4 py-4" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-base font-semibold" style={{ color: "var(--foreground)" }}>
          Travel Assistant
        </h2>
        <p className="text-sm" style={{ color: "var(--muted-foreground)" }}>
          Quick help for prompts and planning
        </p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((msg) => {
          const isUser = msg.sender === "user";
          return (
            <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[86%] rounded-2xl px-3 py-2 text-sm ${
                  isUser ? "rounded-br-md" : "rounded-bl-md"
                }`}
                style={
                  isUser
                    ? {
                        background: "var(--primary)",
                        color: "var(--primary-foreground)",
                      }
                    : {
                        background: "var(--glass)",
                        border: "1px solid var(--glass-border)",
                        color: "var(--foreground)",
                      }
                }
              >
                <div className="mb-1 flex items-center gap-1.5 text-xs opacity-80">
                  {isUser ? <User className="h-3 w-3" /> : <Bot className="h-3 w-3" />}
                  {isUser ? "You" : "Voyager Bot"}
                </div>
                <p>{msg.text}</p>
              </div>
            </div>
          );
        })}
      </div>

      <form
        onSubmit={sendMessage}
        className="border-t p-3"
        style={{ borderColor: "var(--glass-border)" }}
      >
        <div
          className="flex items-center gap-2 rounded-xl border px-2 py-2"
          style={{
            borderColor: "var(--glass-border)",
            background: "var(--glass)",
          }}
        >
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about your trip..."
            className="w-full bg-transparent px-1 text-sm outline-none"
            style={{ color: "var(--foreground)" }}
          />
          <button
            type="submit"
            disabled={!canSend}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-40"
            style={{
              background: "var(--primary)",
              color: "var(--primary-foreground)",
            }}
          >
            <Send className="h-3.5 w-3.5" />
            Send
          </button>
        </div>
      </form>
    </div>
  );
}
