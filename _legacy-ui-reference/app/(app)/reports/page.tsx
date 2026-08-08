"use client";

import React from "react";
import { Download, ArrowUpRight } from "lucide-react";
import { formatCurrency } from "@/lib/utils";
import { RevenueChart } from "@/components/dashboard/RevenueChart";
import { mockRevenueData } from "@/lib/data/mock/dashboard";

export default function ReportsPage() {
  const financialSummary = {
    totalBilled: 12745000,
    totalCollected: 8950000,
    vatCollected: 1611000,
    totalExpenses: 600000,
    netProfit: 8350000,
    overdueAmount: 3795000,
  };

  const handleExport = () => {
    alert("Exportation du rapport financier au format PDF / Excel en cours...");
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Rapports & Analyses Financières
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Aperçu global de votre santé financière, chiffre d&apos;affaires et taxes.
          </p>
        </div>

        <button
          onClick={handleExport}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md transition-all active:scale-95 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Exporter le rapport PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
            Chiffre d&apos;Affaires Encaissé (TTC)
          </span>
          <div className="text-2xl font-extrabold text-emerald-600">
            {formatCurrency(financialSummary.totalCollected)}
          </div>
          <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold">
            <ArrowUpRight className="w-4 h-4" />
            <span>+15% par rapport au trimestre dernier</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
            TVA Collectée à Reverser (18%)
          </span>
          <div className="text-2xl font-extrabold text-blue-600">
            {formatCurrency(financialSummary.vatCollected)}
          </div>
          <p className="text-xs text-slate-400">Calculée sur le sous-total encaissé</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
            Bénéfice Net Estimé
          </span>
          <div className="text-2xl font-extrabold text-slate-900">
            {formatCurrency(financialSummary.netProfit)}
          </div>
          <p className="text-xs text-slate-400">Encaissé moins dépenses globales</p>
        </div>
      </div>

      <RevenueChart data={mockRevenueData} />

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Synthèse Financière Annuelle
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-600">
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Total Facturé (Créances + Encaissé)</span>
              <span className="font-bold text-slate-900">{formatCurrency(financialSummary.totalBilled)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Total Encaissé (Paiements reçus)</span>
              <span className="font-bold text-emerald-600">{formatCurrency(financialSummary.totalCollected)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Factures en retard / En attente</span>
              <span className="font-bold text-rose-600">{formatCurrency(financialSummary.overdueAmount)}</span>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Total Dépenses Entreprise</span>
              <span className="font-bold text-rose-600">-{formatCurrency(financialSummary.totalExpenses)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Taux de conversion Devis vers Factures</span>
              <span className="font-bold text-blue-600">85 %</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-100 font-medium">
              <span>Délai moyen de paiement client</span>
              <span className="font-bold text-slate-900">14 jours</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
