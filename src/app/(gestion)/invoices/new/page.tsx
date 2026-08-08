"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Store, FileText } from "lucide-react";
import { getClients } from "@/lib/data/clientsStore";
import { createInvoice } from "@/lib/data/invoicesStore";
import { useActiveBoutique } from "@/lib/data/companyStore";
import { useProducts, deductProductStock } from "@/lib/data/productsStore";
import { calculateInvoiceTotals, LineItemInput } from "@/lib/invoicing/calculate-totals";
import { formatCurrency, formatDate } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function NewInvoicePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();

  // Active Boutique synchronization
  const company = useActiveBoutique();

  // Clients & Boutique Products synchronization
  const clientsList = getClients();
  const boutiqueProducts = useProducts(undefined, undefined, company.id);

  const [selectedClientId, setSelectedClientId] = useState(clientsList[0]?.id || "cli-1");
  const selectedClient = useMemo(() => {
    return clientsList.find((c) => c.id === selectedClientId) || clientsList[0];
  }, [clientsList, selectedClientId]);

  const [issueDate, setIssueDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState(
    new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [notes, setNotes] = useState(`Paiement par Mobile Money ou Virement pour ${company.name}.`);

  const [items, setItems] = useState<LineItemInput[]>([
    {
      id: "1",
      description: boutiqueProducts[0]?.name || "Prestation de service",
      quantity: 1,
      unitPrice: boutiqueProducts[0]?.unitPrice || 500000,
    },
  ]);

  const totals = useMemo(() => calculateInvoiceTotals(items, 18), [items]);

  const handleAddLine = () => {
    const defaultProd = boutiqueProducts[0];
    setItems([
      ...items,
      {
        id: `line-${Date.now()}`,
        description: defaultProd?.name || "",
        quantity: 1,
        unitPrice: defaultProd?.unitPrice || 0,
      },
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

  const handleSelectProductForLine = (idx: number, prodId: string) => {
    const prod = boutiqueProducts.find((p) => p.id === prodId);
    if (prod) {
      const updated = [...items];
      updated[idx] = {
        ...updated[idx],
        description: prod.name,
        unitPrice: prod.unitPrice,
      };
      setItems(updated);
    }
  };

  const handleSaveInvoice = (status: "draft" | "sent") => {
    // 1. Create Invoice
    const inv = createInvoice({
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientEmail: selectedClient.email,
      clientPhone: selectedClient.phone,
      clientAddress: selectedClient.address,
      issueDate,
      dueDate,
      currency: "FCFA",
      vatRate: 18,
      subtotalAmount: totals.subtotalHT,
      vatAmount: totals.vatAmount,
      totalAmount: totals.totalTTC,
      status,
      notes,
      paymentMethod: company.paymentInstructions,
      lineItems: totals.lineItems.map((li) => ({
        id: li.id || `li-${Date.now()}`,
        description: li.description,
        quantity: li.quantity,
        unitPrice: li.unitPrice,
        lineTotal: li.subtotal,
        vatAmount: li.vatAmount,
      })),
    });

    // 2. Deduct product stock automatically in real-time
    items.forEach((line) => {
      if (line.description && line.quantity > 0) {
        deductProductStock(line.description, line.quantity);
      }
    });

    router.push(`/invoices/${inv.id}`);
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
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-1">
                <Store className="w-3.5 h-3.5" />
                <span>Boutique facturante :</span>
                <span className="font-bold underline">{company.name}</span>
                <span className="text-slate-400">({company.city})</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Créer une nouvelle facture
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSaveInvoice("draft")}
                className="px-3.5 py-2 bg-white border border-slate-200 text-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-50 shadow-2xs"
              >
                Sauvegarder brouillon
              </button>
              <button
                onClick={() => handleSaveInvoice("sent")}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold shadow-md shadow-blue-600/30 hover:bg-blue-700"
              >
                Enregistrer & Envoyer (Gestion de stock auto)
              </button>
            </div>
          </div>

          {/* Split Screen Layout: Left Form + Right Live Paper Preview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Invoice Form */}
            <div className="lg:col-span-6 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Client *</label>
                <select
                  value={selectedClientId}
                  onChange={(e) => setSelectedClientId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                >
                  {clientsList.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.phone})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Date d&apos;émission</label>
                  <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Date d&apos;échéance</label>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              {/* Items Section */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Lignes de la facture</h2>
                  <span className="text-[10px] text-blue-600 font-bold">Produits de {company.name}</span>
                </div>

                <div className="space-y-3">
                  {totals.lineItems.map((line, idx) => (
                    <div key={line.id} className="p-3.5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <label className="text-[11px] font-bold text-slate-500">Choisir un produit de la boutique :</label>
                        <button
                          type="button"
                          onClick={() => handleRemoveLine(idx)}
                          className="text-slate-400 hover:text-rose-600 text-xs flex items-center gap-0.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Supprimer</span>
                        </button>
                      </div>

                      <select
                        onChange={(e) => handleSelectProductForLine(idx, e.target.value)}
                        className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-medium"
                      >
                        <option value="">-- Sélectionner dans {company.name} --</option>
                        {boutiqueProducts.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} - {formatCurrency(p.unitPrice)} (Stock: {p.stockQuantity})
                          </option>
                        ))}
                      </select>

                      <div className="grid grid-cols-12 gap-2 pt-1">
                        <div className="col-span-6">
                          <input
                            type="text"
                            value={line.description}
                            onChange={(e) => handleItemChange(idx, "description", e.target.value)}
                            placeholder="Description..."
                            className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs"
                          />
                        </div>
                        <div className="col-span-2">
                          <input
                            type="number"
                            min="1"
                            value={line.quantity}
                            onChange={(e) => handleItemChange(idx, "quantity", parseFloat(e.target.value) || 0)}
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-center font-bold"
                          />
                        </div>
                        <div className="col-span-4">
                          <input
                            type="number"
                            min="0"
                            step="1000"
                            value={line.unitPrice}
                            onChange={(e) => handleItemChange(idx, "unitPrice", parseFloat(e.target.value) || 0)}
                            className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-xl text-xs text-right font-bold"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleAddLine}
                  className="w-full py-2.5 border border-dashed border-slate-300 rounded-xl text-xs text-blue-600 font-semibold hover:bg-blue-50/50 flex items-center justify-center gap-1 transition-all"
                >
                  <Plus className="w-4 h-4" />
                  <span>Ajouter une ligne</span>
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Notes / Instructions de paiement</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
            </div>

            {/* Right Column: Real-Time Live Paper Preview (Échantillon de Facture) */}
            <div className="lg:col-span-6 space-y-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-blue-600" />
                  Aperçu / Échantillon en temps réel
                </span>
                <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  Direct Live
                </span>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-6 md:p-8 space-y-6 text-slate-800 relative">
                {/* Header Paper */}
                <div className="flex justify-between items-start pb-6 border-b border-slate-100 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5">
                      {company.logoUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={company.logoUrl}
                          alt={company.name}
                          className="w-10 h-10 rounded-xl object-contain border border-slate-200 p-0.5"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-sm">
                          {company.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                      <span className="font-black text-blue-600 text-lg tracking-tight">
                        {company.name}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 pt-1">{company.address} - {company.city}, {company.country}</p>
                    <p className="text-[11px] text-slate-400 font-mono">{company.vatNumber}</p>
                  </div>

                  <div className="text-right">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-extrabold border border-blue-200">
                      FACTURE BROUILLON
                    </span>
                    <p className="text-[11px] font-mono text-slate-400 mt-2">#FACT-PREVIEW</p>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 text-xs bg-slate-50/70 p-4 rounded-2xl border border-slate-100">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase block">Facturé à :</span>
                    <span className="font-bold text-slate-900 block text-sm">{selectedClient.name}</span>
                    <span className="text-slate-500 block">{selectedClient.address}</span>
                    <span className="text-slate-500 block">{selectedClient.phone}</span>
                  </div>
                  <div className="text-right space-y-1">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Émission : </span>
                      <span className="font-semibold text-slate-700">{formatDate(issueDate)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Échéance : </span>
                      <span className="font-semibold text-slate-700">{formatDate(dueDate)}</span>
                    </div>
                  </div>
                </div>

                {/* Table Paper */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-slate-200 text-slate-400 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="py-2">Désignation</th>
                        <th className="py-2 text-center">Qte</th>
                        <th className="py-2 text-right">Prix Unit.</th>
                        <th className="py-2 text-right">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {totals.lineItems.map((line) => (
                        <tr key={line.id}>
                          <td className="py-2.5 font-bold text-slate-900">{line.description || "Article..."}</td>
                          <td className="py-2.5 text-center text-slate-600">{line.quantity}</td>
                          <td className="py-2.5 text-right text-slate-600">{formatCurrency(line.unitPrice)}</td>
                          <td className="py-2.5 text-right font-extrabold text-slate-900">{formatCurrency(line.subtotal)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals Paper */}
                <div className="flex flex-col items-end pt-4 border-t border-slate-100 text-xs space-y-1.5">
                  <div className="flex justify-between w-56 text-slate-500">
                    <span>Sous-total HT :</span>
                    <span className="font-bold text-slate-800">{formatCurrency(totals.subtotalHT)}</span>
                  </div>
                  <div className="flex justify-between w-56 text-slate-500">
                    <span>TVA (18%) :</span>
                    <span className="font-bold text-slate-800">{formatCurrency(totals.vatAmount)}</span>
                  </div>
                  <div className="flex justify-between w-56 text-base font-black text-blue-600 pt-2 border-t border-slate-200">
                    <span>Total TTC :</span>
                    <span>{formatCurrency(totals.totalTTC)}</span>
                  </div>
                </div>

                {/* Footer Notes */}
                <div className="pt-4 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                  <p className="font-semibold text-slate-700">Conditions & Règlement :</p>
                  <p className="leading-relaxed text-slate-500">{notes}</p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
