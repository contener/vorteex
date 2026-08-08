"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Eye, Edit, Trash2, CheckCircle2, MoreVertical } from "lucide-react";
import { InvoiceStatusBadge } from "@/components/ui/Badge";
import { getInvoices, updateInvoiceStatus, deleteInvoice } from "@/lib/data/invoicesStore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { InvoiceStatus } from "@/lib/data/types";

export default function InvoicesListPage() {
  const [activeStatus, setActiveStatus] = useState<InvoiceStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const invoices = getInvoices(activeStatus, searchQuery);

  const filterTabs: { key: InvoiceStatus | "all"; label: string; count?: number }[] = [
    { key: "all", label: "Toutes" },
    { key: "draft", label: "Brouillon" },
    { key: "sent", label: "Envoyée" },
    { key: "paid", label: "Payée" },
    { key: "overdue", label: "En retard" },
    { key: "cancelled", label: "Annulée" },
  ];

  const handleStatusChange = (id: string, newStatus: InvoiceStatus) => {
    updateInvoiceStatus(id, newStatus);
    setOpenDropdownId(null);
    refresh();
  };

  const handleDelete = (id: string, number: string) => {
    if (confirm(`Voulez-vous vraiment supprimer la facture ${number} ?`)) {
      deleteInvoice(id);
      setOpenDropdownId(null);
      refresh();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Factures
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Gérez et suivez l&apos;ensemble de vos factures clients.
          </p>
        </div>

        <Link
          href="/invoices/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Nouvelle facture</span>
        </Link>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Status Tabs */}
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

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher par client, n°..."
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>
      </div>

      {/* Invoices Data Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-6">N° Facture</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Date d&apos;émission</th>
                <th className="py-3.5 px-6">Date d&apos;échéance</th>
                <th className="py-3.5 px-6">Montant Total</th>
                <th className="py-3.5 px-6">Statut</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {invoices.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Aucune facture trouvée.
                  </td>
                </tr>
              ) : (
                invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6">
                      <Link
                        href={`/invoices/${inv.id}`}
                        className="font-bold text-blue-600 hover:underline"
                      >
                        {inv.invoiceNumber}
                      </Link>
                    </td>
                    <td className="py-4 px-6 text-slate-900 font-semibold">
                      {inv.clientName}
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {formatDate(inv.issueDate)}
                    </td>
                    <td className="py-4 px-6 text-slate-500">
                      {formatDate(inv.dueDate)}
                    </td>
                    <td className="py-4 px-6 font-bold text-slate-900">
                      {formatCurrency(inv.totalAmount)}
                    </td>
                    <td className="py-4 px-6">
                      <InvoiceStatusBadge status={inv.status} />
                    </td>
                    <td className="py-4 px-6 text-right relative">
                      <div className="inline-block text-left">
                        <button
                          onClick={() =>
                            setOpenDropdownId(openDropdownId === inv.id ? null : inv.id)
                          }
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>

                        {/* Dropdown Menu */}
                        {openDropdownId === inv.id && (
                          <div className="absolute right-6 mt-1 w-44 bg-white border border-slate-200 rounded-xl shadow-xl z-20 py-1 text-left space-y-0.5">
                            <Link
                              href={`/invoices/${inv.id}`}
                              className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium"
                            >
                              <Eye className="w-3.5 h-3.5 text-blue-600" />
                              <span>Voir le détail</span>
                            </Link>

                            <Link
                              href={`/invoices/${inv.id}/edit`}
                              className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:bg-slate-50 font-medium"
                            >
                              <Edit className="w-3.5 h-3.5 text-slate-500" />
                              <span>Modifier</span>
                            </Link>

                            {inv.status !== "paid" && (
                              <button
                                onClick={() => handleStatusChange(inv.id, "paid")}
                                className="w-full flex items-center gap-2 px-3 py-2 text-xs text-emerald-700 hover:bg-emerald-50 font-medium"
                              >
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Marquer payée</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleDelete(inv.id, inv.invoiceNumber)}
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
