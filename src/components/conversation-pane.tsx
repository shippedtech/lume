"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CitationCard } from "@/components/citation-card";
import type { Citation, Ticket } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Loader2,
  Pencil,
  Send,
  Sparkles,
  Triangle,
  Wand2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface AiResponse {
  answer: string;
  citations: Citation[];
  confidence: number;
  mode: "live" | "mock";
}

export function ConversationPane({ ticket }: { ticket: Ticket }) {
  const [draft, setDraft] = useState<AiResponse | null>(null);
  const [streaming, setStreaming] = useState(false);
  const [streamedAnswer, setStreamedAnswer] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [editedText, setEditedText] = useState("");
  const lastFetchedTicketId = useRef<string | null>(null);

  // Auto-fetch a draft when ticket changes
  useEffect(() => {
    if (lastFetchedTicketId.current === ticket.id) return;
    lastFetchedTicketId.current = ticket.id;
    void generate(ticket.body);
  }, [ticket.id, ticket.body]);

  async function generate(question: string) {
    setStreaming(true);
    setStreamedAnswer("");
    setDraft(null);
    setError(null);
    setEditing(false);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          customerName: ticket.customer,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as AiResponse;
      // Simulate token streaming for the visual effect.
      const words = data.answer.split(/(\s+)/);
      let i = 0;
      const interval = setInterval(() => {
        i += 1;
        setStreamedAnswer(words.slice(0, i).join(""));
        if (i >= words.length) {
          clearInterval(interval);
          setDraft(data);
          setEditedText(data.answer);
          setStreaming(false);
        }
      }, 18);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to generate");
      setStreaming(false);
    }
  }

  const confidence = draft?.confidence ?? 0;
  const confTone =
    confidence >= 0.85
      ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/30"
      : confidence >= 0.7
      ? "text-amber-600 bg-amber-500/10 border-amber-500/30"
      : "text-rose-600 bg-rose-500/10 border-rose-500/30";

  return (
    <div className="flex h-full flex-col">
      {/* Ticket header */}
      <div className="flex items-center gap-3 border-b bg-background/60 px-5 py-3 backdrop-blur">
        <Avatar className="h-9 w-9 border">
          <AvatarFallback className="bg-gradient-to-br from-zinc-100 to-zinc-200 text-xs font-semibold">
            {ticket.avatar}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="truncate text-sm font-semibold">
              {ticket.customer}
            </span>
            <span className="text-xs text-muted-foreground">
              · {ticket.customerEmail}
            </span>
          </div>
          <div className="text-xs text-muted-foreground">
            {ticket.id} · {ticket.channel} · {ticket.receivedAt}
          </div>
        </div>
        <div className="ml-auto flex flex-wrap items-center gap-1.5">
          {ticket.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="text-[10px] capitalize"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="mx-auto max-w-3xl p-6">
          {/* Customer message bubble */}
          <div className="flex items-start gap-3">
            <Avatar className="h-8 w-8 border">
              <AvatarFallback className="bg-gradient-to-br from-zinc-100 to-zinc-200 text-[11px] font-semibold">
                {ticket.avatar}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground/80">
                  {ticket.customer}
                </span>
                <span>·</span>
                <span>{ticket.receivedAt}</span>
              </div>
              <div className="mt-1 rounded-lg rounded-tl-none border bg-background p-4 text-sm leading-relaxed">
                <div className="mb-1.5 text-xs font-medium text-foreground/70">
                  {ticket.subject}
                </div>
                <p className="whitespace-pre-line">{ticket.body}</p>
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          {/* AI working / answer */}
          <div className="flex items-start gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600 shadow-[0_0_24px_-4px] shadow-rose-500/40">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-foreground/90">
                  Lume · suggested reply
                </span>
                {draft && (
                  <Badge
                    variant="outline"
                    className={cn(
                      "h-5 gap-1 px-1.5 text-[10px] font-medium",
                      confTone,
                    )}
                  >
                    <CheckCircle2 className="h-2.5 w-2.5" />
                    {Math.round(confidence * 100)}% confidence
                  </Badge>
                )}
                {draft?.mode === "mock" && (
                  <Badge
                    variant="outline"
                    className="h-5 gap-1 px-1.5 text-[10px] text-muted-foreground"
                  >
                    demo · set ANTHROPIC_API_KEY for live
                  </Badge>
                )}
                {streaming && (
                  <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    drafting…
                  </span>
                )}
              </div>

              {/* Reasoning steps mini-trace (visual only) */}
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
                <ReasoningStep
                  label="Classifying intent"
                  done={!!draft || streaming}
                />
                <ReasoningStep
                  label={`Searching KB (${draft?.citations.length ?? 0} chunks)`}
                  done={!!draft}
                />
                <ReasoningStep label="Drafting reply" done={!!draft} />
                <ReasoningStep label="Verifying citations" done={!!draft} />
              </div>

              {/* The actual streamed answer */}
              <div className="relative mt-3 rounded-lg rounded-tl-none border bg-gradient-to-br from-orange-500/[0.04] via-rose-500/[0.02] to-fuchsia-500/[0.03] p-4 text-sm leading-relaxed shadow-sm">
                {error ? (
                  <div className="text-rose-600">Error: {error}</div>
                ) : editing ? (
                  <textarea
                    value={editedText}
                    onChange={(e) => setEditedText(e.target.value)}
                    rows={6}
                    className="w-full resize-none bg-transparent text-sm leading-relaxed outline-none"
                  />
                ) : (
                  <RichAnswer
                    text={streaming ? streamedAnswer : draft?.answer ?? ""}
                    citations={draft?.citations ?? []}
                  />
                )}
                {streaming && (
                  <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-foreground/70" />
                )}
              </div>

              {/* Action bar */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  className="bg-gradient-to-br from-orange-500 to-rose-500 text-white shadow-sm hover:from-orange-500/90 hover:to-rose-500/90"
                  disabled={!draft || streaming}
                >
                  <Send className="mr-1 h-3.5 w-3.5" />
                  Send to {ticket.customer.split(" ")[0]}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={!draft || streaming}
                  onClick={() => setEditing((v) => !v)}
                >
                  <Pencil className="mr-1 h-3.5 w-3.5" />
                  {editing ? "Done editing" : "Edit"}
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={streaming}
                  onClick={() => generate(ticket.body)}
                >
                  <Wand2 className="mr-1 h-3.5 w-3.5" />
                  Regenerate
                </Button>
                <Button size="sm" variant="ghost">
                  <Triangle className="mr-1 h-3.5 w-3.5" />
                  Escalate to human
                </Button>
              </div>

              {/* Citations */}
              {draft?.citations && draft.citations.length > 0 && (
                <div className="mt-5">
                  <div className="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Sources used
                    <Badge variant="outline" className="text-[10px]">
                      {draft.citations.length}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                    {draft.citations.map((c, i) => (
                      <CitationCard key={c.chunkId} citation={c} index={i} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

function ReasoningStep({ label, done }: { label: string; done: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 transition",
        done
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
          : "border-orange-500/30 bg-orange-500/10 text-orange-700",
      )}
    >
      {done ? (
        <CheckCircle2 className="h-2.5 w-2.5" />
      ) : (
        <Loader2 className="h-2.5 w-2.5 animate-spin" />
      )}
      {label}
    </span>
  );
}

// Render answer text and turn [doc-XXX] tokens into clickable citation chips.
function RichAnswer({
  text,
  citations,
}: {
  text: string;
  citations: Citation[];
}) {
  const parts = text.split(/(\[doc-\d{3}\])/g);
  return (
    <p className="whitespace-pre-wrap">
      {parts.map((part, idx) => {
        const m = part.match(/^\[(doc-\d{3})\]$/);
        if (m) {
          const id = m[1];
          const i = citations.findIndex((c) => c.chunkId === id);
          if (i >= 0) {
            return (
              <a
                key={idx}
                href={`#${id}`}
                className="mx-0.5 inline-flex h-4 min-w-4 translate-y-[-1px] items-center justify-center rounded bg-gradient-to-br from-orange-500 to-rose-500 px-1 text-[10px] font-bold text-white shadow-sm hover:opacity-90"
              >
                {i + 1}
              </a>
            );
          }
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}
