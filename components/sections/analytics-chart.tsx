"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { GlassCard } from "@/components/ui/glass-card";

export function AnalyticsChart({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <GlassCard className="h-80 p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-black text-white">Performance Index</h2>
        <span className="rounded-md bg-electric/15 px-2.5 py-1 text-xs font-black text-electric">Live model</span>
      </div>
      <ResponsiveContainer width="100%" height="82%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00ff88" stopOpacity={0.65} />
              <stop offset="95%" stopColor="#00cfff" stopOpacity={0.04} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
          <XAxis dataKey="name" stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
          <YAxis stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: "#0D1524", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, color: "white" }} />
          <Area type="monotone" dataKey="value" stroke="#00ff88" strokeWidth={3} fill="url(#chartGlow)" />
        </AreaChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}

export function CompactBars({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <GlassCard className="h-72 p-5">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
          <XAxis dataKey="name" stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
          <YAxis stroke="rgba(255,255,255,.45)" tickLine={false} axisLine={false} />
          <Tooltip contentStyle={{ background: "#0D1524", border: "1px solid rgba(255,255,255,.12)", borderRadius: 8, color: "white" }} />
          <Bar dataKey="value" fill="#00cfff" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
}
