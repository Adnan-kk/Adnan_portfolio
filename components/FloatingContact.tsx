"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUp, Bot, Loader2, MessageCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { chatFaqs, matchFaq, site } from "@/data/content";

type Faq = (typeof chatFaqs)[number];
type Turn = { role: "user" | "assistant"; content: string; faq?: Faq; wa?: boolean };

const greeting: Turn = {
  role: "assistant",
  content: `Hi, I'm ${site.short}'s site assistant. Pick a question below or type your own.`,
};
const waLink = (text: string) => `${site.whatsapp}?text=${encodeURIComponent(text)}`;
const waDefault = "Hi Adnan, I found your portfolio and would like to talk about a project.";

function WhatsAppIcon({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.31l-.34-.2-3.57.93.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.01c0-5.2 4.24-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.27 11.27 0 0 0 12.05.71C5.79.71.7 5.8.7 12.05c0 2 .52 3.95 1.52 5.67L.6 23.29l5.7-1.5a11.33 11.33 0 0 0 5.75 1.47c6.25 0 11.35-5.1 11.35-11.35 0-3.03-1.18-5.88-3.32-8.03" />
    </svg>
  );
}

export default function FloatingContact() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([greeting]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [turns]);

  const asked = new Set(turns.filter((t) => t.role === "user").map((t) => t.content));
  const lastQuestion = [...turns].reverse().find((t) => t.role === "user")?.content;
  const waNow = lastQuestion ? `Hi Adnan, I was on your portfolio and have a question: ${lastQuestion}` : waDefault;
  const chips = chatFaqs.filter((f) => !asked.has(f.q)).slice(0, turns.length === 1 ? 5 : 3);

  // Ready-made answer: instant, no AI service needed.
  function ask(f: Faq) {
    if (busy) return;
    setTurns((t) => [...t, { role: "user", content: f.q }, { role: "assistant", content: f.a, faq: f }]);
  }

  // Used when the AI service is unavailable: closest quick answer, else WhatsApp.
  function offline(question: string): Turn {
    const f = matchFaq(question);
    if (f) return { role: "assistant", content: f.a, faq: f };
    return { role: "assistant", content: `I don't have an answer for that here. ${site.short} can answer it directly on WhatsApp.`, wa: true };
  }

  function goTo(href: string) {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  }

  async function send(textIn?: string) {
    const question = (textIn ?? draft).trim();
    if (!question || busy) return;
    setDraft("");
    setBusy(true);
    // The greeting is UI only; the API sees the real conversation.
    const history = [...turns.filter((t) => t !== greeting).map(({ role, content }) => ({ role, content })), { role: "user" as const, content: question }];
    setTurns((t) => [...t, { role: "user", content: question }, { role: "assistant", content: "" }]);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      if (!res.ok || !res.body) {
        setTurns((t) => [...t.slice(0, -1), offline(question)]);
        return;
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply += decoder.decode(value, { stream: true });
        setTurns((t) => [...t.slice(0, -1), { role: "assistant", content: reply }]);
      }
      if (!reply) setTurns((t) => [...t.slice(0, -1), offline(question)]);
    } catch {
      setTurns((t) => [...t.slice(0, -1), offline(question)]);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-chat"
            role="dialog"
            aria-label="Chat with the site assistant"
            className="fixed bottom-[10.5rem] right-4 z-[55] flex h-[min(540px,calc(100svh-12.5rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-line-2 bg-ink-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)] sm:right-6"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "bottom right" }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-accent text-ink">
                  <Bot size={20} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-white">Ask about {site.short}</p>
                  <p className="text-xs text-fog">AI assistant, answers from this site</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid size-9 place-items-center rounded-full text-fog transition-colors hover:bg-white/5 hover:text-white">
                <X size={18} />
              </button>
            </div>

            <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-5 py-5" aria-live="polite">
              {turns.map((t, i) => (
                <div key={i} className={`flex flex-col ${t.role === "user" ? "items-end" : "items-start"}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      t.role === "user" ? "rounded-br-md bg-accent text-ink" : "rounded-bl-md bg-ink-3 text-mist"
                    }`}
                  >
                    {t.content || <Loader2 size={16} className="animate-spin text-fog" aria-label="Typing" />}
                  </p>
                  {(t.faq?.href || t.wa) && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {t.faq?.href && (
                        <button
                          type="button"
                          onClick={() => goTo(t.faq!.href!)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-line-2 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:border-accent hover:text-accent"
                        >
                          {t.faq.link} <ArrowRight size={13} />
                        </button>
                      )}
                      {t.wa && (
                        <a
                          href={waLink(waNow)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white"
                        >
                          <WhatsAppIcon size={14} /> Ask on WhatsApp
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
              {!busy && chips.length > 0 && (
                <div className="pt-1">
                  {turns.length > 1 && <p className="mb-2 text-[11px] uppercase tracking-[0.14em] text-fog">More questions</p>}
                  <div className="flex flex-wrap gap-2">
                    {chips.map((f) => (
                      <button
                        key={f.q}
                        type="button"
                        onClick={() => ask(f)}
                        className="rounded-full border border-line-2 px-3 py-1.5 text-left text-xs text-mist transition-colors hover:border-accent hover:text-accent"
                      >
                        {f.q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Hand-off: always one tap from a real conversation. */}
            <a
              href={waLink(waNow)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 border-t border-line bg-[#25D366]/10 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#25D366]/20"
            >
              <span className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-full bg-[#25D366]">
                  <WhatsAppIcon size={16} />
                </span>
                Continue on WhatsApp
              </span>
              <ArrowRight size={16} className="text-[#25D366]" />
            </a>

            <form
              className="flex items-end gap-2 border-t border-line p-3"
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
            >
              <label htmlFor="chat-input" className="sr-only">Your question</label>
              <textarea
                id="chat-input"
                ref={inputRef}
                rows={1}
                value={draft}
                maxLength={1000}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                placeholder="Type your question"
                className="max-h-28 flex-1 resize-none rounded-2xl border border-line-2 bg-transparent px-4 py-3 text-sm text-white placeholder:text-fog focus:border-accent focus:outline-none"
              />
              <button type="submit" disabled={busy || !draft.trim()} aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent text-ink transition-opacity disabled:opacity-40">
                {busy ? <Loader2 size={18} className="animate-spin" /> : <ArrowUp size={18} />}
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed bottom-5 right-4 z-[55] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
        <a
          href={waLink(waDefault)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens in a new tab)"
          className="group relative grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-300 hover:scale-110"
        >
          <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-25 motion-reduce:hidden" />
          <WhatsAppIcon />
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100">
            WhatsApp me
          </span>
        </a>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="site-chat"
          aria-label={open ? "Close chat" : "Open AI chat"}
          className="group relative grid size-14 place-items-center rounded-full bg-accent text-ink shadow-[0_12px_30px_-8px_rgba(253,91,56,0.55)] transition-transform duration-300 hover:scale-110"
        >
          {open ? <X size={22} /> : <MessageCircle size={24} />}
          {!open && (
            <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-ink opacity-0 transition-opacity group-hover:opacity-100">
              Ask the AI assistant
            </span>
          )}
        </button>
      </div>
    </>
  );
}
