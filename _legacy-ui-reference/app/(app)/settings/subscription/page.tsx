"use client";

import React from "react";
import { Sparkles, Check } from "lucide-react";

export default function SubscriptionSettingsPage() {
  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      <div>
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          Abonnement & Plan
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Gérez votre formule SaaS et votre niveau d&apos;accès.
        </p>
      </div>

      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-8 rounded-2xl border border-indigo-500/20 shadow-xl space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs font-bold border border-blue-400/30">
              <Sparkles className="w-3.5 h-3.5 fill-blue-300" />
              <span>PLAN PRO ILLIMITÉ</span>
            </div>
            <h3 className="text-2xl font-black tracking-tight text-white pt-2">
              Accès Complet (MVP Gratuit)
            </h3>
            <p className="text-xs text-slate-300">
              Vous bénéficiez de toutes les fonctionnalités premium sans aucune restriction.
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
            <span>Gestion des clients illimitée</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Génération de PDF instantanée</span>
          </div>
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Support bilingue (FR / EN) & FCFA</span>
          </div>
        </div>
      </div>
    </div>
  );
}
