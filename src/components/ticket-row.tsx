import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Ticket } from "@/lib/types";
import {
  Bot,
  CircleDot,
  Hash,
  Mail,
  MessageSquare,
  Triangle,
  User,
} from "lucide-react";

const channelIcon = {
  email: Mail,
  chat: MessageSquare,
  slack: Hash,
  intercom: MessageSquare,
} as const;

const statusStyle: Record<
  Ticket["status"],
  { label: string; className: string; icon: typeof Bot }
> = {
  "auto-resolved": {
    label: "AI",
    className: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
    icon: Bot,
  },
  human: {
    label: "Human",
    className: "bg-zinc-500/10 text-zinc-700 border-zinc-500/20",
    icon: User,
  },
  pending: {
    label: "Pending",
    className: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    icon: CircleDot,
  },
  escalated: {
    label: "Escalated",
    className: "bg-rose-500/10 text-rose-700 border-rose-500/20",
    icon: Triangle,
  },
};

export function TicketRow({ ticket }: { ticket: Ticket }) {
  const Channel = channelIcon[ticket.channel];
  const status = statusStyle[ticket.status];
  const StatusIcon = status.icon;
  return (
    <div className="group flex items-center gap-3 border-b px-4 py-3 transition hover:bg-accent/40 last:border-b-0">
      <Avatar className="h-8 w-8 border">
        <AvatarFallback className="bg-gradient-to-br from-zinc-100 to-zinc-200 text-[11px] font-semibold text-zinc-700 dark:from-zinc-800 dark:to-zinc-900 dark:text-zinc-200">
          {ticket.avatar}
        </AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">
            {ticket.customer}
          </span>
          <span className="text-[11px] text-muted-foreground">
            · {ticket.id}
          </span>
        </div>
        <div className="truncate text-xs text-muted-foreground">
          <span className="font-medium text-foreground/80">
            {ticket.subject}
          </span>{" "}
          — {ticket.preview}
        </div>
      </div>
      <div className="hidden items-center gap-1.5 text-[11px] text-muted-foreground sm:flex">
        <Channel className="h-3 w-3" />
        <span className="capitalize">{ticket.channel}</span>
      </div>
      <Badge
        variant="outline"
        className={cn(
          "gap-1 px-1.5 py-0 text-[10px] font-medium",
          status.className,
        )}
      >
        <StatusIcon className="h-3 w-3" />
        {status.label}
      </Badge>
      {ticket.confidence != null && ticket.status === "auto-resolved" ? (
        <span className="hidden w-12 text-right text-[11px] tabular-nums text-emerald-700 md:inline">
          {Math.round(ticket.confidence * 100)}%
        </span>
      ) : (
        <span className="hidden w-12 text-right text-[11px] tabular-nums text-muted-foreground md:inline">
          —
        </span>
      )}
      <span className="hidden w-16 text-right text-[11px] tabular-nums text-muted-foreground lg:inline">
        {ticket.resolvedInSeconds
          ? `${ticket.resolvedInSeconds}s`
          : ticket.receivedAt}
      </span>
    </div>
  );
}
