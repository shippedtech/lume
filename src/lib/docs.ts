import type { DocChunk } from "./types";

// Curated knowledge base for the demo. These chunks are written in the
// style of Stripe's docs but generic enough to act as any SaaS support KB.
export const DOC_CHUNKS: DocChunk[] = [
  {
    id: "doc-001",
    source: "Payments / 3D Secure",
    section: "When 3DS is triggered",
    url: "/docs/payments/3d-secure",
    tokens: 142,
    text: "3D Secure (3DS) is an additional authentication step required for cards issued in the EU under PSD2. It is triggered automatically when the issuing bank flags the transaction as risky, when the amount exceeds €30 in cumulative low-value exemptions, or when the merchant explicitly requests it. If 3DS fails, the charge is declined with the code 'authentication_required'. You can retry the same payment with `request_three_d_secure: 'any'` to force the challenge flow.",
  },
  {
    id: "doc-002",
    source: "Payments / Refunds",
    section: "Partial refunds",
    url: "/docs/payments/refunds",
    tokens: 98,
    text: "Partial refunds are supported on any successful charge within 180 days of capture. Issue them by calling POST /v1/refunds with `amount` set to the partial value in the smallest currency unit (e.g. cents). The original payment method is credited within 5–10 business days. Refunds older than 180 days require a manual transfer and incur a €0.25 processing fee.",
  },
  {
    id: "doc-003",
    source: "Subscriptions / Proration",
    section: "Mid-cycle plan changes",
    url: "/docs/billing/proration",
    tokens: 134,
    text: "When a customer upgrades or downgrades mid-cycle, the system automatically prorates the unused portion of the current plan as a credit and charges or credits the difference. Set `proration_behavior: 'create_prorations'` to generate invoice items immediately, or `'always_invoice'` to bill the customer right away. Use `'none'` to skip proration entirely (common for free upgrades).",
  },
  {
    id: "doc-004",
    source: "Subscriptions / Cancellations",
    section: "Cancel at period end vs immediate",
    url: "/docs/billing/cancellation",
    tokens: 112,
    text: "Subscriptions can be canceled immediately or at the end of the current billing period. To cancel at period end, update the subscription with `cancel_at_period_end: true`. The customer retains access until the period ends, no refund is issued, and no further invoices are generated. Immediate cancellation requires `DELETE /v1/subscriptions/{id}` and optionally a manual refund.",
  },
  {
    id: "doc-005",
    source: "Webhooks / Reliability",
    section: "Retries and idempotency",
    url: "/docs/webhooks/retries",
    tokens: 156,
    text: "Webhooks are delivered with at-least-once guarantees. If your endpoint returns a non-2xx status, the system retries with exponential backoff: 5 minutes, 30 minutes, 2 hours, 6 hours, then once daily up to 3 days. Each event has a unique `id` you should use for idempotency. Verify the signature in the `Stripe-Signature` header using your webhook secret to prevent replay attacks. Endpoints must respond within 30 seconds.",
  },
  {
    id: "doc-006",
    source: "Disputes / Chargebacks",
    section: "Evidence submission window",
    url: "/docs/disputes/evidence",
    tokens: 128,
    text: "When a customer disputes a charge, you have 7 days to submit evidence through the dashboard or API. Required evidence varies by reason code: 'product_not_received' requires shipping confirmation, 'fraudulent' requires customer correspondence and IP logs. The dispute fee of €15 is non-refundable, even if you win. Most disputes resolve within 60–75 days.",
  },
  {
    id: "doc-007",
    source: "API / Rate limits",
    section: "Live mode limits",
    url: "/docs/api/rate-limits",
    tokens: 88,
    text: "In live mode, the API allows 100 read operations and 100 write operations per second per account. Bursts up to 25 are tolerated. When you exceed the limit, you receive a 429 response with a `Retry-After` header. Test mode has lower limits (25/s) but is not throttled aggressively.",
  },
  {
    id: "doc-008",
    source: "Account / Verification",
    section: "Required documents",
    url: "/docs/account/verification",
    tokens: 102,
    text: "To process payouts, accounts must complete identity verification. Required documents: government-issued photo ID (passport or national ID), proof of address dated within 90 days (utility bill or bank statement), and for businesses, a certificate of incorporation. EU accounts also require a VAT number and beneficial owner identification under AMLD5.",
  },
  {
    id: "doc-009",
    source: "Payouts / Schedule",
    section: "Standard payout timing",
    url: "/docs/payouts/schedule",
    tokens: 96,
    text: "Standard payouts are deposited on a rolling 7-day schedule for new accounts, dropping to T+2 after 30 days of clean history. You can switch to manual payouts in the dashboard to control timing yourself. Instant payouts (T+0) are available for an additional 1% fee, capped at €25 per transaction.",
  },
  {
    id: "doc-010",
    source: "Tax / VAT",
    section: "EU reverse charge",
    url: "/docs/tax/vat-reverse-charge",
    tokens: 118,
    text: "For B2B transactions within the EU, the reverse charge mechanism applies: VAT is not charged by the seller and is instead self-assessed by the buyer. To enable, you must collect and validate the buyer's VAT number through the VIES system. Failed validation falls back to charging local VAT. Invoices must include the note 'Reverse charge — VAT to be accounted by the recipient'.",
  },
  {
    id: "doc-011",
    source: "Security / 2FA",
    section: "Enforcing 2FA for the team",
    url: "/docs/security/2fa",
    tokens: 84,
    text: "Two-factor authentication can be enforced organization-wide from Settings → Team → Security. Once enabled, all users must register a TOTP authenticator (Google Authenticator, 1Password, Authy) within 7 days or lose dashboard access. SMS 2FA is supported but discouraged due to SIM-swap risk.",
  },
  {
    id: "doc-012",
    source: "Integrations / Webhooks",
    section: "Local development with the CLI",
    url: "/docs/integrations/cli",
    tokens: 110,
    text: "To test webhook handlers locally, use the CLI command `stripe listen --forward-to localhost:3000/api/webhook`. The CLI establishes a secure tunnel and streams live events from your test mode account. Use `stripe trigger payment_intent.succeeded` to fire a test event without making a real charge.",
  },
];

export const DOC_SOURCES = Array.from(
  new Set(DOC_CHUNKS.map((c) => c.source.split(" / ")[0])),
).sort();
