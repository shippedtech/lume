"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { TICKETS } from "@/lib/tickets";
import type { Ticket } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Bot, Hash, Mail, MessageSquare, Triangle, User } from "lucide-react";

const channelIcon = {
  email: Mail,
  chat: MessageSquare,
  slack: Hash,
  intercom: MessageSquare,
} as const;

export function InboxList({
  selectedId,
  onSelect,
}: {
  selectedId: string;
  onSelect: (t: Ticket) => void;
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Inbox</span>
          <span className="text-[11px] text-muted-foreground">
            {TICKETS.length} open · 3 awaiting review
          </span>
        </div>
        <Badge
          variant="outline"
          className="bg-emerald-500/10 text-[10px] uppercase tracking-wider text-emerald-700"
        >
          live
        </Badge>
      </div>
      <ScrollArea className="flex-1">
        <div>
          {TICKETS.map((t) => {
            const Channel = channelIcon[t.channel];
            const active = t.id === selectedId;
            const Indicator =
              t.status === "auto-resolved"
                ? Bot
                : t.status === "escalated"
                ? Triangle
                : User;
            return (
              <button
                key={t.id}
                onClick={() => onSelect(t)}
                className={cn(
                  "flex w-full flex-col gap-1 border-b px-4 py-3 text-left transition hover:bg-accent/40",
                  active &&
                    "bg-gradient-to-r from-orange-500/8 via-rose-500/4 to-transparent",
                )}
              >
                <div className="flex items-center gap-2">
                  <Avatar className="h-7 w-7 border">
                    <AvatarFallback className="bg-gradient-to-br from-zinc-100 to-zinc-200 text-[10px] font-semibold text-zinc-700">
                      {t.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <span className="truncate text-sm font-medium">
                    {t.customer}
                  </span>
                  <span className="ml-auto text-[10px] text-muted-foreground">
                    {t.receivedAt}
                  </span>
                </div>
                <span className="line-clamp-1 pl-9 text-xs font-medium text-foreground/90">
                  {t.subject}
                </span>
                <span className="line-clamp-1 pl-9 text-[11px] text-muted-foreground">
                  {t.preview}
                </span>
                <div className="flex items-center gap-2 pl-9 pt-1">
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Channel className="h-2.5 w-2.5" />
                    {t.channel}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border bg-muted/40 px-1.5 py-0.5 text-[10px] text-muted-foreground">
                    <Indicator className="h-2.5 w-2.5" />
                    {t.status === "auto-resolved" ? "AI" : t.status}
                  </span>
                  {active && (
                    <span className="ml-auto h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
