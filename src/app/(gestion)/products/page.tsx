"use client";

import React, { useState } from "react";
import { Plus, Search, Edit, Trash2, Upload, Image as ImageIcon, Store } from "lucide-react";
import { getProducts, createProduct, updateProduct, deleteProduct } from "@/lib/data/productsStore";
import { useActiveBoutique } from "@/lib/data/companyStore";
import { ProductItem } from "@/lib/data/types";
import { formatCurrency } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function ProductsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const company = useActiveBoutique();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Smartphones");
  const [unitPrice, setUnitPrice] = useState<number>(500000);
  const [unit, setUnit] = useState("Unité");
  const [stockQuantity, setStockQuantity] = useState<number>(10);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const products = getProducts(searchQuery, selectedCategory, company.id);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setCode(`PROD-${Math.floor(100 + Math.random() * 900)}`);
    setName("");
    setCategory("Smartphones");
    setUnitPrice(500000);
    setUnit("Unité");
    setStockQuantity(10);
    setDescription("");
    setImageUrl("");
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (p: ProductItem) => {
    setEditingProduct(p);
    setCode(p.code);
    setName(p.name);
    setCategory(p.category);
    setUnitPrice(p.unitPrice);
    setUnit(p.unit);
    setStockQuantity(p.stockQuantity);
    setDescription(p.description || "");
    setImageUrl(p.imageUrl || "");
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImageUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;

    const autoCode = code || `SKU-${name.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        code: autoCode,
        name,
        category,
        unitPrice,
        unit,
        stockQuantity,
        description,
        imageUrl,
        boutiqueId: company.id,
      });
    } else {
      createProduct({
        code: autoCode,
        name,
        slug: name.toLowerCase().replace(/ /g, "-"),
        category,
        unitPrice,
        vatRate: 18,
        unit,
        stockQuantity,
        description,
        imageUrl,
        boutiqueId: company.id,
        visibleOnMarketplace: true,
        status: "active",
      });
    }

    setIsModalOpen(false);
    refresh();
  };

  const handleDelete = (id: string, prodName: string) => {
    if (confirm(`Supprimer l'article ${prodName} du catalogue ?`)) {
      deleteProduct(id);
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
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-600 mb-1">
                <Store className="w-3.5 h-3.5" />
                <span>Boutique sélectionnée :</span>
                <span className="font-bold underline">{company.name}</span>
                <span className="text-slate-400">({company.city})</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Catalogue Produits & Services de {company.name}
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Produits et services gérés pour <strong>{company.name}</strong>, synchronisés avec la Marketplace.
              </p>
            </div>

            <button
              onClick={handleOpenAddModal}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un produit / service</span>
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
              {["all", "Smartphones", "Ordinateurs", "Accessoires", "Imprimantes"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat === "all" ? "Toutes catégories" : cat}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par code, désignation..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-6">Article</th>
                    <th className="py-3.5 px-6">Code SKU</th>
                    <th className="py-3.5 px-6">Catégorie</th>
                    <th className="py-3.5 px-6">Stock</th>
                    <th className="py-3.5 px-6">Prix Unitaire (FCFA)</th>
                    <th className="py-3.5 px-6">Marketplace</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                        Aucun produit enregistré pour <strong>{company.name}</strong>. Cliquez sur <strong>Ajouter un produit / service</strong> pour commencer.
                      </td>
                    </tr>
                  ) : (
                    products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-6 font-bold text-slate-900 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 shadow-2xs overflow-hidden shrink-0 flex items-center justify-center p-0.5">
                            {p.imageUrl ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover rounded-lg" />
                            ) : (
                              <div className="w-full h-full rounded-lg bg-purple-600 text-white font-black text-xs flex items-center justify-center">
                                {p.name.substring(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>
                          <span className="font-bold text-slate-900">{p.name}</span>
                        </td>
                        <td className="py-3.5 px-6 font-mono text-slate-500">{p.code}</td>
                        <td className="py-3.5 px-6">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-6 font-bold text-emerald-600">{p.stockQuantity}</td>
                        <td className="py-3.5 px-6 font-extrabold text-slate-900">
                          {formatCurrency(p.unitPrice)}
                        </td>
                        <td className="py-3.5 px-6">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                            Visible ({company.name})
                          </span>
                        </td>
                        <td className="py-3.5 px-6 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleOpenEditModal(p)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50"
                              title="Modifier l'article"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(p.id, p.name)}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                              title="Supprimer l'article"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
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

      {/* Modal: Ajouter / Modifier un Produit / Service */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-4 border border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                {editingProduct ? "Modifier le produit / service" : "Nouveau produit / service"}
              </h3>
              <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                {company.name}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Product Image Upload Section */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Photo du produit / service
                </label>
                <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 p-1">
                    {imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={imageUrl} alt="Aperçu" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-400" />
                    )}
                  </div>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <label className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-100 inline-flex items-center gap-1.5 shadow-2xs">
                      <Upload className="w-3.5 h-3.5 text-blue-600" />
                      <span>{imageUrl ? "Changer l'image" : "Choisir une image"}</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    <input
                      type="text"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="Ou coller une URL d'image..."
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[11px] font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nom du produit / service *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex: iPhone 14 Pro Max"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Catégorie *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  >
                    <option value="Smartphones">Smartphones</option>
                    <option value="Ordinateurs">Ordinateurs</option>
                    <option value="Accessoires">Accessoires</option>
                    <option value="Imprimantes">Imprimantes</option>
                    <option value="Vêtements">Vêtements</option>
                    <option value="Services">Services</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Prix Unitaire (FCFA) *
                  </label>
                  <input
                    type="number"
                    required
                    step="1000"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Quantité Stock</label>
                  <input
                    type="number"
                    value={stockQuantity}
                    onChange={(e) => setStockQuantity(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-emerald-600"
                  />
                </div>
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
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30"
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
