"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { getClients } from "@/lib/data/clientsStore";
import { createQuote } from "@/lib/data/quotesStore";
import { calculateInvoiceTotals, LineItemInput } from "@/lib/invoicing/calculate-totals";
import { formatCurrency } from "@/lib/utils";

export default function NewQuotePage() {
  const router = useRouter();
  const clientsList = getClients();

  const [selectedClientId, setSelectedClientId] = useState(clientsList[0]?.id || "cli-1");
  const selectedClient = useMemo(() => {
    return clientsList.find((c) => c.id === selectedClientId) || clientsList[0];
  }, [clientsList, selectedClientId]);

  const [issueDate, setIssueDate] = useState(new Date().toISOString().split("T")[0]);
  const [validUntil, setValidUntil] = useState(
    new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [notes, setNotes] = useState("Devis valable 30 jours à compter de la date d'émission.");

  const [items, setItems] = useState<LineItemInput[]>([
    { id: "1", description: "Audit & Conception de projet", quantity: 1, unitPrice: 500000 },
    { id: "2", description: "Développement d'application SaaS", quantity: 1, unitPrice: 1500000 },
  ]);

  const totals = useMemo(() => calculateInvoiceTotals(items, 18), [items]);

  const handleAddLine = () => {
    setItems([
      ...items,
      { id: `line-${Date.now()}`, description: "", quantity: 1, unitPrice: 0 },
    ]);
  };

  const handleRemoveLine = (idx: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== idx));
  };

  const handleItemChange = (idx: number, field: keyof LineItemInput, val: string | number) => {
    const updated = [...items];
    updated[idx] = { ...updated[idx], [field]: val };
    setItems(updated);
  };

  const handleSaveQuote = (status: "draft" | "sent") => {
    const q = createQuote({
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientEmail: selectedClient.email,
      clientPhone: selectedClient.phone,
      clientAddress: selectedClient.address,
      issueDate,
      validUntil,
      currency: "FCFA",
      vatRate: 18,
      subtotalAmount: totals.subtotalHT,
      vatAmount: totals.vatAmount,
      totalAmount: totals.totalTTC,
      status,
      notes,
      lineItems: totals.lineItems.map((li) => ({
        id: li.id,
        description: li.description,
        quantity: li.quantity,
        unitPrice: li.unitPrice,
        lineTotal: li.subtotal,
        vatAmount: li.vatAmount,
      })),
    });

    router.push(`/quotes/${q.id}`);
  };

  return (
    <div className="space-y-6 pb-12 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <Link href="/quotes" className="hover:text-blue-600">Devis</Link>
            <span>/</span>
            <span className="text-slate-700">Nouveau devis</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            Créer un devis
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => handleSaveQuote("draft")}
            className="px-3.5 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50"
          >
            Enregistrer brouillon
          </button>
          <button
            onClick={() => handleSaveQuote("sent")}
            className="px-4 py-2 bg-purple-600 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/30 hover:bg-purple-700"
          >
            Enregistrer & Envoyer
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-6">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Client *</label>
          <select
            value={selectedClientId}
            onChange={(e) => setSelectedClientId(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
          >
            {clientsList.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Date de création</label>
            <input
              type="date"
              value={issueDate}
              onChange={(e) => setIssueDate(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Valide jusqu&apos;au</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>
        </div>

        {/* Line Items Table */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Lignes du devis</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                <tr>
                  <th className="pb-2 px-2">Désignation</th>
                  <th className="pb-2 px-2 w-20">Qte</th>
                  <th className="pb-2 px-2 w-32">Prix Unit. (FCFA)</th>
                  <th className="pb-2 px-2 w-32 text-right">Total (FCFA)</th>
                  <th className="pb-2 w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {totals.lineItems.map((line, idx) => (
                  <tr key={line.id}>
                    <td className="py-2.5 px-2">
                      <input
                        type="text"
                        value={line.description}
                        onChange={(e) => handleItemChange(idx, "description", e.target.value)}
                        placeholder="Description de la prestation..."
                        className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min="1"
                        value={line.quantity}
                        onChange={(e) => handleItemChange(idx, "quantity", parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-center"
                      />
                    </td>
                    <td className="py-2.5 px-2">
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={line.unitPrice}
                        onChange={(e) => handleItemChange(idx, "unitPrice", parseFloat(e.target.value) || 0)}
                        className="w-full px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-right"
                      />
                    </td>
                    <td className="py-2.5 px-2 text-right font-bold text-slate-900">
                      {formatCurrency(line.total)}
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleRemoveLine(idx)}
                        className="p-1 text-slate-300 hover:text-rose-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            type="button"
            onClick={handleAddLine}
            className="w-full py-2 border border-dashed border-slate-300 rounded-xl text-xs text-purple-600 font-semibold hover:bg-purple-50/50 flex items-center justify-center gap-1"
          >
            <Plus className="w-4 h-4" />
            <span>Ajouter une ligne</span>
          </button>
        </div>

        <div className="flex justify-between items-center pt-4 border-t border-slate-100">
          <div className="w-1/2 pr-4">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Notes / Conditions</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div className="w-64 space-y-1 text-xs">
            <div className="flex justify-between text-slate-600">
              <span>Sous-total HT</span>
              <span className="font-bold">{formatCurrency(totals.subtotalHT)}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>TVA (18%)</span>
              <span className="font-bold">{formatCurrency(totals.vatAmount)}</span>
            </div>
            <div className="flex justify-between font-extrabold text-sm text-purple-600 pt-1 border-t border-slate-100">
              <span>Total TTC</span>
              <span>{formatCurrency(totals.totalTTC)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
