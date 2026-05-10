import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  delta,
  trend = "up",
  good = true,
  icon: Icon,
  spark,
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  good?: boolean;
  icon?: LucideIcon;
  spark?: number[];
  hint?: string;
}) {
  const ArrowIcon = trend === "up" ? ArrowUpRight : ArrowDownRight;
  const tone = good
    ? "text-emerald-600 bg-emerald-500/10"
    : "text-rose-600 bg-rose-500/10";
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
            <span>{label}</span>
          </div>
          <div className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">
            {value}
          </div>
          {hint ? (
            <div className="mt-0.5 text-[11px] text-muted-foreground">
              {hint}
            </div>
          ) : null}
        </div>
        {delta ? (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[11px] font-semibold",
              tone,
            )}
          >
            <ArrowIcon className="h-3 w-3" />
            {delta}
          </span>
        ) : null}
      </div>
      {spark && spark.length > 1 ? <Sparkline values={spark} /> : null}
    </Card>
  );
}

function Sparkline({ values }: { values: number[] }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * 100;
      const y = 100 - ((v - min) / range) * 100;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <div className="mt-3 h-10">
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="spark-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(249 115 22)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="rgb(249 115 22)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke="rgb(249 115 22)"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon
          points={`0,100 ${points} 100,100`}
          fill="url(#spark-grad)"
        />
      </svg>
    </div>
  );
}
