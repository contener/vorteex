"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye, ArrowRight, Trash2, MoreVertical } from "lucide-react";
import { getQuotes, convertQuoteToInvoice, deleteQuote, QuoteStatus } from "@/lib/data/quotesStore";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function QuotesListPage() {
  const [activeStatus, setActiveStatus] = useState<QuoteStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const quotes = getQuotes(activeStatus, searchQuery);

  const filterTabs: { key: QuoteStatus | "all"; label: string }[] = [
    { key: "all", label: "Tous" },
    { key: "draft", label: "Brouillon" },
    { key: "sent", label: "Envoyé" },
    { key: "accepted", label: "Accepté" },
    { key: "converted", label: "Converti" },
    { key: "rejected", label: "Refusé" },
  ];

  const handleConvert = (quoteId: string, quoteNumber: string) => {
    if (confirm(`Convertir le devis ${quoteNumber} en facture réelle ?`)) {
      const inv = convertQuoteToInvoice(quoteId);
      if (inv) {
        alert(`Facture ${inv.invoiceNumber} créée avec succès !`);
        refresh();
      }
    }
  };

  const handleDelete = (id: string, number: string) => {
    if (confirm(`Voulez-vous supprimer le devis ${number} ?`)) {
      deleteQuote(id);
      refresh();
    }
  };

  const getStatusBadge = (status: QuoteStatus) => {
    switch (status) {
      case "accepted":
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Accepté</span>;
      case "sent":
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-200">Envoyé</span>;
      case "converted":
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-purple-50 text-purple-700 border border-purple-200">Converti en facture</span>;
      case "rejected":
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-rose-50 text-rose-700 border border-rose-200">Refusé</span>;
      default:
        return <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-600 border border-slate-200">Brouillon</span>;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Devis
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Créez des propositions commerciales et convertissez-les en factures en 1 clic.
          </p>
        </div>

        <Link
          href="/quotes/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Nouveau devis</span>
        </Link>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {filterTabs.map((tab) => {
              const isActive = activeStatus === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveStatus(tab.key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    isActive
                      ? "bg-blue-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par client, n° devis..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
      </div>

      {/* Quotes Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-6">N° Devis</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Date d&apos;émission</th>
                <th className="py-3.5 px-6">Valide jusqu&apos;au</th>
                <th className="py-3.5 px-6">Montant Total</th>
                <th className="py-3.5 px-6">Statut</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {quotes.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Aucun devis trouvé.
                  </td>
                </tr>
              ) : (
                quotes.map((q) => (
                  <tr key={q.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <Link
                        href={`/quotes/${q.id}`}
                        className="font-bold text-blue-600 hover:underline"
                      >
                        {q.quoteNumber}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-semibold">{q.clientName}</td>
                    <td className="py-4 px-6 text-slate-500">{formatDate(q.issueDate)}</td>
                    <td className="py-4 px-6 text-slate-500">{formatDate(q.validUntil)}</td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {formatCurrency(q.totalAmount)}
                    </td>
                    <td className="py-4 px-6">{getStatusBadge(q.status)}</td>
                    <td className="py-4 px-6 text-right relative">
                      <div className="inline-block text-left">
                        <button
                          onClick={() => setOpenDropdownId(openDropdownId === q.id ? null : q.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {openDropdownId === q.id && (
                          <div className="absolute right-6 mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1 text-left space-y-0.5">
                            <Link
                              href={`/quotes/${q.id}`}
                              className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-600" />
                              <span>Voir le détail</span>
                            </Link>

                            {q.status !== "converted" && (
                              <button
                                onClick={() => handleConvert(q.id, q.quoteNumber)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-purple-700 hover:bg-purple-50 font-semibold"
                              >
                                <ArrowRight className="w-3.5 h-3.5 text-purple-600" />
                                <span>Convertir en Facture</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(q.id, q.quoteNumber)}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs text-rose-600 hover:bg-rose-50 font-medium"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-rose-600" />
                              <span>Supprimer</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
