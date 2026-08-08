"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  SlidersHorizontal,
  BarChart2,
  User,
  Settings,
  Shield,
  HelpCircle,
  LayoutDashboard,
  ShoppingBag,
  Package,
  Wrench,
  ShoppingCart,
  Users,
  MessageSquare,
  Share2,
  TrendingUp,
  FileText,
  FileCheck,
  CreditCard,
  TrendingDown,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Star,
  Rocket,
  Receipt,
  X,
  BookOpen,
  Boxes,
  ClipboardList,
  Megaphone,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useActiveBoutique } from "@/lib/data/companyStore";

interface VorteexSidebarProps {
  mode?: "app" | "public_store";
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export function VorteexSidebar({
  isOpenMobile = false,
  onCloseMobile,
}: VorteexSidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isOptionsOpen, setIsOptionsOpen] = useState(true);

  // Persistent category state (Marketplace / Gestion / Votre compte)
  const [activeOptionsCategory, setActiveOptionsCategory] = useState<"marketplace" | "gestion" | "compte">("gestion");

  // Load saved category on initial mount & auto-detect path if applicable
  useEffect(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("vorteex_active_category");
      if (saved === "marketplace" || saved === "gestion" || saved === "compte") {
        setActiveOptionsCategory(saved);
      }
    }
  }, []);

  const handleSelectCategory = (cat: "marketplace" | "gestion" | "compte") => {
    setActiveOptionsCategory(cat);
    if (typeof window !== "undefined") {
      localStorage.setItem("vorteex_active_category", cat);
    }
  };

  const activeBoutique = useActiveBoutique();

  // Navigation Items
  const marketplaceNav = [
    { name: "Mes boutiques", href: "/admin", icon: ShoppingBag },
    { name: "Produits", href: "/products", icon: Package },
    { name: "Services", href: "/products", icon: Wrench },
    { name: "Commandes", href: "/prospects", icon: ShoppingCart },
    { name: "Prospects", href: "/prospects", icon: Users },
    { name: "Messages", href: "/prospects", icon: MessageSquare },
    { name: "Diffusions", href: "/marketing", icon: Megaphone },
    { name: "Statistiques", href: "/reports", icon: TrendingUp },
  ];

  const gestionNav = [
    { name: "Tableau de bord", href: "/dashboard", icon: LayoutDashboard },
    { name: "Clients", href: "/clients", icon: Users },
    { name: "Factures", href: "/invoices", icon: FileText },
    { name: "Devis", href: "/quotes", icon: FileCheck },
    { name: "Produits & Services", href: "/products", icon: Package },
    { name: "Cahier de caisse", href: "/cahier-de-caisse", icon: BookOpen },
    { name: "Paiements", href: "/payments", icon: CreditCard },
    { name: "Stock & Finances", href: "/stock-finances", icon: Boxes },
    { name: "Dépenses", href: "/expenses", icon: TrendingDown },
    { name: "Liste des opérations", href: "/operations", icon: ClipboardList },
    { name: "Marketing", href: "/marketing", icon: Share2 },
    { name: "Rapports", href: "/reports", icon: BarChart2 },
  ];

  const compteNav = [
    { name: "Mon profil", href: "/settings/users", icon: User },
    { name: "Paramètres boutique", href: "/settings/company", icon: Settings },
    { name: "Sécurité", href: "/settings/users", icon: Shield },
    { name: "Support", href: "/settings/integrations", icon: HelpCircle },
  ];

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#0B101D] text-slate-300 w-full select-none">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800/60">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30 group-hover:scale-105 transition-all duration-300">
            <Receipt className="w-6 h-6" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-white tracking-tight group-hover:text-blue-400 transition-colors">
                VORTEEX
              </span>
              <span className="text-[10px] text-slate-400 font-medium">
                Un seul outil, infinie possibilités
              </span>
            </div>
          )}
        </Link>

        {onCloseMobile && (
          <button
            onClick={onCloseMobile}
            className="md:hidden p-1 text-slate-400 hover:text-white rounded-lg transition-transform active:scale-95"
          >
            <X className="w-6 h-6" />
          </button>
        )}
      </div>

      {/* Navigation Body */}
      <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-4 scrollbar-thin scrollbar-thumb-slate-800">
        {/* ITEM 1: ACCUEIL */}
        <div>
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 group hover:scale-[1.02] active:scale-95",
              pathname === "/"
                ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                : "text-slate-300 hover:text-white hover:bg-slate-800/70"
            )}
          >
            <Home className="w-5 h-5 shrink-0 text-blue-400 group-hover:text-white transition-colors" />
            {!isCollapsed && (
              <div className="flex items-center justify-between flex-1 min-w-0">
                <span className="truncate">Accueil</span>
                <span className="text-[9px] font-extrabold bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full border border-blue-400/30">
                  Principale
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* ITEM 2: OPTIONS */}
        <div className="space-y-2">
          <button
            onClick={() => setIsOptionsOpen(!isOptionsOpen)}
            className={cn(
              "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-bold text-sm transition-all duration-200 group hover:scale-[1.02] active:scale-95",
              pathname !== "/"
                ? "bg-slate-800/80 text-white border border-slate-700/60 shadow-xs"
                : "text-slate-300 hover:text-white hover:bg-slate-800/50"
            )}
          >
            <div className="flex items-center gap-3.5">
              <SlidersHorizontal className="w-5 h-5 shrink-0 text-purple-400 group-hover:text-white transition-colors" />
              {!isCollapsed && <span>Options</span>}
            </div>
            {!isCollapsed && (
              <ChevronDown
                className={cn(
                  "w-4 h-4 text-slate-400 transition-transform duration-200",
                  isOptionsOpen && "rotate-180"
                )}
              />
            )}
          </button>

          {/* Sub-Options Container */}
          {isOptionsOpen && !isCollapsed && (
            <div className="pl-2 space-y-3 pt-1">
              {/* Category Selector Tabs */}
              <div className="grid grid-cols-3 gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => handleSelectCategory("marketplace")}
                  className={cn(
                    "py-1.5 px-1 rounded-lg text-[10px] font-bold tracking-tight transition-all duration-200 hover:scale-[1.03] active:scale-95",
                    activeOptionsCategory === "marketplace"
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  )}
                >
                  Marketplace
                </button>
                <button
                  onClick={() => handleSelectCategory("gestion")}
                  className={cn(
                    "py-1.5 px-1 rounded-lg text-[10px] font-bold tracking-tight transition-all duration-200 hover:scale-[1.03] active:scale-95",
                    activeOptionsCategory === "gestion"
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  )}
                >
                  Gestion
                </button>
                <button
                  onClick={() => handleSelectCategory("compte")}
                  className={cn(
                    "py-1.5 px-1 rounded-lg text-[10px] font-bold tracking-tight transition-all duration-200 hover:scale-[1.03] active:scale-95",
                    activeOptionsCategory === "compte"
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/50"
                  )}
                >
                  Votre compte
                </button>
              </div>

              {/* Sub-Links List based on Active Category */}
              <div className="space-y-1 pl-1 border-l-2 border-slate-800">
                {activeOptionsCategory === "marketplace" &&
                  marketplaceNav.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 group hover:translate-x-1 active:scale-95",
                          isActive
                            ? "bg-purple-600/30 text-purple-300 font-bold border border-purple-500/30 shadow-xs"
                            : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 group-hover:text-purple-400 transition-colors" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    );
                  })}

                {activeOptionsCategory === "gestion" &&
                  gestionNav.map((item) => {
                    const Icon = item.icon;
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/dashboard" && pathname.startsWith(item.href));
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 group hover:translate-x-1 active:scale-95",
                          isActive
                            ? "bg-blue-600/30 text-blue-300 font-bold border border-blue-500/30 shadow-xs"
                            : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 group-hover:text-blue-400 transition-colors" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    );
                  })}

                {activeOptionsCategory === "compte" &&
                  compteNav.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 group hover:translate-x-1 active:scale-95",
                          isActive
                            ? "bg-emerald-600/30 text-emerald-300 font-bold border border-emerald-500/30 shadow-xs"
                            : "text-slate-400 hover:text-white hover:bg-slate-800/60"
                        )}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0 group-hover:text-emerald-400 transition-colors" />
                        <span className="truncate">{item.name}</span>
                      </Link>
                    );
                  })}
              </div>
            </div>
          )}
        </div>

        {/* Premium Upgrade Card */}
        {!isCollapsed && (
          <div className="mt-6 p-4 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-slate-900 border border-indigo-500/20 shadow-xl relative overflow-hidden group hover:border-indigo-500/40 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 rounded-lg bg-blue-600/30 text-blue-400 group-hover:scale-110 transition-transform">
                <Star className="w-4 h-4 fill-blue-400" />
              </div>
              <h4 className="font-bold text-xs text-white">Passez à Premium</h4>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed mb-3">
              Débloquez toutes les fonctionnalités de {activeBoutique.name}.
            </p>
            <Link
              href="/settings/subscription"
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:from-blue-500 hover:to-indigo-500 transition-all shadow-md shadow-blue-600/30 hover:scale-[1.02] active:scale-95"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>Découvrir les offres</span>
            </Link>
          </div>
        )}
      </div>

      {/* Footer & Toggle Collapse */}
      <div className="px-4 py-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
        {!isCollapsed && <span>© 2024 Vorteex. Tous droits réservés.</span>}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-all ml-auto hidden md:block active:scale-95"
          title={isCollapsed ? "Déplier" : "Replier"}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside
        className={cn(
          "hidden md:block sticky top-0 h-screen shrink-0 transition-all duration-300 z-30",
          isCollapsed ? "w-20" : "w-64"
        )}
      >
        {sidebarContent}
      </aside>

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
