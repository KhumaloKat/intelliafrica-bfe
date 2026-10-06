import { companyKnowledge, localCompanyReply } from "@/lib/chat/knowledge";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const WINDOW_MS = 60 * 60 * 1000;
const MAX_REQUESTS = 20;
const hits = new Map<string, { count: number; reset: number }>();

type Turn = { role: "user" | "assistant"; content: string };

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "local";
}

function allowed(key: string) {
  const now = Date.now();
  const current = hits.get(key);
  if (!current || current.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return true;
  }
  if (current.count >= MAX_REQUESTS) return false;
  current.count += 1;
  return true;
}

function readTurns(body: unknown): Turn[] | null {
  if (!body || typeof body !== "object" || !("messages" in body)) return null;
  const messages = (body as { messages: unknown }).messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 8) return null;
  const turns: Turn[] = [];
  for (const item of messages) {
    if (!item || typeof item !== "object") return null;
    const role = (item as { role?: unknown }).role;
    const content = (item as { content?: unknown }).content;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, 800);
    if (!text) return null;
    turns.push({ role, content: text });
  }
  if (turns[turns.length - 1]?.role !== "user") return null;
  return turns;
}

async function askGemini(turns: Turn[]) {
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) return null;
  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [
            {
              text: [
                "You are the website assistant for IntelliAfrica Cloud & AI.",
                "Answer only from the company notes. If the notes do not contain the answer, say so and give the contact details.",
                "Never invent prices, durations, client names, awards, statistics, partnerships, or certification claims.",
                "AWS, Microsoft Azure, and Google Cloud are technologies taught or discussed. They are not an official partnership.",
                "Completing a course does not award a vendor certification, skill badge, or accredited qualification.",
                "Keep replies under 120 words. Use plain sentences.",
                "",
                "Company notes:",
                companyKnowledge,
              ].join("\n"),
            },
          ],
        },
        contents: turns.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content }],
        })),
        generationConfig: {
          maxOutputTokens: 400,
          temperature: 0.3,
        },
      }),
    },
  );
  if (!response.ok) return null;
  const data = (await response.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text ?? "").join("").trim();
  return text || null;
}

export async function POST(request: Request) {
  if (!allowed(clientKey(request))) {
    return NextResponse.json(
      { reply: "The assistant is busy right now. Please use the contact form or call the number on the site." },
      { status: 429 },
    );
  }

  let turns: Turn[] | null = null;
  try {
    turns = readTurns(await request.json());
  } catch {
    turns = null;
  }
  if (!turns) {
    return NextResponse.json({ reply: "Send a short question about IntelliAfrica." }, { status: 400 });
  }

  const question = turns[turns.length - 1].content;
  try {
    const reply = (await askGemini(turns)) ?? localCompanyReply(question);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ reply: localCompanyReply(question) });
  }
}
