import { Badge } from "@/components/ui/badge";
import type { Citation } from "@/lib/types";
import { ExternalLink, Quote } from "lucide-react";

export function CitationCard({
  citation,
  index,
}: {
  citation: Citation;
  index: number;
}) {
  return (
    <a
      href={citation.url}
      target="_blank"
      rel="noreferrer"
      className="group block rounded-lg border bg-card p-3 transition hover:border-orange-500/40 hover:shadow-sm"
    >
      <div className="flex items-start gap-2">
        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-orange-500 to-rose-500 text-[10px] font-bold text-white">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {citation.source}
            </span>
            <Badge
              variant="outline"
              className="ml-auto h-4 shrink-0 px-1 text-[9px] tabular-nums"
            >
              {Math.round(citation.relevance * 100)}% match
            </Badge>
          </div>
          <div className="mt-0.5 truncate text-sm font-medium">
            {citation.section}
          </div>
          <div className="mt-1.5 flex items-start gap-1.5 rounded-md border-l-2 border-orange-500/40 bg-muted/40 pl-2 py-1.5 pr-2">
            <Quote className="mt-0.5 h-3 w-3 shrink-0 text-orange-500/70" />
            <p className="text-[11px] leading-snug text-muted-foreground">
              {citation.snippet}
            </p>
          </div>
          <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono text-muted-foreground group-hover:text-orange-600">
            <span className="opacity-60">{citation.chunkId}</span>
            <span className="opacity-40">·</span>
            <span className="truncate">{citation.url}</span>
            <ExternalLink className="h-2.5 w-2.5" />
          </div>
        </div>
      </div>
    </a>
  );
}
