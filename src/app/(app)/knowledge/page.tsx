"use client";

import { AppHeader } from "@/components/app-header";
import { EmbeddingViz } from "@/components/embedding-viz";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { DOC_CHUNKS } from "@/lib/docs";
import {
  BookOpen,
  CheckCircle2,
  ChevronRight,
  CloudUpload,
  FileText,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { useMemo, useState } from "react";

const SOURCES = [
  {
    name: "Acme docs",
    type: "Website",
    pages: 248,
    chunks: 1842,
    lastSync: "12 min ago",
    status: "synced",
  },
  {
    name: "Help center articles",
    type: "Notion",
    pages: 86,
    chunks: 612,
    lastSync: "2h ago",
    status: "synced",
  },
  {
    name: "Internal runbooks",
    type: "Confluence",
    pages: 41,
    chunks: 287,
    lastSync: "yesterday",
    status: "synced",
  },
  {
    name: "Engineering changelog",
    type: "GitHub",
    pages: 312,
    chunks: 1024,
    lastSync: "syncing…",
    status: "syncing",
  },
  {
    name: "Sales enablement",
    type: "Google Drive",
    pages: 0,
    chunks: 0,
    lastSync: "—",
    status: "available",
  },
];

export default function KnowledgePage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DOC_CHUNKS;
    return DOC_CHUNKS.filter(
      (c) =>
        c.source.toLowerCase().includes(q) ||
        c.section.toLowerCase().includes(q) ||
        c.text.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader title="Knowledge base" />
      <div className="flex flex-col gap-6 p-6">
        {/* Top stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Card className="p-4">
            <div className="text-[11px] font-medium text-muted-foreground">
              Sources connected
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">4</div>
            <div className="mt-1 text-[11px] text-emerald-600">
              all synced ·{" "}
              <span className="font-medium">last 12 min</span>
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-[11px] font-medium text-muted-foreground">
              Pages ingested
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">687</div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              <span className="font-medium text-foreground">+24</span> this week
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-[11px] font-medium text-muted-foreground">
              Chunks indexed
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              3,765
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              <span className="font-mono">text-embedding-3-small</span>
            </div>
          </Card>
          <Card className="p-4">
            <div className="text-[11px] font-medium text-muted-foreground">
              Avg retrieval latency
            </div>
            <div className="mt-1 text-2xl font-semibold tabular-nums">
              42ms
            </div>
            <div className="mt-1 text-[11px] text-emerald-600">
              p95 ·{" "}
              <span className="font-medium tabular-nums">81ms</span>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1fr_340px]">
          {/* Sources + search */}
          <Card className="overflow-hidden p-0">
            <div className="flex items-center justify-between border-b px-5 py-3">
              <div>
                <div className="text-sm font-semibold">Connected sources</div>
                <div className="text-xs text-muted-foreground">
                  Lume re-syncs incrementally every 15 minutes
                </div>
              </div>
              <Button size="sm" variant="outline">
                <Plus className="mr-1 h-3.5 w-3.5" />
                Add source
              </Button>
            </div>
            <div className="divide-y">
              {SOURCES.map((s) => (
                <div
                  key={s.name}
                  className="flex items-center gap-4 px-5 py-3 transition hover:bg-accent/30"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-md border bg-muted/40">
                    <CloudUpload className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{s.name}</span>
                      <Badge variant="outline" className="text-[10px]">
                        {s.type}
                      </Badge>
                    </div>
                    <div className="text-[11px] text-muted-foreground tabular-nums">
                      {s.pages > 0
                        ? `${s.pages.toLocaleString()} pages · ${s.chunks.toLocaleString()} chunks`
                        : "not yet ingested"}
                    </div>
                  </div>
                  <div className="text-right text-[11px]">
                    <div className="text-muted-foreground">last sync</div>
                    <div className="font-medium tabular-nums">{s.lastSync}</div>
                  </div>
                  {s.status === "synced" ? (
                    <Badge
                      variant="outline"
                      className="bg-emerald-500/10 text-emerald-700"
                    >
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      synced
                    </Badge>
                  ) : s.status === "syncing" ? (
                    <Badge
                      variant="outline"
                      className="bg-amber-500/10 text-amber-700"
                    >
                      <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
                      syncing
                    </Badge>
                  ) : (
                    <Button size="sm" variant="ghost">
                      Connect
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Embedding viz */}
          <Card className="p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Embedding space</div>
                <div className="text-xs text-muted-foreground">
                  Clusters of semantically similar chunks
                </div>
              </div>
            </div>
            <EmbeddingViz />
          </Card>
        </div>

        {/* Chunk browser */}
        <Card className="overflow-hidden p-0">
          <div className="flex flex-col gap-3 border-b p-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold">Indexed chunks</span>
              <Badge variant="outline" className="text-[10px]">
                {filtered.length} / {DOC_CHUNKS.length}
              </Badge>
            </div>
            <div className="relative flex-1 md:max-w-md md:ml-auto">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search chunks (e.g. 3DS, refund, webhook)…"
                className="pl-8"
              />
            </div>
          </div>
          <ScrollArea className="max-h-[420px]">
            <div className="divide-y">
              {filtered.map((c) => (
                <div
                  key={c.id}
                  className="grid grid-cols-[80px_1fr_auto] items-start gap-4 px-4 py-3 transition hover:bg-accent/30"
                >
                  <div className="flex flex-col gap-1 pt-0.5">
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {c.id}
                    </span>
                    <Badge variant="outline" className="w-fit text-[10px]">
                      {c.tokens} tok
                    </Badge>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      <FileText className="h-3 w-3" />
                      {c.source}
                    </div>
                    <div className="text-sm font-medium">{c.section}</div>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {c.text}
                    </p>
                  </div>
                  <ChevronRight className="mt-2 h-4 w-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
