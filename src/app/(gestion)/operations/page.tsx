"use client";

import React, { useState } from "react";
import {
  ClipboardList,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  CheckCircle2,
  Download,
} from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";
import { useActiveBoutique } from "@/lib/data/companyStore";
import { useCashOperations } from "@/lib/data/cashRegisterStore";
import { formatCurrency } from "@/lib/utils";

export default function OperationsListPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeBoutique = useActiveBoutique();
  const operations = useCashOperations(activeBoutique.id);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");

  const filteredOps = operations.filter((op) => {
    const matchesSearch =
      op.libelle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.responsable.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (op.productName && op.productName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === "all" || op.type === selectedType;
    return matchesSearch && matchesType;
  });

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
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold">
                <ClipboardList className="w-3.5 h-3.5" />
                <span>Journal Audit & Opérations • {activeBoutique.name}</span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Liste des opérations
              </h1>
              <p className="text-xs text-slate-500">
                Historique complet de toutes les opérations effectuées (Stocks, Dépenses, Ventes et Trésorerie).
              </p>
            </div>

            <button
              onClick={() => alert("Journal des opérations exporté au format CSV / Excel !")}
              className="px-4 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 shadow-2xs transition-all shrink-0"
            >
              <Download className="w-4 h-4 text-blue-600" />
              <span>Exporter le journal</span>
            </button>
          </div>

          {/* Search & Filter */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par ID, produit, motif ou responsable..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {[
                { id: "all", label: "Toutes les opérations" },
                { id: "vente_entree", label: "Ventes" },
                { id: "entree_stock", label: "Entrées Stock" },
                { id: "depense_sortie", label: "Dépenses" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedType === tab.id
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Operations Audit Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Code Opération</th>
                    <th className="py-3.5 px-4">Date</th>
                    <th className="py-3.5 px-4">Type & Catégorie</th>
                    <th className="py-3.5 px-4">Libellé / Description</th>
                    <th className="py-3.5 px-4">Responsable</th>
                    <th className="py-3.5 px-4 text-right">Montant</th>
                    <th className="py-3.5 px-4 text-center">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs font-medium">
                  {filteredOps.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-8 text-center text-slate-400">
                        Aucune opération trouvée.
                      </td>
                    </tr>
                  ) : (
                    filteredOps.map((op) => (
                      <tr key={op.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                          {op.id}
                        </td>

                        <td className="py-3.5 px-4 text-slate-600">
                          {op.date}
                        </td>

                        <td className="py-3.5 px-4">
                          {op.type === "vente_entree" && (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200 inline-flex items-center gap-1">
                              <ArrowUpRight className="w-3 h-3" /> Vente
                            </span>
                          )}
                          {op.type === "entree_stock" && (
                            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] border border-blue-200 inline-flex items-center gap-1">
                              <Package className="w-3 h-3" /> Stock
                            </span>
                          )}
                          {op.type === "depense_sortie" && (
                            <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold text-[10px] border border-rose-200 inline-flex items-center gap-1">
                              <ArrowDownRight className="w-3 h-3" /> Dépense
                            </span>
                          )}
                          {op.type === "autre_entree" && (
                            <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-bold text-[10px] border border-purple-200">
                              Autre Entrée
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{op.libelle}</div>
                          {op.productName && (
                            <div className="text-[10px] text-slate-400">
                              Article: {op.productName} (Qte: {op.quantity || 1})
                            </div>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-slate-600">
                          {op.responsable}
                        </td>

                        <td
                          className={`py-3.5 px-4 font-black text-right ${
                            op.type === "depense_sortie" ? "text-rose-600" : "text-emerald-600"
                          }`}
                        >
                          {op.type === "depense_sortie" ? "-" : "+"}
                          {formatCurrency(op.amount)}
                        </td>

                        <td className="py-3.5 px-4 text-center">
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            <span>Enregistré</span>
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
