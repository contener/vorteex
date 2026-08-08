"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  Package,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";
import { useActiveBoutique } from "@/lib/data/companyStore";
import {
  useCashOperations,
  addCashOperation,
} from "@/lib/data/cashRegisterStore";
import { useProducts } from "@/lib/data/productsStore";
import { formatCurrency } from "@/lib/utils";

export default function CahierDeCaissePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeBoutique = useActiveBoutique();
  const operations = useCashOperations(activeBoutique.id);
  const products = useProducts(undefined, undefined, activeBoutique.id);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form State
  const [opType, setOpType] = useState<"vente_entree" | "entree_stock" | "depense_sortie" | "autre_entree">("vente_entree");
  const [libelle, setLibelle] = useState("");
  const [selectedProductName, setSelectedProductName] = useState("");
  const [quantity, setQuantity] = useState<number>(1);
  const [costPrice, setCostPrice] = useState<number>(0);
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [amount, setAmount] = useState<number>(0);
  const [responsable, setResponsable] = useState("John Doe (Gérant)");
  const [successMessage, setSuccessMessage] = useState("");

  const filteredOps = operations.filter((op) => {
    const matchesSearch =
      op.libelle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.responsable.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (op.productName && op.productName.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesType = selectedType === "all" || op.type === selectedType;
    return matchesSearch && matchesType;
  });

  const handleProductSelect = (name: string) => {
    setSelectedProductName(name);
    const prod = products.find((p) => p.name === name);
    if (prod) {
      setSellingPrice(prod.unitPrice);
      setCostPrice(prod.costPrice || Math.round(prod.unitPrice * 0.75));
      setAmount(prod.unitPrice * quantity);
      if (!libelle) setLibelle(`Vente Client - ${prod.name}`);
    }
  };

  const handleSubmitOperation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!libelle || !responsable) return;

    addCashOperation({
      type: opType,
      libelle,
      productName: selectedProductName || undefined,
      quantity: quantity || undefined,
      costPrice: costPrice || undefined,
      sellingPrice: sellingPrice || undefined,
      responsable,
      amount: amount || (sellingPrice ? sellingPrice * quantity : 0),
      status: opType === "entree_stock" ? "en_vente" : opType === "vente_entree" ? "vendu" : "effectue",
    });

    setSuccessMessage("Opération enregistrée ! Stock, Dépenses, Trésorerie et Liste des Opérations mis à jour automatiquement. ✓");
    setTimeout(() => {
      setIsAddModalOpen(false);
      setSuccessMessage("");
      setLibelle("");
      setSelectedProductName("");
      setAmount(0);
    }, 1800);
  };

  const totalEntrees = operations
    .filter((op) => op.type === "vente_entree" || op.type === "autre_entree")
    .reduce((sum, op) => sum + op.amount, 0);

  const totalSorties = operations
    .filter((op) => op.type === "depense_sortie")
    .reduce((sum, op) => sum + op.amount, 0);

  const soldeCaisse = totalEntrees - totalSorties;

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
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Registre Central de Caisse • {activeBoutique.name}</span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Cahier de caisse
              </h1>
              <p className="text-xs text-slate-500">
                Saisissez chaque opération de votre boutique. Les données alimentent automatiquement la Gestion des stocks, les Dépenses, la Trésorerie et la Liste des opérations.
              </p>
            </div>

            <button
              onClick={() => setIsAddModalOpen(true)}
              className="px-4 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-600/30 transition-all active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Saisir une nouvelle opération</span>
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase">Total Entrées (Ventes)</span>
                <span className="text-xl font-black text-emerald-600 block">{formatCurrency(totalEntrees)}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <ArrowDownRight className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase">Total Sorties (Dépenses)</span>
                <span className="text-xl font-black text-rose-600 block">{formatCurrency(totalSorties)}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase">Solde Net de Caisse</span>
                <span className="text-xl font-black text-purple-600 block">{formatCurrency(soldeCaisse)}</span>
              </div>
            </div>
          </div>

          {/* Filter & Search */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher une opération..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {[
                { id: "all", label: "Toutes les opérations" },
                { id: "vente_entree", label: "Ventes (Entrées)" },
                { id: "entree_stock", label: "Entrées Stock" },
                { id: "depense_sortie", label: "Dépenses (Sorties)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedType === tab.id
                      ? "bg-purple-600 text-white shadow-xs"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Operations Table */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Date & ID</th>
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Libellé / Motif</th>
                    <th className="py-3.5 px-4">Produit & Qte</th>
                    <th className="py-3.5 px-4">Prix Achat</th>
                    <th className="py-3.5 px-4">Prix Vente</th>
                    <th className="py-3.5 px-4">Bénéfice Brut</th>
                    <th className="py-3.5 px-4">Responsable</th>
                    <th className="py-3.5 px-4 text-right">Montant Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredOps.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="py-8 text-center text-slate-400">
                        Aucune opération trouvée.
                      </td>
                    </tr>
                  ) : (
                    filteredOps.map((op) => (
                      <tr key={op.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-4">
                          <div className="font-bold text-slate-900">{op.date}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{op.id}</div>
                        </td>

                        <td className="py-3.5 px-4">
                          {op.type === "vente_entree" && (
                            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200 inline-flex items-center gap-1">
                              <ArrowUpRight className="w-3 h-3" /> Vente (Entrée)
                            </span>
                          )}
                          {op.type === "entree_stock" && (
                            <span className="px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] border border-blue-200 inline-flex items-center gap-1">
                              <Package className="w-3 h-3" /> Entrée Stock
                            </span>
                          )}
                          {op.type === "depense_sortie" && (
                            <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold text-[10px] border border-rose-200 inline-flex items-center gap-1">
                              <ArrowDownRight className="w-3 h-3" /> Dépense (Sortie)
                            </span>
                          )}
                          {op.type === "autre_entree" && (
                            <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-bold text-[10px] border border-purple-200">
                              Autre Entrée
                            </span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 font-semibold text-slate-900">
                          {op.libelle}
                        </td>

                        <td className="py-3.5 px-4 text-slate-700">
                          {op.productName ? (
                            <div>
                              <span className="font-bold block">{op.productName}</span>
                              <span className="text-[10px] text-slate-400">Qte: {op.quantity || 1}</span>
                            </div>
                          ) : (
                            <span className="text-slate-400">-</span>
                          )}
                        </td>

                        <td className="py-3.5 px-4 text-slate-600">
                          {op.costPrice ? formatCurrency(op.costPrice) : "-"}
                        </td>

                        <td className="py-3.5 px-4 text-slate-600">
                          {op.sellingPrice ? formatCurrency(op.sellingPrice) : "-"}
                        </td>

                        <td className="py-3.5 px-4 font-bold text-emerald-600">
                          {op.grossProfit ? formatCurrency(op.grossProfit) : "-"}
                        </td>

                        <td className="py-3.5 px-4 text-slate-600 font-medium">
                          {op.responsable}
                        </td>

                        <td
                          className={`py-3.5 px-4 font-extrabold text-right ${
                            op.type === "depense_sortie" ? "text-rose-600" : "text-emerald-600"
                          }`}
                        >
                          {op.type === "depense_sortie" ? "-" : "+"}
                          {formatCurrency(op.amount)}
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

      {/* Modal: Saisir une nouvelle opération dans le Cahier de caisse */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-4 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                <span>Saisie Cahier de caisse</span>
              </h3>
              <span className="text-[10px] font-bold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full">
                Auto-Propagation Active ✓
              </span>
            </div>

            {successMessage ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{successMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitOperation} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Type d&apos;opération *
                  </label>
                  <select
                    value={opType}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setOpType(e.target.value as "vente_entree" | "entree_stock" | "depense_sortie" | "autre_entree")
                    }
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                  >
                    <option value="vente_entree">🟢 Vente (Entrée de Caisse)</option>
                    <option value="entree_stock">🔵 Entrée en Stock (Achat Produit)</option>
                    <option value="depense_sortie">🔴 Dépense (Sortie de Caisse)</option>
                    <option value="autre_entree">🟣 Autre Entrée de Trésorerie</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Motif / Libellé de l&apos;opération *
                  </label>
                  <input
                    type="text"
                    required
                    value={libelle}
                    onChange={(e) => setLibelle(e.target.value)}
                    placeholder="Ex: Vente Client iPhone 14 Pro / Achat Fournitures"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>

                {(opType === "vente_entree" || opType === "entree_stock") && (
                  <div className="space-y-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <span className="text-[11px] font-bold text-slate-700 block">
                      Détails du Produit & Prix
                    </span>

                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                        Sélectionner ou saisir un produit
                      </label>
                      <input
                        type="text"
                        list="products-list"
                        value={selectedProductName}
                        onChange={(e) => handleProductSelect(e.target.value)}
                        placeholder="Tapez le nom du produit..."
                        className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium"
                      />
                      <datalist id="products-list">
                        {products.map((p) => (
                          <option key={p.id} value={p.name} />
                        ))}
                      </datalist>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Quantité
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={quantity}
                          onChange={(e) => {
                            const q = parseInt(e.target.value) || 1;
                            setQuantity(q);
                            if (sellingPrice) setAmount(sellingPrice * q);
                          }}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Prix d&apos;achat
                        </label>
                        <input
                          type="number"
                          step="1000"
                          value={costPrice}
                          onChange={(e) => setCostPrice(parseFloat(e.target.value) || 0)}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-slate-600 mb-1">
                          Prix de vente
                        </label>
                        <input
                          type="number"
                          step="1000"
                          value={sellingPrice}
                          onChange={(e) => {
                            const p = parseFloat(e.target.value) || 0;
                            setSellingPrice(p);
                            setAmount(p * quantity);
                          }}
                          className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Responsable *
                    </label>
                    <input
                      type="text"
                      required
                      value={responsable}
                      onChange={(e) => setResponsable(e.target.value)}
                      placeholder="Ex: John Doe (Gérant)"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Montant Total (FCFA) *
                    </label>
                    <input
                      type="number"
                      required
                      step="500"
                      value={amount}
                      onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-extrabold text-purple-600"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                  >
                    Valider & Propager les données
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
