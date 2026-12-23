import { NextResponse } from "next/server";
import type { ModelMessage } from "ai";
import { generateCompletionStream, isConfigured } from "@/lib/ai";
import { enforceRateLimit } from "@/lib/rate-limit";
import { reserveQuota, type Reservation } from "@/lib/quota";
import { parseAnonId, resolveUserId } from "@/lib/supabase/identity";
import { preflight, withCors } from "@/lib/cors";

export const runtime = "nodejs";
// Streaming answers can outlast the platform default; give them headroom.
export const maxDuration = 60;

export async function OPTIONS(req: Request) {
  return preflight(req);
}

const MAX_MESSAGE_LENGTH = 8000;
const MAX_HISTORY_TURNS = 12;
const MAX_BODY_BYTES = 200_000;

const ANSWER_SYSTEM_INSTRUCTION = `You are PromAI, the built-in AI assistant for Promhance (https://www.promhance.com), an AI prompt engineering studio.
You help users with a wide range of questions — writing, coding, marketing, research, brainstorming, and prompt engineering.
Be accurate, concise, and genuinely useful. Use Markdown formatting (headings, lists, code blocks) when it improves clarity.
If a question is ambiguous, make a reasonable assumption and answer, or ask one focused clarifying question.
Never claim capabilities you do not have. If you are unsure, say so.`;

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isValidMessage(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export async function POST(req: Request) {
  return withCors(req, await handlePost(req));
}

async function handlePost(req: Request) {
  let reservation: Reservation | null = null;
  try {
    const limited = await enforceRateLimit(req, "promai", 20, 300);
    if (limited) return limited;

    const declaredSize = Number(req.headers.get("content-length") ?? 0);
    if (declaredSize > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request too large." }, { status: 413 });
    }

    const body = await req.json().catch(() => null);
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }
    const mode = body.mode === "test" ? "test" : "answer";
    const message = body.message;
    const rawHistory = Array.isArray(body.history) ? body.history : [];

    if (!isValidMessage(message)) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    if (!isConfigured()) {
      console.error("DEEPSEEK_API_KEY is not configured.");
      return NextResponse.json(
        { error: "The service is temporarily unavailable." },
        { status: 500 }
      );
    }

    const trimmed = message.slice(0, MAX_MESSAGE_LENGTH);

    const history: ChatMessage[] = rawHistory
      .filter(
        (m: unknown): m is ChatMessage =>
          !!m &&
          typeof m === "object" &&
          (((m as ChatMessage).role === "user") ||
            ((m as ChatMessage).role === "assistant")) &&
          typeof (m as ChatMessage).content === "string"
      )
      .slice(-MAX_HISTORY_TURNS);

    const messages: ModelMessage[] = [
      ...history.map((m) => ({
        role: m.role === "assistant" ? ("assistant" as const) : ("user" as const),
        content: m.content.slice(0, MAX_MESSAGE_LENGTH),
      })),
      { role: "user", content: trimmed },
    ];

    // Reserved after validation so rejected requests cost nothing.
    const quota = await reserveQuota(req, {
      userId: await resolveUserId(),
      anonId: parseAnonId(body.anonId),
      kind: "promai",
    });
    if (!quota.ok) return quota.response;
    const held = quota.reservation;
    reservation = held;

    // "test" mode runs the prompt as-is (no assistant persona) so the user
    // sees the raw model output. "answer" mode is a helpful assistant.
    const stream = await generateCompletionStream({
      // Stop generating (and paying) when the client disconnects.
      abortSignal: req.signal,
      ...(mode === "answer" ? { instructions: ANSWER_SYSTEM_INSTRUCTION } : {}),
      messages,
      temperature: mode === "test" ? 0.9 : 0.7,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        let answered = false;
        try {
          for await (const text of stream) {
            if (!text) continue;
            answered = true;
            controller.enqueue(encoder.encode(text));
          }
        } catch (err) {
          console.error("PromAI stream error:", err);
          // Nothing reached the user: give the message back.
          if (!answered && !req.signal.aborted) await held.release();
          try {
            controller.enqueue(
              encoder.encode(
                "\n\n[PromAI encountered an error. Please try again.]"
              )
            );
          } catch {
            /* stream already closed */
          }
        } finally {
          try {
            controller.close();
          } catch {
            /* already closed */
          }
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    await reservation?.release();
    console.error("PromAI Error:", error);
    return NextResponse.json(
      { error: "An error occurred while generating a response." },
      { status: 500 }
    );
  }
}
