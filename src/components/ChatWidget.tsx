"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "Hi! Share your room's length, width, ceiling height, and any doors, support columns, or furniture—and I'll calculate exact baseline & side clearances and recommend whether a regulation 9x5, midsize 7ft, folding rollaway, or conversion top fits best.";

const INITIAL_SUGGESTIONS = [
  "Can a 9x5 ping-pong table fit in a 15x11 basement room?",
  "How much clearance do I need around a garage support column?",
  "Regulation 9ft vs midsize 7ft table for a tight game room?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("ttrf-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("ttrf_visitor_id");
      if (!vid) {
        vid = `ttrf-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("ttrf_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) {
        setInput(custom.detail.prompt);
      }
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url:
            typeof window !== "undefined"
              ? window.location.href
              : "https://tabletennisroomfit.com/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data?.reply ||
            data?.error ||
            "Try entering your room dimensions and obstacles into our Interactive Room Fit Planner at the top of the page.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Connection hiccup—please try again in a moment or map your room directly in our Interactive Room Fit Planner.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open && (
        <div
          className="mb-3 flex h-[480px] w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#cbd5e1] bg-white shadow-2xl"
          role="dialog"
          aria-label="Table Tennis Room Fit AI Assistant"
        >
          <div className="flex items-center justify-between bg-[#0b1624] px-4 py-3 text-white">
            <div>
              <p className="font-display text-sm font-bold">Room Fit AI Advisor</p>
              <p className="text-[11px] text-[#34d399]">
                Clearance &amp; Table Sizing · Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="rounded-lg px-2 py-1 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            className="flex-1 space-y-3 overflow-y-auto bg-[#f7f8fa] p-3.5 text-xs leading-relaxed"
            data-lenis-prevent
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#0284c7] text-white"
                      : "border border-[#d6dfe8] bg-white text-[#0f1b2b]"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#d6dfe8] bg-white px-3.5 py-2 text-[#4b5e73]">
                  Calculating room clearance...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-[#e2e8f0] bg-white px-3 py-2">
            {suggestions.slice(0, 3).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => sendMessage(s)}
                className="rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-2.5 py-1 text-[10px] font-semibold text-[#0f1b2b] hover:border-[#0284c7] hover:text-[#0369a1]"
              >
                {s}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#e2e8f0] bg-white p-2.5"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., 16x11 garage with support post..."
              className="flex-1 rounded-xl border border-[#cbd5e1] px-3 py-2 text-xs text-[#0f1b2b] focus:border-[#0284c7] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-xl bg-[#0284c7] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#0369a1] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#0b1624] px-4 py-3 font-display text-xs font-bold text-white shadow-xl ring-2 ring-[#38bdf8]/40 transition hover:scale-105 hover:bg-[#13263d]"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
        <span>{open ? "Close Room AI" : "Room Fit AI Chat"}</span>
      </button>
    </div>
  );
}
