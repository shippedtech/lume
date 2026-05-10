"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, Search, Sparkles } from "lucide-react";
import { useState } from "react";

export function AppHeader({ title }: { title: string }) {
  const [aiOn, setAiOn] = useState(true);
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md">
      <SidebarTrigger className="-ml-1" />
      <div className="h-4 w-px bg-border" />
      <h1 className="text-sm font-semibold tracking-tight">{title}</h1>

      <div className="ml-6 hidden flex-1 items-center md:flex">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            placeholder="Search tickets, customers, docs…"
            className="h-9 w-full rounded-md border bg-muted/40 pl-8 pr-3 text-sm outline-none transition focus:bg-background focus:ring-2 focus:ring-orange-500/30"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border bg-muted/40 px-3 py-1 md:flex">
          <Sparkles
            className={`h-3.5 w-3.5 ${aiOn ? "text-orange-500" : "text-muted-foreground"}`}
          />
          <span className="text-xs font-medium">AI Copilot</span>
          <Switch checked={aiOn} onCheckedChange={setAiOn} />
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </Button>
        <Badge variant="secondary" className="hidden md:inline-flex">
          Acme Cloud
        </Badge>
        <Avatar className="h-8 w-8 border">
          <AvatarFallback className="bg-gradient-to-br from-amber-400 to-rose-500 text-xs font-semibold text-white">
            CN
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
