"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Users,
  FileCheck,
  CreditCard,
  Package,
  TrendingDown,
  BarChart3,
  Settings,
  Building,
  UserCheck,
  Sparkles,
  Globe,
  ChevronLeft,
  ChevronRight,
  Star,
  Rocket,
  Receipt,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ isOpenMobile = false, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const mainNav = [
    { name: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
    { name: "Factures", href: "/invoices", icon: FileText },
    { name: "Clients", href: "/clients", icon: Users },
    { name: "Devis", href: "/quotes", icon: FileCheck },
    { name: "Paiements", href: "/payments", icon: CreditCard },
    { name: "Produits & Services", href: "/products", icon: Package },
    { name: "Dépenses", href: "/expenses", icon: TrendingDown },
    { name: "Rapports", href: "/reports", icon: BarChart3 },
    { name: "Paramètres", href: "/settings", icon: Settings },
  ];

  const settingsNav = [
    { name: "Mon entreprise", href: "/settings/company", icon: Building },
    { name: "Utilisateurs", href: "/settings/users", icon: UserCheck },
    { name: "Abonnement", href: "/settings/subscription", icon: Sparkles },
    { name: "Intégrations", href: "/settings/integrations", icon: Globe },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B101D] text-slate-300 w-full select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/60">
        <Link href="/dashboard" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-transform">
            <Receipt className="w-6 h-6" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-lg text-white tracking-tight group-hover:text-blue-400 transition-colors">
                Facturo
              </span>
              <span className="text-[11px] text-slate-400 font-medium">
                SaaS de Facturation
              </span>
            </div>
          )}
        </Link>

        {/* Mobile Close Button */}
        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1 text-slate-400 hover:text-white rounded-lg"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Navigation Body */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6">
        {/* Main Nav Group */}
        <div className="space-y-1">
          {mainNav.map((item) => {
            const Icon = item.icon;
            // Check if active (supports subroutes like /invoices/new, /quotes/[id])
            const isActive =
              pathname === item.href ||
              (item.href === "/dashboard" && (pathname === "/" || pathname === "/dashboard")) ||
              (item.href !== "/dashboard" && item.href !== "/settings" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl font-medium text-sm transition-all duration-150 group",
                  isActive
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 font-semibold"
                    : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/50"
                )}
                title={isCollapsed ? item.name : undefined}
              >
                <Icon
                  className={cn(
                    "w-5 h-5 shrink-0 transition-colors",
                    isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"
                  )}
                />
                {!isCollapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </div>

        {/* Settings Group */}
        {!isCollapsed && (
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
              PARAMÈTRES
            </div>
            <div className="space-y-1">
              {settingsNav.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 group",
                      isActive
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/40"
                    )}
                  >
                    <Icon className="w-4 h-4 text-slate-400 group-hover:text-slate-200" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {/* Premium Upgrade Banner */}
        {!isCollapsed && (
          <div className="mt-8 p-4 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/20 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 w-24 h-24 bg-blue-500/10 rounded-full blur-xl pointer-events-none" />
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-blue-600/30 text-blue-400">
                <Star className="w-4 h-4 fill-blue-400" />
              </div>
              <h4 className="font-semibold text-sm text-white">Passez à Premium</h4>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Débloquez plus de fonctionnalités et développez votre business.
            </p>
            <button className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-medium text-xs flex items-center justify-center gap-2 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-blue-600/30">
              <Rocket className="w-3.5 h-3.5" />
              <span>Mettre à niveau</span>
            </button>
          </div>
        )}
      </div>

      {/* Footer & Toggle Collapse */}
      <div className="px-4 py-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
        {!isCollapsed && <span>© 2024 Facturo</span>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors ml-auto hidden md:block"
          title={isCollapsed ? "Déplier le menu" : "Replier le menu"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside
        className={cn(
          "hidden md:block sticky top-0 h-screen shrink-0 transition-all duration-300 z-30",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative w-72 max-w-[80vw] h-full shadow-2xl z-10">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}
