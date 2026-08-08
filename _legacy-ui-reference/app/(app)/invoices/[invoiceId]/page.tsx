"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Edit,
  Trash2,
  Printer,
  ArrowLeft,
  CheckCircle2,
  Send,
} from "lucide-react";
import { getInvoiceById, updateInvoiceStatus, deleteInvoice } from "@/lib/data/invoicesStore";
import { InvoiceStatusBadge } from "@/components/ui/Badge";
import { formatCurrency, formatDate } from "@/lib/utils";
import { InvoiceStatus } from "@/lib/data/types";

export default function InvoiceDetailPage() {
  const params = useParams();
  const router = useRouter();
  const invoiceId = params?.invoiceId as string;

  const [invoice, setInvoice] = useState(() => getInvoiceById(invoiceId));
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  if (!invoice) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Facture introuvable</h2>
        <p className="text-xs text-slate-500">
          La facture recherchée n&apos;existe pas ou a été supprimée.
        </p>
        <Link
          href="/invoices"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour à la liste des factures</span>
        </Link>
      </div>
    );
  }

  const handleStatusChange = (newStatus: InvoiceStatus) => {
    const updated = updateInvoiceStatus(invoice.id, newStatus);
    if (updated) {
      setInvoice({ ...updated });
    }
  };

  const handleDeleteConfirm = () => {
    deleteInvoice(invoice.id);
    router.push("/invoices");
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <Link href="/invoices" className="hover:text-blue-600 transition-colors">
              Factures
            </Link>
            <span>/</span>
            <span className="text-slate-700">{invoice.invoiceNumber}</span>
          </div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
              Facture {invoice.invoiceNumber}
            </h2>
            <InvoiceStatusBadge status={invoice.status} />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Actions */}
          {invoice.status !== "paid" && (
            <button
              onClick={() => handleStatusChange("paid")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Marquer payée</span>
            </button>
          )}

          {invoice.status === "draft" && (
            <button
              onClick={() => handleStatusChange("sent")}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Marquer envoyée</span>
            </button>
          )}

          {/* Edit */}
          <Link
            href={`/invoices/${invoice.id}/edit`}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-2xs transition-all"
          >
            <Edit className="w-4 h-4 text-slate-500" />
            <span>Modifier</span>
          </Link>

          {/* Print */}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-2xs transition-all"
          >
            <Printer className="w-4 h-4 text-slate-500" />
            <span>Imprimer / PDF</span>
          </button>

          {/* Delete */}
          <button
            onClick={() => setIsDeleteModalOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition-all"
          >
            <Trash2 className="w-4 h-4" />
            <span>Supprimer</span>
          </button>
        </div>
      </div>

      {/* Main Formatted Letterhead Invoice Document */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-lg p-8 md:p-12 space-y-8 text-slate-800">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-lg shadow-md shadow-blue-600/30">
                V
              </div>
              <span className="font-extrabold text-blue-600 tracking-tight text-xl">
                VOTRE ENTREPRISE
              </span>
            </div>
            <div className="text-xs text-slate-500 font-medium leading-relaxed pt-2">
              <p className="font-bold text-slate-800">Entreprise Demo SARL</p>
              <p>Rue des Entreprises, Akwa</p>
              <p>Douala - Cameroun</p>
              <p>Tél : +237 6 11 22 33 44</p>
              <p>Email : contact@entreprise.com</p>
            </div>
          </div>

          <div className="text-left sm:text-right">
            <h1 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
              FACTURE
            </h1>
            <p className="text-sm font-bold text-blue-600 mt-1">
              {invoice.invoiceNumber}
            </p>
            <div className="text-xs text-slate-500 mt-3 space-y-1 font-medium">
              <p>
                Date d&apos;émission :{" "}
                <span className="font-semibold text-slate-800">
                  {formatDate(invoice.issueDate)}
                </span>
              </p>
              <p>
                Date d&apos;échéance :{" "}
                <span className="font-semibold text-slate-800">
                  {formatDate(invoice.dueDate)}
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Client Box */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
              Facturé à :
            </span>
            <p className="font-bold text-slate-900 text-base">{invoice.clientName}</p>
            <p className="text-slate-600 mt-0.5">{invoice.clientAddress}</p>
          </div>
          <div className="md:text-right space-y-1">
            <p className="text-slate-600">
              <span className="font-semibold">Téléphone :</span> {invoice.clientPhone || "-"}
            </p>
            <p className="text-slate-600">
              <span className="font-semibold">Email :</span> {invoice.clientEmail || "-"}
            </p>
            <p className="text-slate-600">
              <span className="font-semibold">Mode de paiement :</span>{" "}
              {invoice.paymentMethod || "Virement bancaire"}
            </p>
          </div>
        </div>

        {/* Line Items Table */}
        <div className="overflow-hidden rounded-xl border border-slate-200/80">
          <table className="w-full text-left text-xs">
            <thead className="bg-blue-600 text-white font-bold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">#</th>
                <th className="py-3 px-4">Désignation</th>
                <th className="py-3 px-4 text-center">Quantité</th>
                <th className="py-3 px-4 text-right">Prix Unitaire</th>
                <th className="py-3 px-4 text-right">TVA (18%)</th>
                <th className="py-3 px-4 text-right">Montant Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoice.lineItems.map((item, index) => (
                <tr key={item.id || index} className="hover:bg-slate-50/50">
                  <td className="py-3.5 px-4 font-semibold text-slate-400">
                    {index + 1}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    {item.description}
                  </td>
                  <td className="py-3.5 px-4 text-center font-medium">
                    {item.quantity}
                  </td>
                  <td className="py-3.5 px-4 text-right font-medium">
                    {formatCurrency(item.unitPrice)}
                  </td>
                  <td className="py-3.5 px-4 text-right text-slate-500 font-medium">
                    {formatCurrency(item.vatAmount || Math.round(item.lineTotal * 0.18))}
                  </td>
                  <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                    {formatCurrency(item.lineTotal + (item.vatAmount || Math.round(item.lineTotal * 0.18)))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Totals Box */}
        <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pt-4">
          <div className="sm:max-w-md text-xs text-slate-500 space-y-1">
            <p className="font-bold text-slate-700">Notes / Conditions de paiement :</p>
            <p className="whitespace-pre-line">{invoice.notes}</p>
          </div>

          <div className="w-full sm:w-72 space-y-2.5">
            <div className="flex justify-between text-xs text-slate-600 font-semibold px-2">
              <span>Sous-total HT</span>
              <span>{formatCurrency(invoice.subtotalAmount)}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-600 font-semibold px-2">
              <span>TVA (18%)</span>
              <span>{formatCurrency(invoice.vatAmount)}</span>
            </div>
            <div className="flex justify-between text-base font-extrabold bg-blue-600 text-white p-4 rounded-xl shadow-md">
              <span>TOTAL TTC</span>
              <span>{formatCurrency(invoice.totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Modal Confirmation */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-base font-bold text-slate-900">
              Confirmer la suppression
            </h3>
            <p className="text-xs text-slate-600">
              Voulez-vous vraiment supprimer la facture{" "}
              <strong className="text-slate-900">{invoice.invoiceNumber}</strong> ? Cette
              action est irréversible.
            </p>
            <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
              <button
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
              >
                Annuler
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/30"
              >
                Supprimer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
