"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { LumeWordmark } from "./lume-logo";
import {
  BookOpen,
  Inbox,
  LayoutDashboard,
  Settings as SettingsIcon,
  Sparkles,
  Webhook,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/inbox", label: "Inbox", icon: Inbox, badge: "3" },
  { href: "/knowledge", label: "Knowledge Base", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: SettingsIcon },
];

const INTEGRATIONS = [
  { label: "Intercom", icon: Webhook, status: "connected" },
  { label: "Slack", icon: Webhook, status: "connected" },
  { label: "Zendesk", icon: Webhook, status: "available" },
];

export function AppSidebar() {
  const pathname = usePathname();
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="px-3 pt-4 pb-2">
        <Link href="/dashboard">
          <LumeWordmark />
        </Link>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.map((item) => {
                const active = pathname?.startsWith(item.href) ?? false;
                const Icon = item.icon;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      isActive={active}
                      render={
                        <Link href={item.href}>
                          <Icon />
                          <span>{item.label}</span>
                        </Link>
                      }
                    />
                    {item.badge ? (
                      <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Integrations</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {INTEGRATIONS.map((it) => (
                <SidebarMenuItem key={it.label}>
                  <SidebarMenuButton>
                    <it.icon />
                    <span>{it.label}</span>
                    <span
                      className={
                        it.status === "connected"
                          ? "ml-auto inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_6px] shadow-emerald-400"
                          : "ml-auto text-[10px] uppercase tracking-wider text-muted-foreground"
                      }
                    >
                      {it.status === "connected" ? "" : "add"}
                    </span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-3">
        <div className="rounded-lg border bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-rose-500/10 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-orange-500" />
            <span>Pro plan</span>
            <span className="ml-auto rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-600">
              <Zap className="mr-0.5 inline h-2.5 w-2.5" />
              live
            </span>
          </div>
          <p className="mt-1 text-[11px] leading-snug text-muted-foreground">
            12,400 / 50,000 tickets handled this month
          </p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-[24%] rounded-full bg-gradient-to-r from-orange-500 to-rose-500" />
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
