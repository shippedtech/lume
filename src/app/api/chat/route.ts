import Anthropic from "@anthropic-ai/sdk";
import { retrieve, type ScoredChunk } from "@/lib/rag";
import type { Citation } from "@/lib/types";

const MODEL = "claude-sonnet-4-6";

interface ChatRequestBody {
  question: string;
  customerName?: string;
}

interface ChatResponse {
  answer: string;
  citations: Citation[];
  confidence: number;
  mode: "live" | "mock";
}

function buildSystemPrompt(chunks: ScoredChunk[]): string {
  return [
    "You are Lume, a customer support copilot for Acme Cloud, a payments platform.",
    "Tone: concise, warm, technically precise. Address the customer directly. No fluff.",
    "Length: 2–4 short sentences. Get to the answer in the first sentence.",
    "Cite sources by their CHUNK_ID like [doc-001] inline when you state a specific fact.",
    "If a question cannot be answered confidently from the provided knowledge base, say so and recommend escalating to a human teammate. Do not guess.",
    "",
    "## Knowledge base chunks (only ones retrieved for this question):",
    ...chunks.map(
      (c) =>
        `\n[${c.id}] ${c.source} — ${c.section}\nURL: ${c.url}\n${c.text}`,
    ),
    "",
    "## Output format",
    "Return STRICT JSON matching this TypeScript type, with no surrounding prose, no markdown fences:",
    `{
  "answer": "the message to send to the customer (use [doc-XXX] inline citations)",
  "cited_chunk_ids": ["doc-XXX", ...],
  "confidence": 0.0-1.0
}`,
  ].join("\n");
}

function bestSnippet(chunkText: string, query: string): string {
  const sentences = chunkText.split(/(?<=[.!?])\s+/);
  const queryTokens = new Set(
    query
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((t) => t.length > 2),
  );
  let best = sentences[0] ?? chunkText;
  let bestScore = -1;
  for (const s of sentences) {
    let score = 0;
    for (const tok of queryTokens) if (s.toLowerCase().includes(tok)) score++;
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return best.trim();
}

function buildCitations(
  chunks: ScoredChunk[],
  citedIds: string[],
  query: string,
): Citation[] {
  const ids = citedIds.length > 0 ? citedIds : chunks.slice(0, 2).map((c) => c.id);
  return ids
    .map((id) => chunks.find((c) => c.id === id))
    .filter((c): c is ScoredChunk => Boolean(c))
    .map((c) => ({
      chunkId: c.id,
      source: c.source,
      section: c.section,
      url: c.url,
      snippet: bestSnippet(c.text, query),
      relevance: Math.min(0.99, 0.55 + c.score * 0.06),
    }));
}

function mockResponse(
  chunks: ScoredChunk[],
  question: string,
): ChatResponse {
  const top = chunks[0];
  const answer = top
    ? `Quick answer based on what I found in the docs: ${bestSnippet(top.text, question)} [${top.id}]\n\nLet me know if you'd like me to walk through the exact API call or dashboard steps.`
    : "I couldn't find a confident answer for this in our knowledge base. I'm escalating this to a teammate who can dig deeper — they'll be in touch within the hour.";
  return {
    answer,
    citations: buildCitations(chunks, top ? [top.id] : [], question),
    confidence: top ? 0.74 : 0.32,
    mode: "mock",
  };
}

export async function POST(request: Request) {
  let body: ChatRequestBody;
  try {
    body = (await request.json()) as ChatRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const question = (body.question || "").trim();
  if (!question) {
    return Response.json({ error: "Missing question" }, { status: 400 });
  }

  const chunks = retrieve(question, 5);
  const apiKey = process.env.ANTHROPIC_API_KEY;

  // Demo fallback when no key is set — keeps the UI clickable for first-run.
  if (!apiKey) {
    return Response.json(mockResponse(chunks, question));
  }

  try {
    const client = new Anthropic({ apiKey });
    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 700,
      system: buildSystemPrompt(chunks),
      messages: [
        {
          role: "user",
          content: `Customer question:\n"""\n${question}\n"""`,
        },
      ],
    });

    const text = message.content
      .filter((b) => b.type === "text")
      .map((b) => (b as { text: string }).text)
      .join("");

    let parsed: { answer: string; cited_chunk_ids: string[]; confidence: number };
    try {
      // Strip any code fences just in case.
      const cleaned = text
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```\s*$/i, "")
        .trim();
      parsed = JSON.parse(cleaned);
    } catch {
      // If the model deviated, treat the whole thing as the answer.
      parsed = {
        answer: text,
        cited_chunk_ids: chunks.slice(0, 2).map((c) => c.id),
        confidence: 0.7,
      };
    }

    const response: ChatResponse = {
      answer: parsed.answer,
      citations: buildCitations(chunks, parsed.cited_chunk_ids ?? [], question),
      confidence: Math.max(0, Math.min(1, parsed.confidence ?? 0.7)),
      mode: "live",
    };
    return Response.json(response);
  } catch (err) {
    console.error("[chat] live call failed, returning mock:", err);
    return Response.json(mockResponse(chunks, question));
  }
}
