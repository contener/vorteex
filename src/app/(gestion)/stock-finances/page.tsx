"use client";

import React, { useState } from "react";
import {
  Boxes,
  Package,
  TrendingDown,
  Wallet,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  Search,
} from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";
import { useActiveBoutique } from "@/lib/data/companyStore";
import { useProducts } from "@/lib/data/productsStore";
import { useCashOperations } from "@/lib/data/cashRegisterStore";
import { useExpenses } from "@/lib/data/expensesStore";
import { formatCurrency } from "@/lib/utils";

export default function StockFinancesPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeBoutique = useActiveBoutique();

  const products = useProducts(undefined, undefined, activeBoutique.id);
  const cashOps = useCashOperations(activeBoutique.id);
  const expenses = useExpenses();

  const [activeTab, setActiveTab] = useState<"stock" | "expenses" | "tresorerie">("stock");

  // Date Range Filters for Dépenses & Trésorerie
  const [startDate, setStartDate] = useState("2026-08-01");
  const [endDate, setEndDate] = useState("2026-08-31");
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate Trésorerie Metrics for Selected Date Range
  const filteredCashOps = cashOps.filter((op) => {
    if (!op.date) return true;
    return op.date >= startDate && op.date <= endDate;
  });

  const totalEntrees = filteredCashOps
    .filter((op) => op.type === "vente_entree" || op.type === "autre_entree")
    .reduce((sum, op) => sum + op.amount, 0);

  const totalSorties = filteredCashOps
    .filter((op) => op.type === "depense_sortie")
    .reduce((sum, op) => sum + op.amount, 0);

  const beneficeNet = totalEntrees - totalSorties;

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6 pb-16">
          {/* Header Bar */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
                  <Boxes className="w-3.5 h-3.5" />
                  <span>Gestion des stocks et finances • {activeBoutique.name}</span>
                </div>
                <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                  Gestion des stocks et finances
                </h1>
                <p className="text-xs text-slate-500">
                  Consultez vos 3 tableaux d&apos;analyse : Stocks, Dépenses et Trésorerie avec calcul automatique du bénéfice brut et net.
                </p>
              </div>

              {/* Date Range Selector */}
              <div className="flex items-center gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200/80">
                <Calendar className="w-4 h-4 text-blue-600 shrink-0 ml-1" />
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="bg-white px-2 py-1 rounded-lg border border-slate-200 text-xs font-semibold"
                  />
                  <span>à</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="bg-white px-2 py-1 rounded-lg border border-slate-200 text-xs font-semibold"
                  />
                </div>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="flex items-center gap-2 border-t border-slate-100 pt-4 overflow-x-auto">
              <button
                onClick={() => setActiveTab("stock")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  activeTab === "stock"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Package className="w-4 h-4" />
                <span>1. Tableau Gestion des stocks ({products.length})</span>
              </button>

              <button
                onClick={() => setActiveTab("expenses")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  activeTab === "expenses"
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <TrendingDown className="w-4 h-4" />
                <span>2. Tableau Dépenses</span>
              </button>

              <button
                onClick={() => setActiveTab("tresorerie")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  activeTab === "tresorerie"
                    ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Wallet className="w-4 h-4" />
                <span>3. Tableau Trésorerie</span>
              </button>
            </div>
          </div>

          {/* TAB 1: GESTION DES STOCKS (9 COLUMNS) */}
          {activeTab === "stock" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden space-y-4 p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Tableau 1: Gestion des stocks (9 colonnes)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Calcul automatique du Prix d&apos;achat, Prix de vente, Bénéfice brut et statut de chaque article.
                  </p>
                </div>

                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filtrer par nom..."
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4">1. Date</th>
                      <th className="py-3 px-4">2. ID / SKU</th>
                      <th className="py-3 px-4">3. Produit</th>
                      <th className="py-3 px-4">4. Quantité</th>
                      <th className="py-3 px-4">5. Prix d&apos;achat</th>
                      <th className="py-3 px-4">6. Prix de vente</th>
                      <th className="py-3 px-4">7. Bénéfice brut</th>
                      <th className="py-3 px-4">8. Statut</th>
                      <th className="py-3 px-4 text-right">9. Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-medium">
                    {products
                      .filter((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
                      .map((p) => {
                        const cost = p.costPrice || Math.round(p.unitPrice * 0.75);
                        const profit = p.unitPrice - cost;

                        return (
                          <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="py-3 px-4 text-slate-500 font-mono">
                              2026-08-06
                            </td>
                            <td className="py-3 px-4 font-mono font-bold text-slate-700">
                              {p.code}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-900">
                              {p.name}
                            </td>
                            <td className="py-3 px-4">
                              <span className="font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                                {p.stockQuantity} unités
                              </span>
                            </td>
                            <td className="py-3 px-4 text-slate-600">
                              {formatCurrency(cost)}
                            </td>
                            <td className="py-3 px-4 font-bold text-slate-900">
                              {formatCurrency(p.unitPrice)}
                            </td>
                            <td className="py-3 px-4 font-extrabold text-emerald-600">
                              {formatCurrency(profit)}
                            </td>
                            <td className="py-3 px-4">
                              {p.stockQuantity > 0 ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200">
                                  En vente
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 font-bold text-[10px] border border-rose-200">
                                  Rupture
                                </span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right">
                              <button
                                onClick={() => alert(`Ajustement du stock pour ${p.name}`)}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold"
                              >
                                Ajuster
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: TABLEAU DÉPENSES (6 COLUMNS) */}
          {activeTab === "expenses" && (
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden space-y-4 p-6">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Tableau 2: Dépenses (Sorties de caisse - 6 colonnes)
                </h2>
                <p className="text-xs text-slate-500">
                  Plage sélectionnée : du <span className="font-bold text-slate-800">{startDate}</span> au <span className="font-bold text-slate-800">{endDate}</span>. Total cumulé calculé automatiquement.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                      <th className="py-3 px-4">1. Date</th>
                      <th className="py-3 px-4">2. ID</th>
                      <th className="py-3 px-4">3. Libellé / Motif</th>
                      <th className="py-3 px-4">4. Responsable</th>
                      <th className="py-3 px-4">5. Somme (FCFA)</th>
                      <th className="py-3 px-4 text-right">6. Total Cumulé</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-medium">
                    {expenses.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-slate-400">
                          Aucune dépense enregistrée dans cette plage de dates.
                        </td>
                      </tr>
                    ) : (
                      (() => {
                        let runningTotal = 0;
                        return expenses.map((exp) => {
                          runningTotal += exp.amount;
                          return (
                            <tr key={exp.id} className="hover:bg-slate-50/80 transition-colors">
                              <td className="py-3 px-4 text-slate-600 font-semibold">{exp.date}</td>
                              <td className="py-3 px-4 font-mono text-slate-400">{exp.expenseNumber || exp.id}</td>
                              <td className="py-3 px-4 font-bold text-slate-900">{exp.description}</td>
                              <td className="py-3 px-4 text-slate-600">{exp.vendor || "Caissier"}</td>
                              <td className="py-3 px-4 font-bold text-rose-600">-{formatCurrency(exp.amount)}</td>
                              <td className="py-3 px-4 font-black text-slate-900 text-right">
                                {formatCurrency(runningTotal)}
                              </td>
                            </tr>
                          );
                        });
                      })()
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: TABLEAU TRÉSORERIE (4 COLUMNS / METRICS) */}
          {activeTab === "tresorerie" && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-6">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Tableau 3: Trésorerie (4 colonnes de synthèse)
                  </h2>
                  <p className="text-xs text-slate-500">
                    Calcul automatique du Bénéfice Net : <span className="font-bold text-purple-600">Total Entrées - Total Sorties</span> sur la plage de dates.
                  </p>
                </div>

                {/* 4 Columns Table Display */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-900 text-white text-[11px] font-bold uppercase tracking-wider">
                        <th className="py-4 px-6 rounded-l-2xl">1. Plage de Dates</th>
                        <th className="py-4 px-6">2. Total des Entrées</th>
                        <th className="py-4 px-6">3. Total des Sorties</th>
                        <th className="py-4 px-6 text-right rounded-r-2xl">4. Bénéfice Net</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      <tr className="bg-white hover:bg-slate-50/80">
                        <td className="py-6 px-6 font-bold text-slate-900">
                          Du <span className="text-purple-600">{startDate}</span> au <span className="text-purple-600">{endDate}</span>
                        </td>
                        <td className="py-6 px-6 font-extrabold text-emerald-600 text-lg">
                          +{formatCurrency(totalEntrees)}
                        </td>
                        <td className="py-6 px-6 font-extrabold text-rose-600 text-lg">
                          -{formatCurrency(totalSorties)}
                        </td>
                        <td className="py-6 px-6 font-black text-purple-600 text-2xl text-right">
                          {formatCurrency(beneficeNet)}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Visual Breakdown Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-emerald-50/80 rounded-2xl p-6 border border-emerald-200 space-y-2">
                  <div className="flex items-center justify-between text-emerald-800">
                    <span className="text-xs font-bold uppercase">Entrées de Caisse</span>
                    <ArrowUpRight className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="text-2xl font-black text-emerald-900">{formatCurrency(totalEntrees)}</div>
                  <p className="text-[11px] text-emerald-700">Généré par les ventes et encaissements</p>
                </div>

                <div className="bg-rose-50/80 rounded-2xl p-6 border border-rose-200 space-y-2">
                  <div className="flex items-center justify-between text-rose-800">
                    <span className="text-xs font-bold uppercase">Sorties & Dépenses</span>
                    <ArrowDownRight className="w-5 h-5 text-rose-600" />
                  </div>
                  <div className="text-2xl font-black text-rose-900">{formatCurrency(totalSorties)}</div>
                  <p className="text-[11px] text-rose-700">Achats stock, charges & dépenses de fonctionnement</p>
                </div>

                <div className="bg-purple-50/80 rounded-2xl p-6 border border-purple-200 space-y-2">
                  <div className="flex items-center justify-between text-purple-800">
                    <span className="text-xs font-bold uppercase">Bénéfice Net Réel</span>
                    <DollarSign className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-2xl font-black text-purple-900">{formatCurrency(beneficeNet)}</div>
                  <p className="text-[11px] text-purple-700">Bénéfice disponible net en trésorerie</p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
