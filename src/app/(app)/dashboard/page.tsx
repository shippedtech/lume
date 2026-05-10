import { AppHeader } from "@/components/app-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ResponseTimeChart } from "@/components/response-chart";
import { StatCard } from "@/components/stat-card";
import { TicketRow } from "@/components/ticket-row";
import { VolumeChart } from "@/components/volume-chart";
import { TICKETS } from "@/lib/tickets";
import {
  ArrowRight,
  Bot,
  Clock,
  EuroIcon,
  Inbox,
  Smile,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader title="Overview" />
      <div className="flex flex-col gap-6 p-6">
        {/* Hero strip */}
        <div className="relative overflow-hidden rounded-xl border bg-gradient-to-br from-orange-500 via-rose-500 to-fuchsia-600 p-6 text-white shadow-[0_24px_60px_-32px] shadow-rose-500/40">
          <div className="absolute inset-0 -z-0 opacity-30">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-300 blur-3xl" />
            <div className="absolute -bottom-32 -left-10 h-72 w-72 rounded-full bg-fuchsia-400 blur-3xl" />
          </div>
          <div className="relative z-10 flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <Badge className="mb-3 border-white/30 bg-white/15 text-white backdrop-blur">
                <Sparkles className="mr-1 h-3 w-3" />
                live · acme cloud
              </Badge>
              <h2 className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
                Lume handled{" "}
                <span className="bg-white/95 bg-clip-text text-transparent">
                  79% of tickets
                </span>{" "}
                this week
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/85">
                That&apos;s 1,014 conversations resolved in &lt;15 seconds — the
                equivalent of <strong>2.3 full-time agents</strong>, freed up
                for the hard ones.
              </p>
            </div>
            <div className="flex flex-col items-stretch gap-2 md:items-end">
              <div className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur">
                <div className="text-[10px] uppercase tracking-wider text-white/70">
                  estimated savings · november
                </div>
                <div className="font-mono text-2xl font-semibold tabular-nums">
                  €14,820
                </div>
              </div>
              <Link
                href="/inbox"
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "bg-white text-foreground hover:bg-white/90",
                )}
              >
                Open inbox <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* KPI row */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard
            label="Tickets this week"
            value="1,287"
            delta="12%"
            trend="up"
            good
            icon={Inbox}
            spark={[820, 880, 940, 1010, 1080, 1180, 1287]}
            hint="vs. 1,148 prior week"
          />
          <StatCard
            label="AI resolution rate"
            value="78.8%"
            delta="6.4pp"
            trend="up"
            good
            icon={Bot}
            spark={[58, 62, 66, 70, 74, 76, 79]}
            hint="auto-resolved with no human review"
          />
          <StatCard
            label="Median first response"
            value="11s"
            delta="−97%"
            trend="down"
            good
            icon={Clock}
            spark={[420, 320, 240, 120, 60, 22, 11]}
            hint="was 4m 12s before Lume"
          />
          <StatCard
            label="CSAT (last 7 days)"
            value="4.71 / 5"
            delta="0.18"
            trend="up"
            good
            icon={Smile}
            spark={[4.41, 4.48, 4.52, 4.59, 4.64, 4.68, 4.71]}
            hint="based on 412 ratings"
          />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="col-span-2 p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Resolution mix</div>
                <div className="text-xs text-muted-foreground">
                  Last 7 days · auto-resolved by Lume vs. handled by team
                </div>
              </div>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-br from-orange-500 to-rose-500" />
                  AI
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-zinc-300" />
                  Human
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-rose-300" />
                  Escalated
                </span>
              </div>
            </div>
            <VolumeChart />
          </Card>
          <Card className="p-5">
            <div className="mb-4">
              <div className="text-sm font-semibold">First response time</div>
              <div className="text-xs text-muted-foreground">
                Last 24 hours · before vs. with Lume
              </div>
            </div>
            <ResponseTimeChart />
            <div className="mt-3 flex items-baseline justify-between border-t pt-3">
              <div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  median improvement
                </div>
                <div className="text-xl font-semibold tabular-nums text-emerald-600">
                  −97.2%
                </div>
              </div>
              <Badge
                variant="outline"
                className="border-emerald-500/20 bg-emerald-500/10 text-emerald-700"
              >
                +€14.8k saved
              </Badge>
            </div>
          </Card>
        </div>

        {/* Recent tickets */}
        <Card className="p-0">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <div className="text-sm font-semibold">Recent activity</div>
              <div className="text-xs text-muted-foreground">
                Live feed · 12 of 1,287 tickets shown
              </div>
            </div>
            <Link
              href="/inbox"
              className={cn(buttonVariants({ variant: "ghost", size: "sm" }))}
            >
              View all <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="hidden items-center gap-3 border-b bg-muted/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground sm:flex">
            <div className="w-8" />
            <div className="flex-1">Customer · ticket</div>
            <div className="hidden items-center gap-1 sm:flex w-24">
              Channel
            </div>
            <div className="w-[72px]">Status</div>
            <div className="hidden w-12 text-right md:inline-block">Conf.</div>
            <div className="hidden w-16 text-right lg:inline-block">Time</div>
          </div>
          <div>
            {TICKETS.map((t) => (
              <TicketRow key={t.id} ticket={t} />
            ))}
          </div>
          <div className="flex items-center justify-between border-t bg-muted/30 px-5 py-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <EuroIcon className="h-3 w-3" />
              €14,820 saved this month at this resolution rate
            </span>
            <span>Updated just now</span>
          </div>
        </Card>
      </div>
    </div>
  );
}
