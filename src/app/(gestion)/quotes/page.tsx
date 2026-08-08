"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Eye, ArrowRight, Trash2, MoreVertical } from "lucide-react";
import { getQuotes, convertQuoteToInvoice, deleteQuote } from "@/lib/data/quotesStore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function QuotesListPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const quotes = getQuotes();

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

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        mode="app"
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Devis
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Créez des propositions commerciales et convertissez-les en factures en 1 clic.
              </p>
            </div>

            <Link
              href="/quotes/new"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30 transition-all shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau devis</span>
            </Link>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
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
                  {quotes.map((q) => (
                    <tr key={q.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-4 px-6 font-bold text-purple-600">
                        <Link href={`/quotes/${q.id}`}>{q.quoteNumber}</Link>
                      </td>
                      <td className="py-4 px-6 text-slate-900 font-semibold">{q.clientName}</td>
                      <td className="py-4 px-6 text-slate-500">{formatDate(q.issueDate)}</td>
                      <td className="py-4 px-6 text-slate-500">{formatDate(q.validUntil)}</td>
                      <td className="py-4 px-6 font-bold text-slate-900">{formatCurrency(q.totalAmount)}</td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700">
                          {q.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right relative">
                        <button
                          onClick={() => setOpenDropdownId(openDropdownId === q.id ? null : q.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        {openDropdownId === q.id && (
                          <div className="absolute right-6 mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1 text-left">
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
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
