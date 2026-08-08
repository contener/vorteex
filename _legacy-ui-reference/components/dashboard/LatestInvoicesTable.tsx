import React from "react";
import Link from "next/link";
import { MoreVertical } from "lucide-react";
import { Invoice } from "@/lib/data/types";
import { formatCurrency, formatDate } from "@/lib/utils";
import { InvoiceStatusBadge } from "@/components/ui/Badge";

interface LatestInvoicesTableProps {
  invoices: Invoice[];
}

export function LatestInvoicesTable({ invoices }: LatestInvoicesTableProps) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      {/* Header */}
      <div className="p-6 flex items-center justify-between border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-900 tracking-tight">
          Dernières factures
        </h3>
        <Link
          href="/invoices"
          className="text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors"
        >
          Voir toutes les factures
        </Link>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs font-medium text-slate-600">
          <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
            <tr>
              <th className="py-3.5 px-6">N° Facture</th>
              <th className="py-3.5 px-6">Client</th>
              <th className="py-3.5 px-6">Date</th>
              <th className="py-3.5 px-6">Échéance</th>
              <th className="py-3.5 px-6">Montant</th>
              <th className="py-3.5 px-6">Statut</th>
              <th className="py-3.5 px-4 text-right"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((inv) => (
              <tr
                key={inv.id}
                className="hover:bg-slate-50/60 transition-colors group"
              >
                <td className="py-4 px-6">
                  <Link
                    href={`/invoices/${inv.id}`}
                    className="font-semibold text-blue-600 hover:underline hover:text-blue-700"
                  >
                    {inv.invoiceNumber}
                  </Link>
                </td>
                <td className="py-4 px-6 text-slate-900 font-medium">
                  {inv.clientName}
                </td>
                <td className="py-4 px-6 text-slate-500">
                  {formatDate(inv.issueDate)}
                </td>
                <td className="py-4 px-6 text-slate-500">
                  {formatDate(inv.dueDate)}
                </td>
                <td className="py-4 px-6 font-semibold text-slate-900">
                  {formatCurrency(inv.totalAmount)}
                </td>
                <td className="py-4 px-6">
                  <InvoiceStatusBadge status={inv.status} />
                </td>
                <td className="py-4 px-4 text-right">
                  <button
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    title="Options"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
