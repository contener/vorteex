import React from "react";
import { cn } from "@/lib/utils";
import { InvoiceStatus } from "@/lib/data/types";

interface BadgeProps {
  status: InvoiceStatus;
  className?: string;
}

export function InvoiceStatusBadge({ status, className }: BadgeProps) {
  const config: Record<InvoiceStatus, { label: string; bg: string }> = {
    paid: {
      label: "Payée",
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    },
    sent: {
      label: "Envoyée",
      bg: "bg-blue-50 text-blue-700 border-blue-200/60",
    },
    draft: {
      label: "Brouillon",
      bg: "bg-slate-100 text-slate-600 border-slate-200",
    },
    overdue: {
      label: "En retard",
      bg: "bg-rose-50 text-rose-700 border-rose-200/60",
    },
    cancelled: {
      label: "Annulée",
      bg: "bg-amber-50 text-amber-700 border-amber-200/60",
    },
  };

  const item = config[status] || config.draft;

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center px-2.5 py-1 text-xs font-semibold rounded-full border transition-colors",
        item.bg,
        className
      )}
    >
      {item.label}
    </span>
  );
}
