"use client";

import React, { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function SubscriptionSettingsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        mode="app"
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6 pb-16">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Abonnement & Formules Vorteex
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Gérez votre formule SaaS et votre niveau d&apos;accès.
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-3xl border border-indigo-500/20 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
                  <Sparkles className="w-3.5 h-3.5 fill-blue-300" />
                  <span>PLAN PRO ILLIMITÉ</span>
                </div>
                <h2 className="text-2xl font-black tracking-tight text-white pt-2">
                  Accès Complet Vorteex
                </h2>
                <p className="text-xs text-slate-300">
                  Vous bénéficiez de toutes les fonctionnalités Marketplace et Gestion sans aucune restriction.
                </p>
              </div>

              <div className="text-right">
                <span className="text-3xl font-extrabold text-white">0 FCFA</span>
                <span className="text-xs text-slate-400 block">/ mois</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-800 text-xs text-slate-200">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Factures & Devis illimités</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Boutique Marketplace en ligne</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Synchronisation commandes en temps réel</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Support dédié & Devise FCFA</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
