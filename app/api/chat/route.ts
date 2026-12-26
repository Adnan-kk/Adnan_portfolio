import Anthropic from "@anthropic-ai/sdk";
import { assistantSystemPrompt } from "@/lib/assistant-prompt";

// Site assistant: streams a short Claude reply as plain text.
// Needs ANTHROPIC_API_KEY on the server.

const MAX_MESSAGES = 20;
const MAX_CHARS = 1000;
const WINDOW_MS = 10 * 60_000;
const MAX_PER_WINDOW = 30;
const hits = new Map<string, number[]>();

type ChatTurn = { role: "user" | "assistant"; content: string };

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => t > now - WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

function parseTurns(body: unknown): ChatTurn[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const turns = raw.slice(-MAX_MESSAGES).filter(
    (m): m is ChatTurn =>
      !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim().length > 0,
  );
  // The conversation must open and close on a visitor message.
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") return null;
  return turns.map((t) => ({ role: t.role, content: t.content.slice(0, MAX_CHARS) }));
}

const text = (body: string, status = 200) => new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return text("The chat assistant is not set up yet. Please message Adnan on WhatsApp or email adnankodu01@gmail.com.", 503);
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip)) return text("You have sent a lot of messages. Please wait a few minutes, or reach Adnan on WhatsApp.", 429);

  const turns = parseTurns(await req.json().catch(() => null));
  if (!turns) return text("Please type a question.", 400);

  const client = new Anthropic();
  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 1024,
    output_config: { effort: "low" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    system: [{ type: "text", text: assistantSystemPrompt, cache_control: { type: "ephemeral", ttl: "1h" } }],
    messages: turns,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sent = false;
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            sent = true;
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal" || !sent) {
          controller.enqueue(encoder.encode(sent ? "" : "I can't help with that here. Ask me about Adnan's work, services or experience."));
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("..."));
        }
      } catch (error) {
        const message =
          error instanceof Anthropic.RateLimitError
            ? "The assistant is busy right now. Please try again in a minute."
            : "Something went wrong. Please try again, or message Adnan on WhatsApp.";
        if (!(error instanceof Anthropic.RateLimitError)) console.error("chat error", error instanceof Anthropic.APIError ? error.status : error);
        controller.enqueue(encoder.encode(message));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
}
