import React from "react";
import Link from "next/link";
import { Plus, UserPlus, FilePlus, CreditCard, Receipt } from "lucide-react";
import { QuickActionItem } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface QuickActionsProps {
  actions: QuickActionItem[];
}

export function QuickActions({ actions }: QuickActionsProps) {
  const getIcon = (id: string) => {
    switch (id) {
      case "1":
        return Plus;
      case "2":
        return UserPlus;
      case "3":
        return FilePlus;
      case "4":
        return CreditCard;
      case "5":
        return Receipt;
      default:
        return Plus;
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
      <h3 className="text-base font-bold text-slate-900 tracking-tight mb-4">
        Actions rapides
      </h3>

      <div className="space-y-2">
        {actions.map((action) => {
          const Icon = getIcon(action.id);
          return (
            <Link
              key={action.id}
              href={action.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-medium transition-all group",
                action.primary
                  ? "bg-blue-50/80 text-blue-700 font-semibold hover:bg-blue-100/80"
                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <Icon
                className={cn(
                  "w-4 h-4 transition-transform group-hover:scale-110",
                  action.primary ? "text-blue-600" : "text-slate-400 group-hover:text-slate-600"
                )}
              />
              <span>{action.title}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
