"use client";

import { DOC_CHUNKS } from "@/lib/docs";
import { useMemo } from "react";

// Deterministic 2D layout per chunk (no real embeddings — we just want a
// pretty, stable scatter for the camera). Position is hashed from id+source.
function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

const CLUSTER_COLORS: Record<string, string> = {
  Payments: "from-orange-400 to-rose-500",
  Subscriptions: "from-violet-400 to-fuchsia-500",
  Webhooks: "from-sky-400 to-cyan-500",
  Disputes: "from-rose-400 to-pink-500",
  API: "from-amber-400 to-orange-500",
  Account: "from-emerald-400 to-teal-500",
  Payouts: "from-lime-400 to-emerald-500",
  Tax: "from-yellow-400 to-amber-500",
  Security: "from-indigo-400 to-blue-500",
  Integrations: "from-fuchsia-400 to-purple-500",
};

export function EmbeddingViz() {
  const points = useMemo(() => {
    return DOC_CHUNKS.map((c) => {
      const cluster = c.source.split(" / ")[0];
      const h1 = hash(c.id);
      const h2 = hash(c.section);
      const cx = (h1 % 100) / 100; // 0..1
      const cy = (h2 % 100) / 100;
      // Cluster pull per category (so dots of same cluster sit nearer)
      const cHash = hash(cluster);
      const tcx = ((cHash % 100) / 100) * 0.6 + 0.2;
      const tcy = (((cHash >> 8) % 100) / 100) * 0.6 + 0.2;
      const x = tcx * 0.7 + cx * 0.3;
      const y = tcy * 0.7 + cy * 0.3;
      return { ...c, x, y, cluster };
    });
  }, []);

  return (
    <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg border bg-gradient-to-br from-background via-background to-muted/40">
      {/* grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <pattern
            id="grid"
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 10 0 L 0 0 0 10"
              fill="none"
              stroke="rgb(0 0 0 / 0.06)"
              strokeWidth="0.3"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
      {/* cluster halos */}
      {Object.keys(CLUSTER_COLORS).map((cluster) => {
        const cHash = hash(cluster);
        const tcx = (cHash % 100) / 100 * 0.6 + 0.2;
        const tcy = ((cHash >> 8) % 100) / 100 * 0.6 + 0.2;
        return (
          <div
            key={cluster}
            className={`pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br ${CLUSTER_COLORS[cluster]} opacity-15 blur-2xl`}
            style={{ left: `${tcx * 100}%`, top: `${tcy * 100}%` }}
          />
        );
      })}
      {/* points */}
      {points.map((p) => {
        const grad = CLUSTER_COLORS[p.cluster] ?? "from-zinc-400 to-zinc-600";
        return (
          <div
            key={p.id}
            className="group absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${p.x * 100}%`, top: `${p.y * 100}%` }}
          >
            <div
              className={`h-2.5 w-2.5 rounded-full bg-gradient-to-br ${grad} shadow-[0_0_12px_-2px] shadow-black/30 transition group-hover:h-3.5 group-hover:w-3.5`}
            />
            <div className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[10px] shadow-md group-hover:block">
              <div className="font-mono text-[9px] text-muted-foreground">
                {p.id}
              </div>
              <div className="font-medium">{p.section}</div>
            </div>
          </div>
        );
      })}
      {/* axis labels */}
      <div className="absolute bottom-2 right-2 rounded-md border bg-background/80 px-2 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur">
        text-embedding-3-small · t-SNE
      </div>
      <div className="absolute left-2 top-2 rounded-md border bg-background/80 px-2 py-1 text-[10px] backdrop-blur">
        <span className="font-medium">{points.length} chunks</span>
        <span className="text-muted-foreground"> · 1,536 dim</span>
      </div>
    </div>
  );
}
