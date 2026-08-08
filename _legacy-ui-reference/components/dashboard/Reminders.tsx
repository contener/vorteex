import React from "react";
import Link from "next/link";
import { AlertCircle, Clock, ArrowRight } from "lucide-react";
import { ReminderItem } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface RemindersProps {
  reminders: ReminderItem[];
}

export function Reminders({ reminders }: RemindersProps) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
      <h3 className="text-base font-bold text-slate-900 tracking-tight mb-4">
        Rappels
      </h3>

      <div className="space-y-3">
        {reminders.map((item) => {
          const isOverdue = item.type === "overdue";
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all group",
                isOverdue
                  ? "bg-rose-50/60 text-rose-700 hover:bg-rose-100/60"
                  : "bg-amber-50/60 text-amber-700 hover:bg-amber-100/60"
              )}
            >
              <div className="flex items-center gap-2.5">
                {isOverdue ? (
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                ) : (
                  <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>{item.text}</span>
              </div>
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
