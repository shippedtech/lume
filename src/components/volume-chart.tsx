"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { VOLUME_CHART_DATA } from "@/lib/tickets";

export function VolumeChart() {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart
        data={VOLUME_CHART_DATA}
        margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
        barCategoryGap={18}
      >
        <defs>
          <linearGradient id="ai-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(249 115 22)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="rgb(244 63 94)" stopOpacity="0.85" />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgb(0 0 0 / 0.06)"
          vertical={false}
        />
        <XAxis
          dataKey="day"
          tickLine={false}
          axisLine={false}
          tick={{ fill: "rgb(115 115 115)", fontSize: 11 }}
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "rgb(115 115 115)", fontSize: 11 }}
        />
        <Tooltip
          cursor={{ fill: "rgb(249 115 22 / 0.06)" }}
          contentStyle={{
            background: "white",
            border: "1px solid rgb(0 0 0 / 0.08)",
            borderRadius: 10,
            fontSize: 12,
            boxShadow: "0 8px 24px -12px rgb(0 0 0 / 0.18)",
          }}
        />
        <Bar
          dataKey="aiResolved"
          stackId="a"
          fill="url(#ai-grad)"
          radius={[0, 0, 0, 0]}
          name="AI resolved"
        />
        <Bar
          dataKey="human"
          stackId="a"
          fill="rgb(212 212 216)"
          radius={[0, 0, 0, 0]}
          name="Human"
        />
        <Bar
          dataKey="escalated"
          stackId="a"
          fill="rgb(244 63 94 / 0.4)"
          radius={[6, 6, 0, 0]}
          name="Escalated"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
