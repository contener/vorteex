import React from "react";
import { TrendingUp, TrendingDown, FileText, Wallet, CheckCircle2, Clock } from "lucide-react";
import { cn, formatCurrency } from "@/lib/utils";

interface StatCardProps {
  id: "total_invoices" | "total_billed" | "total_paid" | "pending";
  title: string;
  value: number;
  isCurrency?: boolean;
  trend: number;
  trendText?: string;
}

export function StatCard({
  id,
  title,
  value,
  isCurrency = false,
  trend,
  trendText = "ce mois",
}: StatCardProps) {
  const isPositive = trend >= 0;

  const cardConfig = {
    total_invoices: {
      icon: FileText,
      iconBg: "bg-blue-50 text-blue-600",
      strokeColor: "#2563EB",
      svgPath: "M 0,25 Q 15,10 30,22 T 60,15 T 90,8",
    },
    total_billed: {
      icon: Wallet,
      iconBg: "bg-emerald-50 text-emerald-600",
      strokeColor: "#16A34A",
      svgPath: "M 0,28 Q 15,20 30,22 T 60,10 T 90,5",
    },
    total_paid: {
      icon: CheckCircle2,
      iconBg: "bg-purple-50 text-purple-600",
      strokeColor: "#9333EA",
      svgPath: "M 0,30 Q 15,25 30,18 T 60,12 T 90,8",
    },
    pending: {
      icon: Clock,
      iconBg: "bg-amber-50 text-amber-600",
      strokeColor: "#EA580C",
      svgPath: "M 0,10 Q 15,18 30,12 T 60,25 T 90,20",
    },
  };

  const config = cardConfig[id] || cardConfig.total_invoices;
  const Icon = config.icon;

  const formattedValue = isCurrency ? formatCurrency(value) : value.toString();

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden flex flex-col justify-between">
      {/* Top row: Icon & Title */}
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("p-2.5 rounded-xl shrink-0", config.iconBg)}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
          {title}
        </span>
      </div>

      {/* Middle row: Big Value & Sparkline */}
      <div className="flex items-end justify-between gap-2 mt-1">
        <div>
          <div className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            {formattedValue}
          </div>
          {/* Trend Indicator */}
          <div className="flex items-center gap-1 mt-2 text-xs font-semibold">
            {isPositive ? (
              <span className="flex items-center text-emerald-600 gap-0.5">
                <TrendingUp className="w-3.5 h-3.5" />
                +{trend}%
              </span>
            ) : (
              <span className="flex items-center text-rose-600 gap-0.5">
                <TrendingDown className="w-3.5 h-3.5" />
                {trend}%
              </span>
            )}
            <span className="text-slate-400 font-normal">{trendText}</span>
          </div>
        </div>

        {/* Mini SVG Sparkline Chart */}
        <div className="w-20 h-10 shrink-0 opacity-85">
          <svg viewBox="0 0 90 35" className="w-full h-full overflow-visible">
            <path
              d={config.svgPath}
              fill="none"
              stroke={config.strokeColor}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
