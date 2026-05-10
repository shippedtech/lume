"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { RESPONSE_TIME_CHART } from "@/lib/tickets";

export function ResponseTimeChart() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart
        data={RESPONSE_TIME_CHART}
        margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
      >
        <defs>
          <linearGradient id="before-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(212 212 216)" stopOpacity="0.6" />
            <stop offset="100%" stopColor="rgb(212 212 216)" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="after-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(249 115 22)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="rgb(249 115 22)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgb(0 0 0 / 0.06)"
          vertical={false}
        />
        <XAxis
          dataKey="hour"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "rgb(115 115 115)", fontSize: 11 }}
          tickFormatter={(v) => `${v}:00`}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "rgb(115 115 115)", fontSize: 11 }}
          tickFormatter={(v) =>
            v >= 60 ? `${Math.round(v / 60)}m` : `${v}s`
          }
        />
        <Tooltip
          contentStyle={{
            background: "white",
            border: "1px solid rgb(0 0 0 / 0.08)",
            borderRadius: 10,
            fontSize: 12,
            boxShadow: "0 8px 24px -12px rgb(0 0 0 / 0.18)",
          }}
          formatter={(value, name) => {
            const v = typeof value === "number" ? value : Number(value) || 0;
            return [
              v >= 60 ? `${Math.round(v / 60)}m ${v % 60}s` : `${v}s`,
              name === "before" ? "Before Lume" : "With Lume",
            ] as [string, string];
          }}
          labelFormatter={(l) => `${l}:00`}
        />
        <Area
          type="monotone"
          dataKey="before"
          stroke="rgb(115 115 115)"
          strokeWidth={1.5}
          fill="url(#before-grad)"
          strokeDasharray="4 3"
          name="before"
        />
        <Area
          type="monotone"
          dataKey="after"
          stroke="rgb(249 115 22)"
          strokeWidth={2}
          fill="url(#after-grad)"
          name="after"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
