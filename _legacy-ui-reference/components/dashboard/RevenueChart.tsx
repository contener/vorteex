"use client";

import React, { useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { RevenueDataPoint } from "@/lib/data/types";
import { formatCurrency } from "@/lib/utils";

interface RevenueChartProps {
  data: RevenueDataPoint[];
}

export function RevenueChart({ data }: RevenueChartProps) {
  const [timeframe, setTimeframe] = useState("6 derniers mois");

  const formatYAxis = (value: number) => {
    if (value === 0) return "0 FCFA";
    return `${value / 1000000}M FCFA`;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900 text-white p-3 rounded-xl shadow-xl text-xs space-y-1.5 border border-slate-700">
          <p className="font-semibold text-slate-300 border-b border-slate-700 pb-1">{label}</p>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <span className="text-slate-400">Montant Facturé:</span>
            <span className="font-bold">{formatCurrency((payload[0]?.value as number) || 0)}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="text-slate-400">Montant Payé:</span>
            <span className="font-bold">{formatCurrency((payload[1]?.value as number) || 0)}</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Aperçu des revenus
        </h3>

        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          {/* Legend Items */}
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-full bg-blue-600 inline-block" />
            <span className="text-slate-600">Montant Facturé</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-1.5 rounded-full bg-emerald-500 inline-block" />
            <span className="text-slate-600">Montant Payé</span>
          </div>

          {/* Timeframe Dropdown */}
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          >
            <option value="6 derniers mois">6 derniers mois</option>
            <option value="Cette année">Cette année</option>
            <option value="3 derniers mois">3 derniers mois</option>
          </select>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorBilled" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorPaid" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={formatYAxis}
              tick={{ fill: "#64748B", fontSize: 12 }}
              domain={[0, 10000000]}
            />

            <Tooltip content={<CustomTooltip />} />

            <Area
              type="monotone"
              dataKey="billed"
              stroke="#2563EB"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorBilled)"
              name="Montant Facturé"
            />

            <Area
              type="monotone"
              dataKey="paid"
              stroke="#10B981"
              strokeWidth={3}
              fillOpacity={1}
              fill="url(#colorPaid)"
              name="Montant Payé"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
