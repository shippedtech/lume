"use client";

import { AppHeader } from "@/components/app-header";
import { ConversationPane } from "@/components/conversation-pane";
import { InboxList } from "@/components/inbox-list";
import { TICKETS } from "@/lib/tickets";
import { useState } from "react";

export default function InboxPage() {
  const [selected, setSelected] = useState(TICKETS[0]);
  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader title="Inbox" />
      <div className="grid flex-1 grid-cols-1 lg:grid-cols-[340px_1fr]">
        <aside className="border-r bg-background/60">
          <InboxList selectedId={selected.id} onSelect={setSelected} />
        </aside>
        <main className="bg-muted/20">
          <ConversationPane key={selected.id} ticket={selected} />
        </main>
      </div>
    </div>
  );
}
