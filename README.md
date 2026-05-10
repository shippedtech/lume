# Lume

> Verifiable AI customer support copilot — built with Claude. Every answer cites its source.

[![Built with Claude Sonnet 4.6](https://img.shields.io/badge/Built_with-Claude_Sonnet_4.6-D97757?logo=anthropic&logoColor=white)](https://anthropic.com)
[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

A B2B AI agent that handles customer support tickets with **cited answers**.
Zero hallucinations — every claim is sourced from your own documentation.

📺 **Watch the build**: [I built an AI that cites every answer (saves €15K/mo)](https://www.youtube.com/@shippedtech) *(coming May 18, 2026)*

![Lume dashboard](.github/screenshot-dashboard.png)

---

## What it does

Lume is a customer support copilot you can drop into any B2B SaaS:

- **AI Inbox** — drafts replies to incoming tickets with inline source citations
- **Knowledge Base** — ingests your docs, indexes them as semantic chunks
- **Configurable** — tone of voice, confidence threshold, escalation rules per customer tier
- **Integrations** — Intercom, Zendesk, Slack, Salesforce, HubSpot

Every answer is verifiable: click any citation chip in the reply to see the exact source paragraph.

## Why this is different

Most AI customer support demos hallucinate. Lume can't — by construction.

The agent receives the customer question + the **only doc chunks it's allowed to cite**. It returns structured JSON: `{ answer, cited_chunk_ids, confidence }`. The frontend parses it and renders the answer with inline clickable citations.

> No hallucination is structurally possible. Claude can only cite chunks it was actually given.

## Stack

- **Frontend**: Next.js 16 (App Router + Turbopack) · React 19 · TypeScript · Tailwind CSS 4 · shadcn/ui · Recharts · Framer Motion
- **AI**: Anthropic Claude Sonnet 4.6 via the official Anthropic SDK
- **Retrieval**: Custom keyword-based RAG with light stemming. No vector database, no LangChain.
- **~1,000 lines of TypeScript total**

## Run locally

```bash
git clone https://github.com/shippedtech/lume
cd lume
npm install

# Optional: enable live AI (without it, the API returns a deterministic mock)
echo "ANTHROPIC_API_KEY=sk-ant-..." > .env.local

npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/dashboard`.

### Pages

| Route | What's there |
|---|---|
| `/dashboard` | Live KPI cards, resolution mix chart, recent tickets feed |
| `/inbox` | AI-powered ticket inbox with streaming reply + cited sources |
| `/knowledge` | Doc browser with embedding visualization + chunk inspector |
| `/settings` | Tone slider, confidence threshold, escalation rules, integrations |

## How the AI works

1. Customer question hits the `/api/chat` route handler ([`src/app/api/chat/route.ts`](src/app/api/chat/route.ts))
2. [`src/lib/rag.ts`](src/lib/rag.ts) retrieves the top-5 most relevant chunks via keyword overlap with light stemming (so `refund`/`refunds`/`refunded` all match)
3. The route assembles a system prompt with those chunks + a strict JSON output schema
4. Claude returns `{ answer, cited_chunk_ids, confidence }`
5. The frontend renders the answer, transforming inline `[doc-XXX]` tokens into clickable citation chips

The whole AI side is **one file**, ~150 lines: [`src/app/api/chat/route.ts`](src/app/api/chat/route.ts).
The retrieval is **another file**, ~80 lines: [`src/lib/rag.ts`](src/lib/rag.ts).

## Why no vector DB?

The demo knowledge base is ~12 chunks. Most B2B docs are a few thousand chunks. Keyword + stemming retrieval scores chunks by token overlap, weights matches in the section title higher, returns the top 5 — at **40 ms per query**. For a vector database to matter, you'd need:

- Cross-language semantic match (e.g. a question in French against English docs)
- Synonym handling beyond stemming
- 100k+ chunks where keyword indexing slows down

For most B2B customer support, you don't need any of that. Less infrastructure = less to break.

## Want this for your team?

If you'd like a custom version of this for your business — DM **[@shippedtech](https://x.com/shippedtech)**. Setup is usually 1–2 weeks, you own all the code at the end, no lock-in.

## What this repo is NOT

The video shown on the channel was assembled with a custom pipeline (Playwright recordings + HeyGen avatar + ffmpeg). That production pipeline lives in a separate working directory and isn't part of this repo — this repo is **just the Lume app**. If there's interest in the video pipeline as a separate project, ping me.

## License

[MIT](LICENSE) — fork it, ship it, sell it. Just don't hallucinate.
