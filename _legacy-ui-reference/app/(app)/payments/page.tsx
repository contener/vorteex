"use client";

import React, { useState } from "react";
import { Plus, Search, CreditCard, Trash2 } from "lucide-react";
import { getPayments, createPayment, deletePayment } from "@/lib/data/paymentsStore";
import { getInvoices } from "@/lib/data/invoicesStore";
import { formatCurrency, formatDate } from "@/lib/utils";

export default function PaymentsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const invoicesList = getInvoices();

  const [selectedInvoiceId, setSelectedInvoiceId] = useState(invoicesList[0]?.id || "");
  const [amount, setAmount] = useState<number>(invoicesList[0]?.totalAmount || 500000);
  const [paymentMethod, setPaymentMethod] = useState("Virement bancaire");
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split("T")[0]);
  const [reference, setReference] = useState("");

  const payments = getPayments(searchQuery);

  const handleOpenModal = () => {
    if (invoicesList.length > 0) {
      setSelectedInvoiceId(invoicesList[0].id);
      setAmount(invoicesList[0].totalAmount);
    }
    setIsModalOpen(true);
  };

  const handleInvoiceSelect = (invId: string) => {
    setSelectedInvoiceId(invId);
    const inv = invoicesList.find((i) => i.id === invId);
    if (inv) {
      setAmount(inv.totalAmount);
    }
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const inv = invoicesList.find((i) => i.id === selectedInvoiceId);

    createPayment({
      invoiceId: selectedInvoiceId,
      invoiceNumber: inv ? inv.invoiceNumber : "FAC-2024-00129",
      clientName: inv ? inv.clientName : "Client",
      paymentDate,
      amount,
      paymentMethod,
      reference,
    });

    setIsModalOpen(false);
    refresh();
  };

  const handleDelete = (id: string, num: string) => {
    if (confirm(`Supprimer l'enregistrement de paiement ${num} ?`)) {
      deletePayment(id);
      refresh();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Paiements
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Suivi et historique de tous les paiements enregistrés.
          </p>
        </div>

        <button
          onClick={handleOpenModal}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95 shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Enregistrer un paiement</span>
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher par client, n° facture, mode..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
              <tr>
                <th className="py-3.5 px-6">N° Recu</th>
                <th className="py-3.5 px-6">N° Facture</th>
                <th className="py-3.5 px-6">Client</th>
                <th className="py-3.5 px-6">Date de paiement</th>
                <th className="py-3.5 px-6">Mode de règlement</th>
                <th className="py-3.5 px-6">Montant Encaissé</th>
                <th className="py-3.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    Aucun paiement enregistré.
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-4 px-6 font-bold text-slate-900">{p.paymentNumber}</td>
                    <td className="py-4 px-6 font-semibold text-blue-600">{p.invoiceNumber}</td>
                    <td className="py-4 px-6 text-slate-900 font-medium">{p.clientName}</td>
                    <td className="py-4 px-6 text-slate-500">{formatDate(p.paymentDate)}</td>
                    <td className="py-4 px-6">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-semibold">
                        <CreditCard className="w-3 h-3 text-slate-500" />
                        {p.paymentMethod}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-extrabold text-emerald-600">
                      {formatCurrency(p.amount)}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => handleDelete(p.id, p.paymentNumber)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Supprimer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Enregistrer un paiement</h3>
            <form onSubmit={handleSubmitPayment} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Facture concernée *
                </label>
                <select
                  value={selectedInvoiceId}
                  onChange={(e) => handleInvoiceSelect(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {invoicesList.map((inv) => (
                    <option key={inv.id} value={inv.id}>
                      {inv.invoiceNumber} - {inv.clientName} ({formatCurrency(inv.totalAmount)})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Montant encaissé (FCFA) *
                </label>
                <input
                  type="number"
                  required
                  value={amount}
                  onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Date du paiement *
                  </label>
                  <input
                    type="date"
                    required
                    value={paymentDate}
                    onChange={(e) => setPaymentDate(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Mode de paiement *
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="Virement bancaire">Virement bancaire</option>
                    <option value="Orange Money">Orange Money</option>
                    <option value="Wave Mobile Money">Wave Mobile Money</option>
                    <option value="MTN Mobile Money">MTN Mobile Money</option>
                    <option value="Espèces">Espèces</option>
                    <option value="Chèque">Chèque</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  N° Référence transaction
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="Ex: WAVE-889911 / VIR-CBAO-001"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30"
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
