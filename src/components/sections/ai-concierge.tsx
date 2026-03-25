"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X } from "lucide-react";
import { useMemo, useState } from "react";
import { brand } from "@/lib/data";
import type { ChatMessage } from "@/types";

export function AiConcierge() {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: `Welcome to ${brand.name}. Ask me anything about your stay.`,
    },
  ]);

  const canSend = useMemo(() => value.trim().length > 0, [value]);

  const handleSend = async () => {
    if (!canSend) return;

    const userInput = value.trim();
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      sender: "user",
      text: userInput,
    };

    setMessages((prev) => [...prev, userMessage]);
    setValue("");
    setLoading(true);

    try {
      const response = await fetch("/api/concierge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: userInput }),
      });

      const data: { reply?: string } = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "assistant",
          text:
            data.reply ||
            "I can assist with bookings, suite details, and personalized recommendations.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          sender: "assistant",
          text: "I could not connect to concierge services right now. Please try again shortly.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[70]">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="w-[min(92vw,370px)] rounded-3xl border border-white/15 bg-black/85 p-4 text-white backdrop-blur-xl"
          >
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="font-heading text-lg">AI Concierge</p>
                <p className="text-xs text-zinc-300">
                  Instant answers for your stay
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-zinc-300 transition-colors hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-3 max-h-64 space-y-2 overflow-y-auto pr-1">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`rounded-2xl px-3 py-2 text-sm ${
                    message.sender === "assistant"
                      ? "bg-white/10 text-zinc-100"
                      : "bg-amber-300 text-black"
                  }`}
                >
                  {message.text}
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <input
                value={value}
                onChange={(event) => setValue(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder="Ask about rooms, spa, or bookings"
                className="h-10 w-full rounded-xl border border-white/15 bg-white/10 px-3 text-sm text-white placeholder:text-zinc-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  void handleSend();
                }}
                disabled={!canSend || loading}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            {loading ? (
              <p className="mt-2 text-xs text-zinc-400">
                Concierge is typing...
              </p>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="ml-auto inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-amber-300 text-black shadow-lg"
          aria-label="Open AI concierge"
        >
          <Bot className="h-6 w-6" />
        </button>
      ) : null}
    </div>
  );
}
