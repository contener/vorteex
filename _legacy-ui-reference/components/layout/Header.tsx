"use client";

import React from "react";
import { Menu, Search, Plus, Bell } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface HeaderProps {
  onOpenMobileMenu?: () => void;
}

export function Header({ onOpenMobileMenu }: HeaderProps) {
  const pathname = usePathname();

  const getTitleFromPath = (path: string) => {
    if (path.startsWith("/invoices/new")) return "Créer une facture";
    if (path.startsWith("/invoices/") && path.endsWith("/edit")) return "Modifier la facture";
    if (path.startsWith("/invoices/")) return "Détail de la facture";
    if (path.startsWith("/invoices")) return "Factures";

    if (path.startsWith("/quotes/new")) return "Créer un devis";
    if (path.startsWith("/quotes/")) return "Détail du devis";
    if (path.startsWith("/quotes")) return "Devis";

    if (path.startsWith("/clients")) return "Clients";
    if (path.startsWith("/payments")) return "Paiements";
    if (path.startsWith("/products")) return "Produits & Services";
    if (path.startsWith("/expenses")) return "Dépenses";
    if (path.startsWith("/reports")) return "Rapports & Analyses";

    if (path.startsWith("/settings/company")) return "Paramètres - Mon entreprise";
    if (path.startsWith("/settings/users")) return "Paramètres - Utilisateurs";
    if (path.startsWith("/settings/subscription")) return "Paramètres - Abonnement";
    if (path.startsWith("/settings/integrations")) return "Paramètres - Intégrations";
    if (path.startsWith("/settings")) return "Paramètres";

    return "Tableau de bord";
  };

  const title = getTitleFromPath(pathname);

  return (
    <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
      {/* Left: Mobile Toggle & Dynamic Page Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
          aria-label="Ouvrir le menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          {title}
        </h1>
      </div>

      {/* Right: Search, Quick Add, Notifications, User Profile */}
      <div className="flex items-center gap-3 md:gap-4">
        {/* Search Bar */}
        <div className="relative hidden sm:flex items-center">
          <Search className="w-4 h-4 absolute left-3 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Rechercher..."
            className="w-48 lg:w-64 pl-9 pr-14 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
          <kbd className="absolute right-2.5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded-md shadow-2xs">
            Ctrl K
          </kbd>
        </div>

        {/* Quick Add Button */}
        <Link
          href="/invoices/new"
          className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-600/30 transition-all active:scale-95"
          title="Créer une nouvelle facture"
        >
          <Plus className="w-5 h-5" />
        </Link>

        {/* Notifications Button */}
        <button className="relative p-2.5 text-slate-600 hover:bg-slate-100 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
            2
          </span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="flex flex-col text-right hidden lg:block">
            <span className="text-xs font-semibold text-slate-900 leading-tight">
              John Doe
            </span>
            <span className="text-[11px] text-slate-500 font-medium leading-tight">
              Admin
            </span>
          </div>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-2 ring-blue-100 shadow-sm">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
