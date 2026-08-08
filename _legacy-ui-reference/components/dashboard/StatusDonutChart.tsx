"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { StatusDistributionItem } from "@/lib/data/types";

interface StatusDonutChartProps {
  data: StatusDistributionItem[];
  totalCount: number;
}

export function StatusDonutChart({ data, totalCount }: StatusDonutChartProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload as StatusDistributionItem;
      return (
        <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg shadow-xl text-xs font-medium border border-slate-700">
          <span>{item.label}: </span>
          <span className="font-bold">{item.count}</span> ({item.percentage}%)
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col justify-between h-full">
      {/* Title */}
      <h3 className="text-base font-bold text-slate-900 tracking-tight mb-2">
        Factures par statut
      </h3>

      {/* Donut Chart & Legend layout */}
      <div className="flex flex-col sm:flex-row items-center gap-6 my-auto py-2">
        {/* Donut graphic */}
        <div className="w-44 h-44 shrink-0 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={4}
                dataKey="count"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend List */}
        <div className="flex-1 space-y-2.5 w-full">
          {data.map((item) => (
            <div
              key={item.status}
              className="flex items-center justify-between text-xs font-medium text-slate-600"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-sm shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.label}</span>
              </div>
              <div className="font-semibold text-slate-800">
                {item.count} <span className="text-slate-400 font-normal">({item.percentage}%)</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Total Footer */}
      <div className="pt-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
        Total: <span className="text-slate-900 font-bold">{totalCount} factures</span>
      </div>
    </div>
  );
}
