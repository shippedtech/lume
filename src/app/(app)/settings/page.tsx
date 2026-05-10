"use client";

import { AppHeader } from "@/components/app-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  Check,
  Globe,
  Languages,
  MessageSquareWarning,
  ShieldCheck,
  Webhook,
} from "lucide-react";
import { useState } from "react";

const INTEGRATIONS = [
  {
    name: "Intercom",
    description: "Sync conversations, send replies, hand off to humans.",
    connected: true,
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Zendesk",
    description: "Auto-triage tickets, draft replies in macros.",
    connected: false,
    color: "from-emerald-500 to-teal-500",
  },
  {
    name: "Slack",
    description: "Notify on-call when Lume escalates with confidence < 60%.",
    connected: true,
    color: "from-violet-500 to-fuchsia-500",
  },
  {
    name: "Linear",
    description: "Open bug tickets when customers report a confirmed defect.",
    connected: false,
    color: "from-zinc-700 to-zinc-900",
  },
  {
    name: "Salesforce",
    description: "Update deals when sales-related tickets come in.",
    connected: false,
    color: "from-sky-500 to-blue-600",
  },
  {
    name: "HubSpot",
    description: "Sync customer context for personalised replies.",
    connected: false,
    color: "from-orange-500 to-amber-500",
  },
];

export default function SettingsPage() {
  const [tone, setTone] = useState([62]);
  const [confidenceThreshold, setConfidenceThreshold] = useState([72]);
  const [escalateOnNegative, setEscalateOnNegative] = useState(true);
  const [autoSend, setAutoSend] = useState(false);
  const [languages, setLanguages] = useState<string[]>([
    "English",
    "Italian",
    "French",
    "German",
    "Spanish",
  ]);

  return (
    <div className="flex min-h-screen flex-col">
      <AppHeader title="Settings" />
      <div className="flex flex-col gap-6 p-6 max-w-5xl mx-auto w-full">
        {/* Behavior section */}
        <section>
          <SectionHeader
            title="Agent behavior"
            description="How Lume drafts and sends replies on your behalf."
          />
          <Card className="p-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field
                label="Tone of voice"
                hint={
                  tone[0] < 33
                    ? "Formal · enterprise"
                    : tone[0] < 66
                    ? "Friendly · professional"
                    : "Casual · playful"
                }
              >
                <Slider
                  value={tone}
                  onValueChange={(v) =>
                    setTone(Array.isArray(v) ? [...v] : [v])
                  }
                  max={100}
                  step={1}
                />
                <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                  <span>Formal</span>
                  <span>Friendly</span>
                  <span>Casual</span>
                </div>
              </Field>
              <Field
                label="Confidence threshold"
                hint={`Auto-send when confidence ≥ ${confidenceThreshold[0]}%, otherwise draft for review.`}
              >
                <Slider
                  value={confidenceThreshold}
                  onValueChange={(v) =>
                    setConfidenceThreshold(Array.isArray(v) ? [...v] : [v])
                  }
                  max={100}
                  step={1}
                />
                <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                  <span>Aggressive (50%)</span>
                  <span>Balanced (70%)</span>
                  <span>Cautious (90%)</span>
                </div>
              </Field>
            </div>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <ToggleRow
                label="Auto-send confident replies"
                hint="Send without human review when confidence exceeds the threshold above."
                checked={autoSend}
                onChange={setAutoSend}
              />
              <ToggleRow
                label="Escalate on negative sentiment"
                hint="Hand off to a human when a customer sounds upset, even if Lume could answer."
                checked={escalateOnNegative}
                onChange={setEscalateOnNegative}
              />
            </div>
            <div className="mt-6">
              <Label className="text-xs font-medium">
                Custom system instructions
              </Label>
              <Textarea
                rows={4}
                defaultValue={`Always greet customers by first name. If they mention an outage, acknowledge first, answer second. Never quote pricing — link to /pricing instead.`}
                className="mt-2 font-mono text-[12px] leading-relaxed"
              />
              <p className="mt-1 text-[11px] text-muted-foreground">
                Prepended to every prompt. Max 1,000 characters · used for{" "}
                <span className="font-mono">claude-sonnet-4-6</span>.
              </p>
            </div>
          </Card>
        </section>

        {/* Languages */}
        <section>
          <SectionHeader
            title="Languages"
            description="Lume auto-detects and responds in the customer's language."
          />
          <Card className="p-5">
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Badge
                  key={lang}
                  variant="outline"
                  className="gap-1 bg-orange-500/5 text-foreground"
                >
                  <Languages className="h-3 w-3 text-orange-500" />
                  {lang}
                  <button
                    onClick={() =>
                      setLanguages(languages.filter((l) => l !== lang))
                    }
                    className="ml-1 text-muted-foreground hover:text-foreground"
                  >
                    ×
                  </button>
                </Badge>
              ))}
              <Button size="sm" variant="ghost" className="h-6 text-[11px]">
                <Globe className="mr-1 h-3 w-3" />
                Add language
              </Button>
            </div>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Last week:{" "}
              <span className="font-medium text-foreground">English (61%)</span>
              ,{" "}
              <span className="font-medium text-foreground">Italian (18%)</span>
              ,{" "}
              <span className="font-medium text-foreground">French (12%)</span>
              ,{" "}
              <span className="font-medium text-foreground">German (6%)</span>,{" "}
              <span className="font-medium text-foreground">Spanish (3%)</span>.
            </p>
          </Card>
        </section>

        {/* Escalation rules */}
        <section>
          <SectionHeader
            title="Escalation rules"
            description="Tell Lume when to step back and call a human."
          />
          <Card className="p-0">
            <RuleRow
              icon={MessageSquareWarning}
              title="Mentions billing dispute"
              description="Any message containing 'chargeback', 'dispute', or 'fraud'."
              target="billing-team@acme.cloud"
              priority="high"
            />
            <RuleRow
              icon={AlertCircle}
              title="Confidence below 60%"
              description="When Lume isn't sure, route to the on-call agent."
              target="#support-oncall"
              priority="medium"
            />
            <RuleRow
              icon={ShieldCheck}
              title="Enterprise customer (MRR > €5k)"
              description="Always have a human in the loop for top-tier accounts."
              target="success@acme.cloud"
              priority="high"
            />
            <div className="border-t p-3">
              <Button size="sm" variant="ghost" className="w-full">
                + Add escalation rule
              </Button>
            </div>
          </Card>
        </section>

        {/* Integrations */}
        <section>
          <SectionHeader
            title="Integrations"
            description="Connect Lume to the tools your team already uses."
          />
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {INTEGRATIONS.map((it) => (
              <Card
                key={it.name}
                className="flex flex-col gap-3 p-4 transition hover:shadow-md"
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`grid h-9 w-9 place-items-center rounded-md bg-gradient-to-br ${it.color} text-white shadow-sm`}
                  >
                    <Webhook className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">{it.name}</span>
                      {it.connected && (
                        <Badge
                          variant="outline"
                          className="bg-emerald-500/10 text-[10px] text-emerald-700"
                        >
                          <Check className="mr-0.5 h-2.5 w-2.5" />
                          connected
                        </Badge>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
                      {it.description}
                    </p>
                  </div>
                </div>
                <div className="mt-auto">
                  <Button
                    size="sm"
                    variant={it.connected ? "outline" : "default"}
                    className="w-full"
                  >
                    {it.connected ? "Configure" : "Connect"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* API keys */}
        <section>
          <SectionHeader
            title="API & webhooks"
            description="Use Lume programmatically from your stack."
          />
          <Card className="p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <Field label="Live API key" hint="Used in production">
                <div className="flex items-center gap-2">
                  <Input
                    readOnly
                    value="lume_live_sk_4f8c••••••••••••3a9b"
                    className="font-mono text-xs"
                  />
                  <Button size="sm" variant="outline">
                    Reveal
                  </Button>
                </div>
              </Field>
              <Field label="Webhook endpoint" hint="Lume will POST events here">
                <Input
                  defaultValue="https://api.acme.cloud/webhooks/lume"
                  className="font-mono text-xs"
                />
              </Field>
              <Field
                label="Default model"
                hint="Sonnet 4.6 is the recommended balance"
              >
                <Select defaultValue="sonnet-46">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="opus-47">
                      Opus 4.7 — highest quality
                    </SelectItem>
                    <SelectItem value="sonnet-46">
                      Sonnet 4.6 — balanced (recommended)
                    </SelectItem>
                    <SelectItem value="haiku-45">
                      Haiku 4.5 — fastest, cheapest
                    </SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field
                label="Region"
                hint="Where prompts and embeddings are processed"
              >
                <Select defaultValue="eu">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="eu">EU (Ireland)</SelectItem>
                    <SelectItem value="us">US (Oregon)</SelectItem>
                    <SelectItem value="apac">APAC (Tokyo)</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
            </div>
          </Card>
        </section>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button variant="ghost">Discard</Button>
          <Button className="bg-gradient-to-br from-orange-500 to-rose-500 text-white hover:from-orange-500/90 hover:to-rose-500/90">
            Save changes
          </Button>
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-3">
      <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
      <p className="text-xs text-muted-foreground">{description}</p>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="text-xs font-medium">{label}</Label>
      <div className="mt-2">{children}</div>
      {hint && (
        <p className="mt-1.5 text-[11px] text-muted-foreground">{hint}</p>
      )}
    </div>
  );
}

function ToggleRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-lg border bg-muted/30 p-3">
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{label}</div>
        <div className="mt-0.5 text-[11px] text-muted-foreground">{hint}</div>
      </div>
      <Switch checked={checked} onCheckedChange={onChange} />
    </div>
  );
}

function RuleRow({
  icon: Icon,
  title,
  description,
  target,
  priority,
}: {
  icon: typeof AlertCircle;
  title: string;
  description: string;
  target: string;
  priority: "high" | "medium" | "low";
}) {
  const priorityStyle = {
    high: "bg-rose-500/10 text-rose-700 border-rose-500/20",
    medium: "bg-amber-500/10 text-amber-700 border-amber-500/20",
    low: "bg-zinc-500/10 text-zinc-700 border-zinc-500/20",
  }[priority];
  return (
    <div className="flex items-center gap-4 border-b px-5 py-3 last:border-b-0">
      <div className="grid h-8 w-8 place-items-center rounded-md border bg-background">
        <Icon className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">{title}</span>
          <Badge variant="outline" className={`${priorityStyle} text-[10px]`}>
            {priority}
          </Badge>
        </div>
        <div className="text-[11px] text-muted-foreground">{description}</div>
      </div>
      <span className="hidden font-mono text-[11px] text-muted-foreground md:inline">
        → {target}
      </span>
      <Switch defaultChecked />
    </div>
  );
}
