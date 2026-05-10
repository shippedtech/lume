export type TicketStatus = "auto-resolved" | "human" | "pending" | "escalated";

export type Channel = "email" | "chat" | "slack" | "intercom";

export interface Ticket {
  id: string;
  customer: string;
  customerEmail: string;
  avatar: string;
  subject: string;
  preview: string;
  body: string;
  channel: Channel;
  status: TicketStatus;
  confidence?: number;
  receivedAt: string;
  resolvedInSeconds?: number;
  tags: string[];
}

export interface DocChunk {
  id: string;
  source: string;
  section: string;
  url: string;
  text: string;
  tokens: number;
}

export interface Citation {
  chunkId: string;
  source: string;
  section: string;
  url: string;
  snippet: string;
  relevance: number;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  citations?: Citation[];
  confidence?: number;
}
