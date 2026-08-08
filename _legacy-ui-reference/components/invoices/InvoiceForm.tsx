"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Eye,
  Save,
  Send,
  Plus,
  Trash2,
  Calendar,
  Building,
} from "lucide-react";
import { Invoice, InvoiceStatus } from "@/lib/data/types";
import { getClients, createClient } from "@/lib/data/clientsStore";
import { createInvoice, updateInvoice } from "@/lib/data/invoicesStore";
import { calculateInvoiceTotals, LineItemInput } from "@/lib/invoicing/calculate-totals";
import { formatCurrency, formatDate } from "@/lib/utils";

interface InvoiceFormProps {
  initialData?: Invoice;
  isEdit?: boolean;
}

export function InvoiceForm({ initialData, isEdit = false }: InvoiceFormProps) {
  const router = useRouter();
  const clientsList = getClients();

  const [selectedClientId, setSelectedClientId] = useState<string>(
    initialData?.clientId || clientsList[0]?.id || "cli-1"
  );

  const selectedClient = useMemo(() => {
    return (
      clientsList.find((c) => c.id === selectedClientId) ||
      clientsList[0] || {
        id: "cli-1",
        name: "Société ABC",
        email: "contact@societeabc.com",
        phone: "+237 6 99 99 99 99",
        address: "Douala, Akwa, Rue de la Liberté",
      }
    );
  }, [clientsList, selectedClientId]);

  const [invoiceNumber] = useState<string>(
    initialData?.invoiceNumber || `FAC-2024-00${Math.floor(100 + Math.random() * 900)}`
  );
  const [issueDate, setIssueDate] = useState<string>(
    initialData?.issueDate || new Date().toISOString().split("T")[0]
  );
  const [dueDate, setDueDate] = useState<string>(
    initialData?.dueDate ||
      new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0]
  );
  const [objectDescription, setObjectDescription] = useState<string>(
    initialData?.notes ? "Prestation de services" : "Prestation de services - Développement site web"
  );
  const [notes, setNotes] = useState<string>(
    initialData?.notes ||
      "Merci pour votre confiance.\nPaiement par virement bancaire ou mobile money."
  );
  const [paymentMethod, setPaymentMethod] = useState<string>(
    initialData?.paymentMethod || "Virement bancaire"
  );
  const [currency] = useState<string>("FCFA");

  const [items, setItems] = useState<LineItemInput[]>(
    initialData?.lineItems?.length
      ? initialData.lineItems.map((li) => ({
          id: li.id,
          description: li.description,
          quantity: li.quantity,
          unitPrice: li.unitPrice,
        }))
      : [
          { id: "1", description: "Conception UI/UX", quantity: 1, unitPrice: 500000 },
          { id: "2", description: "Développement Frontend", quantity: 1, unitPrice: 800000 },
          { id: "3", description: "Développement Backend", quantity: 1, unitPrice: 1200000 },
          { id: "4", description: "Déploiement & Formation", quantity: 1, unitPrice: 300000 },
        ]
  );

  const totals = useMemo(() => calculateInvoiceTotals(items, 18), [items]);

  const [isClientModalOpen, setIsClientModalOpen] = useState(false);
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPhone, setNewClientPhone] = useState("");
  const [newClientAddress, setNewClientAddress] = useState("");

  const handleAddLine = () => {
    setItems([
      ...items,
      {
        id: `line-${Date.now()}`,
        description: "",
        quantity: 1,
        unitPrice: 0,
      },
    ]);
  };

  const handleRemoveLine = (index: number) => {
    if (items.length <= 1) return;
    setItems(items.filter((_, i) => i !== index));
  };

  const handleItemChange = (
    index: number,
    field: keyof LineItemInput,
    value: string | number
  ) => {
    const updated = [...items];
    updated[index] = {
      ...updated[index],
      [field]: value,
    };
    setItems(updated);
  };

  const handleSaveQuickClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName) return;

    const created = createClient({
      name: newClientName,
      email: newClientEmail,
      phone: newClientPhone,
      address: newClientAddress,
    });

    setSelectedClientId(created.id);
    setIsClientModalOpen(false);
    setNewClientName("");
    setNewClientEmail("");
    setNewClientPhone("");
    setNewClientAddress("");
  };

  const handleSaveInvoice = (status: InvoiceStatus) => {
    const payload = {
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientEmail: selectedClient.email,
      clientPhone: selectedClient.phone,
      clientAddress: selectedClient.address,
      issueDate,
      dueDate,
      currency,
      vatRate: 18,
      subtotalAmount: totals.subtotalHT,
      vatAmount: totals.vatAmount,
      totalAmount: totals.totalTTC,
      status,
      notes,
      paymentMethod,
      lineItems: totals.lineItems.map((li) => ({
        id: li.id,
        description: li.description,
        quantity: li.quantity,
        unitPrice: li.unitPrice,
        lineTotal: li.subtotal,
        vatAmount: li.vatAmount,
      })),
    };

    if (isEdit && initialData) {
      updateInvoice(initialData.id, payload);
    } else {
      createInvoice(payload);
    }

    router.push("/invoices");
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Breadcrumb & Action Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
            <Link href="/invoices" className="hover:text-blue-600 transition-colors">
              Factures
            </Link>
            <span>/</span>
            <span className="text-slate-700">
              {isEdit ? "Modifier facture" : "Nouvelle facture"}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
            {isEdit ? `Modifier la facture ${invoiceNumber}` : "Créer une nouvelle facture"}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Remplissez les informations ci-dessous. La facture se génère automatiquement.
          </p>
        </div>

        {/* Top Header Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-2xs transition-all"
          >
            <Eye className="w-4 h-4 text-slate-500" />
            <span className="hidden sm:inline">Aperçu PDF</span>
          </button>

          <button
            onClick={() => handleSaveInvoice("draft")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold shadow-2xs transition-all"
          >
            <Save className="w-4 h-4 text-slate-500" />
            <span>Enregistrer brouillon</span>
          </button>

          <button
            onClick={() => handleSaveInvoice("sent")}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span>Enregistrer et envoyer</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid Layout: Left Form (7 cols) / Right Preview (5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: FORM CONTROLS */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card 1: Client Information */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-600" />
                Informations client
              </h3>
              <button
                type="button"
                onClick={() => setIsClientModalOpen(true)}
                className="text-xs font-semibold text-blue-600 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                Nouveau client
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Client *
              </label>
              <select
                value={selectedClientId}
                onChange={(e) => setSelectedClientId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
              >
                {clientsList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Email
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedClient.email || "-"}
                  className="w-full px-3 py-2 bg-slate-100/70 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Téléphone
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedClient.phone || "-"}
                  className="w-full px-3 py-2 bg-slate-100/70 border border-slate-200 rounded-lg text-xs font-medium text-slate-600"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Adresse
                </label>
                <input
                  type="text"
                  readOnly
                  value={selectedClient.address || "-"}
                  className="w-full px-3 py-2 bg-slate-100/70 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 truncate"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Invoice Info */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">
              Informations de la facture
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Numéro de facture
                </label>
                <input
                  type="text"
                  readOnly
                  value={invoiceNumber}
                  className="w-full px-3.5 py-2.5 bg-slate-100/70 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Date de facture *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <Calendar className="w-4 h-4 absolute right-3 top-3 text-slate-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Date d&apos;échéance *
                </label>
                <div className="relative">
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  />
                  <Calendar className="w-4 h-4 absolute right-3 top-3 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Objet / Description
              </label>
              <input
                type="text"
                value={objectDescription}
                onChange={(e) => setObjectDescription(e.target.value)}
                placeholder="Ex: Prestation de services - Développement web"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          {/* Card 3: Line Items */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-slate-900 tracking-tight">
              Lignes de facture
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase text-[10px]">
                    <th className="pb-2.5 pr-2 w-8">#</th>
                    <th className="pb-2.5 px-2">Désignation</th>
                    <th className="pb-2.5 px-2 w-20">Quantité</th>
                    <th className="pb-2.5 px-2 w-32">Prix unit. (FCFA)</th>
                    <th className="pb-2.5 px-2 w-28 text-right">TVA (18%)</th>
                    <th className="pb-2.5 px-2 w-32 text-right">Montant (FCFA)</th>
                    <th className="pb-2.5 pl-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {totals.lineItems.map((line, idx) => (
                    <tr key={line.id} className="group">
                      <td className="py-3 pr-2 text-slate-400 font-semibold text-center">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="text"
                          value={line.description}
                          onChange={(e) => handleItemChange(idx, "description", e.target.value)}
                          placeholder="Description de la prestation..."
                          className="w-full px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min="1"
                          value={line.quantity}
                          onChange={(e) =>
                            handleItemChange(idx, "quantity", parseFloat(e.target.value) || 0)
                          }
                          className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>
                      <td className="py-3 px-2">
                        <input
                          type="number"
                          min="0"
                          step="1000"
                          value={line.unitPrice}
                          onChange={(e) =>
                            handleItemChange(idx, "unitPrice", parseFloat(e.target.value) || 0)
                          }
                          className="w-full px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 text-right focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      </td>
                      <td className="py-3 px-2 text-right font-medium text-slate-500">
                        {formatCurrency(line.vatAmount)}
                      </td>
                      <td className="py-3 px-2 text-right font-bold text-slate-900">
                        {formatCurrency(line.total)}
                      </td>
                      <td className="py-3 pl-2 text-right">
                        <button
                          type="button"
                          onClick={() => handleRemoveLine(idx)}
                          disabled={totals.lineItems.length <= 1}
                          className="p-1.5 text-slate-300 hover:text-rose-600 disabled:opacity-30 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Add Line Button */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleAddLine}
                className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 text-blue-600 hover:border-blue-500 hover:bg-blue-50/50 text-xs font-semibold flex items-center justify-center gap-2 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter une ligne</span>
              </button>
            </div>
          </div>

          {/* Card 4: Notes & Totals Summary */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-7">
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Notes / Conditions
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="sm:col-span-5 space-y-2.5 pt-2 sm:pt-0">
              <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
                <span>Sous-total HT</span>
                <span className="font-bold text-slate-900">
                  {formatCurrency(totals.subtotalHT)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-600 font-medium">
                <span>TVA (18%)</span>
                <span className="font-bold text-slate-900">
                  {formatCurrency(totals.vatAmount)}
                </span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-blue-600 pt-2 border-t border-slate-100">
                <span>Total TTC</span>
                <span className="text-base font-extrabold">
                  {formatCurrency(totals.totalTTC)}
                </span>
              </div>
            </div>
          </div>

          {/* Card 5: Devise & Payment mode */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Devise
              </label>
              <select
                disabled
                className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-not-allowed"
              >
                <option value="FCFA">FCFA (XOF / XAF)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Mode de paiement *
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              >
                <option value="Virement bancaire">Virement bancaire</option>
                <option value="Mobile Money (Orange / Wave / MTN)">
                  Mobile Money (Orange / Wave / MTN)
                </option>
                <option value="Espèces">Espèces</option>
                <option value="Chèque">Chèque</option>
              </select>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE PDF INVOICE PREVIEW */}
        <div className="lg:col-span-5 sticky top-24">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xl p-8 space-y-6 text-slate-800 relative overflow-hidden">
            {/* Paper Document Header */}
            <div className="flex items-start justify-between pb-6 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-sm">
                    V
                  </div>
                  <span className="font-extrabold text-blue-600 tracking-tight text-base">
                    VOTRE ENTREPRISE
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 font-medium leading-relaxed pt-1">
                  <p className="font-bold text-slate-700">Entreprise Demo SARL</p>
                  <p>Rue des Entreprises, Akwa</p>
                  <p>Douala - Cameroun</p>
                  <p>Tél : +237 6 11 22 33 44</p>
                  <p>Email : contact@entreprise.com</p>
                  <p>N° Contribuable : M123456789012A</p>
                </div>
              </div>

              <div className="text-right">
                <h2 className="text-xl font-black text-slate-900 tracking-tight">
                  FACTURE
                </h2>
                <p className="text-xs font-bold text-blue-600 mt-0.5">{invoiceNumber}</p>
                <div className="text-[11px] text-slate-500 mt-2 space-y-0.5 font-medium">
                  <p>
                    Date : <span className="font-semibold text-slate-800">{formatDate(issueDate, "numeric")}</span>
                  </p>
                  <p>
                    Échéance : <span className="font-semibold text-slate-800">{formatDate(dueDate, "numeric")}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Client Snapshot Box */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1 text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Facturé à :
              </span>
              <p className="font-bold text-slate-900 text-sm">{selectedClient.name}</p>
              <p className="text-slate-600">{selectedClient.address}</p>
              <p className="text-slate-600">Tél : {selectedClient.phone}</p>
              <p className="text-slate-600">Email : {selectedClient.email}</p>
            </div>

            {/* Formatted Line Items Preview Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200/80">
              <table className="w-full text-left text-xs">
                <thead className="bg-blue-600 text-white font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Désignation</th>
                    <th className="py-2.5 px-3 text-center">Qte</th>
                    <th className="py-2.5 px-3 text-right">Prix Unit.</th>
                    <th className="py-2.5 px-3 text-right">TVA (18%)</th>
                    <th className="py-2.5 px-3 text-right">Montant</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[11px]">
                  {totals.lineItems.map((item, i) => (
                    <tr key={item.id} className="hover:bg-slate-50/50">
                      <td className="py-2.5 px-3 font-semibold text-slate-400">{i + 1}</td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">
                        {item.description || "—"}
                      </td>
                      <td className="py-2.5 px-3 text-center font-medium">{item.quantity}</td>
                      <td className="py-2.5 px-3 text-right font-medium">
                        {formatCurrency(item.unitPrice)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-500 font-medium">
                        {formatCurrency(item.vatAmount)}
                      </td>
                      <td className="py-2.5 px-3 text-right font-bold text-slate-900">
                        {formatCurrency(item.total)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals Summary Banner */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs text-slate-600 font-semibold px-2">
                <span>Sous-total HT</span>
                <span>{formatCurrency(totals.subtotalHT)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-600 font-semibold px-2">
                <span>TVA (18%)</span>
                <span>{formatCurrency(totals.vatAmount)}</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold bg-blue-600 text-white p-3.5 rounded-xl shadow-md">
                <span>TOTAL TTC</span>
                <span>{formatCurrency(totals.totalTTC)}</span>
              </div>
            </div>

            {/* Payment instructions footer */}
            <div className="pt-4 border-t border-slate-100 text-center space-y-2 text-[11px] text-slate-500">
              <p className="font-semibold text-slate-700">Merci pour votre confiance !</p>
              <p className="text-[10px]">Paiement par {paymentMethod.toLowerCase()}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Add Client Modal */}
      {isClientModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Nouveau client</h3>
            <form onSubmit={handleSaveQuickClient} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nom du client / Entreprise *
                </label>
                <input
                  type="text"
                  required
                  value={newClientName}
                  onChange={(e) => setNewClientName(e.target.value)}
                  placeholder="Ex: Société ABC"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={newClientEmail}
                  onChange={(e) => setNewClientEmail(e.target.value)}
                  placeholder="contact@societe.com"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Téléphone
                </label>
                <input
                  type="text"
                  value={newClientPhone}
                  onChange={(e) => setNewClientPhone(e.target.value)}
                  placeholder="+221 77 000 00 00"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Adresse
                </label>
                <input
                  type="text"
                  value={newClientAddress}
                  onChange={(e) => setNewClientAddress(e.target.value)}
                  placeholder="Dakar, Sénégal"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsClientModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30"
                >
                  Ajouter le client
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
