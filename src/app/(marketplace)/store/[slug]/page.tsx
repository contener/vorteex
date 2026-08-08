"use client";

import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Heart,
  ShoppingCart,
  Truck,
  ShieldCheck,
  CreditCard,
  Headphones,
  Check,
  Plus,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import { useParams } from "next/navigation";
import { getBoutiqueBySlug, useActiveBoutique } from "@/lib/data/companyStore";
import { useProducts, createProduct } from "@/lib/data/productsStore";
import { createMarketplaceOrder } from "@/lib/data/ordersStore";
import { ProductItem } from "@/lib/data/types";
import { formatCurrency } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function MarketplaceStorefrontPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const params = useParams();
  const slug = params?.slug as string;
  const activeBoutique = useActiveBoutique();
  const company = (slug && slug !== "ma-boutique") ? (getBoutiqueBySlug(slug) || activeBoutique) : activeBoutique;

  const [selectedCategory, setSelectedCategory] = useState("Tous les produits");
  
  // Dynamic reactive product store filtered by this specific boutique ID!
  const products = useProducts(undefined, selectedCategory, company.id);

  // Order Modal State
  const [orderModalProduct, setOrderModalProduct] = useState<ProductItem | null>(null);
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [orderSuccessMsg, setOrderSuccessMsg] = useState("");

  // Add Product Modal State
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState(false);
  const [newProdName, setNewProdName] = useState("");
  const [newProdCategory, setNewProdCategory] = useState("Smartphones");
  const [newProdPrice, setNewProdPrice] = useState<number>(250000);
  const [newProdStock, setNewProdStock] = useState<number>(10);
  const [newProdImageUrl, setNewProdImageUrl] = useState("");

  const handleOpenOrderModal = (product: ProductItem) => {
    setOrderModalProduct(product);
    setQuantity(1);
    setOrderSuccessMsg("");
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderModalProduct || !clientName || !clientPhone) return;

    const res = createMarketplaceOrder({
      productName: orderModalProduct.name,
      unitPrice: orderModalProduct.unitPrice,
      quantity,
      clientName,
      clientPhone,
      clientEmail,
      notes,
    });

    setOrderSuccessMsg(
      `Commande ${res.order.orderNumber} enregistrée ! Prospect créé et Facture brouillon générée dans Gestion.`
    );

    setTimeout(() => {
      setOrderModalProduct(null);
      setOrderSuccessMsg("");
      setClientName("");
      setClientPhone("");
      setClientEmail("");
    }, 2500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewProdImageUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName) return;

    const autoCode = `SKU-${newProdName.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    createProduct({
      code: autoCode,
      name: newProdName,
      slug: newProdName.toLowerCase().replace(/ /g, "-"),
      category: newProdCategory,
      unitPrice: newProdPrice,
      vatRate: 18,
      unit: "Unité",
      stockQuantity: newProdStock,
      imageUrl: newProdImageUrl,
      boutiqueId: company.id,
      visibleOnMarketplace: true,
      status: "active",
    });

    setIsAddProductModalOpen(false);
    setNewProdName("");
    setNewProdImageUrl("");
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        mode="public_store"
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6 pb-16">
          {/* Header Banner */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            {company.bannerUrl && (
              <div className="w-full h-40 md:h-48 bg-slate-200 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={company.bannerUrl}
                  alt="Bannière boutique"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                  {company.logoUrl ? (
                    <div className="w-24 h-24 rounded-2xl bg-white border-2 border-slate-200 shadow-lg overflow-hidden shrink-0 -mt-12 sm:-mt-14 z-10 p-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={company.logoUrl}
                        alt={company.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-24 h-24 rounded-2xl bg-black text-amber-400 flex flex-col items-center justify-center font-black border-2 border-amber-400/40 shadow-lg shrink-0">
                      <span className="text-3xl font-extrabold tracking-tighter">MB</span>
                      <span className="text-[8px] uppercase tracking-widest text-white">Boutique</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                        {company.name}
                      </h1>
                      <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
                        ✓
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                        En ligne
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 max-w-xl leading-relaxed">
                      {company.legalFooter}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-slate-400" />
                        <span>{company.phone}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-slate-400" />
                        <span>{company.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span>{company.city}, {company.country}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setIsAddProductModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Ajouter un produit</span>
                  </button>
                  <button
                    onClick={() => alert(`Contact WhatsApp ouvert pour ${company.phone}`)}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-bold shadow-2xs transition-all"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Contacter le vendeur</span>
                  </button>
                  <button
                    onClick={() => alert(`Vous suivez désormais ${company.name} !`)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30 transition-all active:scale-95"
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>Suivre la boutique</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50">
                  <Truck className="w-4 h-4 text-blue-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Livraison rapide</span>
                    <span className="text-[10px] text-slate-500">Partout au Cameroun</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Produits de qualité</span>
                    <span className="text-[10px] text-slate-500">100% authentiques</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50">
                  <CreditCard className="w-4 h-4 text-purple-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Paiement sécurisé</span>
                    <span className="text-[10px] text-slate-500">Moyens multiples</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-3 rounded-2xl bg-slate-50">
                  <Headphones className="w-4 h-4 text-amber-600 shrink-0" />
                  <div>
                    <span className="font-bold text-slate-900 block">Support 24/7</span>
                    <span className="text-[10px] text-slate-500">À votre écoute</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Filter Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4 overflow-x-auto">
            <div className="flex items-center gap-2 scrollbar-none">
              {["Tous les produits", "Smartphones", "Ordinateurs", "Accessoires", "Imprimantes", "Vêtements"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-purple-600 text-white shadow-md shadow-purple-600/30"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-400 font-semibold whitespace-nowrap hidden sm:block">
              {products.length} articles disponibles dans {company.name}
            </div>
          </div>

          {/* Product Cards Grid (Filtered by company.id!) */}
          {products.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center text-slate-400 space-y-3 border border-slate-200/80">
              <p className="text-sm font-semibold text-slate-600">Aucun produit disponible dans cette boutique.</p>
              <button
                onClick={() => setIsAddProductModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-md shadow-blue-600/30"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter le premier produit</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between p-5 space-y-4 group"
                >
                  <div className="space-y-3">
                    <div className="w-full h-44 rounded-xl bg-slate-100 flex items-center justify-center relative overflow-hidden group-hover:bg-slate-200/60 transition-colors">
                      <span className="px-2.5 py-1 rounded-full bg-white/90 text-slate-700 text-[10px] font-bold absolute top-2 left-2 shadow-2xs z-10">
                        {p.category}
                      </span>
                      <button className="p-2 rounded-full bg-white text-slate-400 hover:text-rose-500 absolute top-2 right-2 shadow-2xs transition-colors z-10">
                        <Heart className="w-4 h-4" />
                      </button>
                      {p.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      ) : (
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-2xl shadow-md">
                          {p.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>

                    <div>
                      <h2 className="font-bold text-slate-900 text-sm group-hover:text-purple-600 transition-colors line-clamp-1">
                        {p.name}
                      </h2>
                      {p.specs && (
                        <div className="space-y-1 mt-2 text-[11px] text-slate-500">
                          {p.specs.map((spec, i) => (
                            <div key={i} className="flex items-center gap-1">
                              <span className="text-slate-300">•</span>
                              <span>{spec}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 space-y-2">
                    <div className="text-lg font-black text-slate-900">
                      {formatCurrency(p.unitPrice)}
                    </div>

                    <button
                      onClick={() => handleOpenOrderModal(p)}
                      className="w-full py-2.5 px-4 rounded-xl border border-purple-200 text-purple-700 hover:bg-purple-600 hover:text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-2xs active:scale-95"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>Commander maintenant</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Modal 1: Commander un produit */}
      {orderModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">
              Commander : {orderModalProduct.name}
            </h3>
            <p className="text-xs text-slate-500">
              Prix unitaire : <span className="font-bold text-purple-600">{formatCurrency(orderModalProduct.unitPrice)}</span>
            </p>

            {orderSuccessMsg ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{orderSuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Votre Nom complet *
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Ex: Alain Mbida"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Téléphone WhatsApp *
                    </label>
                    <input
                      type="text"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="+237 6 90..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Quantité
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Email (Optionnel)
                  </label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="alain@gmail.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Instructions de livraison
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex: Livrer à Douala Akwa avant 16h"
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>

                <div className="flex items-center justify-between pt-2 text-xs font-bold text-slate-900">
                  <span>Total TTC estimé :</span>
                  <span className="text-base text-purple-600 font-black">
                    {formatCurrency(Math.round(orderModalProduct.unitPrice * quantity * 1.18))}
                  </span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setOrderModalProduct(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                  >
                    Valider la commande
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal 2: Ajouter un produit depuis la Marketplace */}
      {isAddProductModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-lg shadow-2xl space-y-4 border border-slate-100">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Ajouter un produit à {company.name}
              </h3>
              <span className="text-[11px] font-bold text-purple-600 bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200">
                Synchronisé Marketplace & Gestion
              </span>
            </div>

            <form onSubmit={handleCreateProductSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Photo du produit
                </label>
                <div className="flex items-center gap-4 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                  <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 flex items-center justify-center overflow-hidden shrink-0 p-1">
                    {newProdImageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={newProdImageUrl} alt="Aperçu" className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-slate-400" />
                    )}
                  </div>
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <label className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-100 inline-flex items-center gap-1.5 shadow-2xs">
                      <Upload className="w-3.5 h-3.5 text-purple-600" />
                      <span>{newProdImageUrl ? "Changer l'image" : "Choisir une image"}</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    <input
                      type="text"
                      value={newProdImageUrl}
                      onChange={(e) => setNewProdImageUrl(e.target.value)}
                      placeholder="Ou coller une URL..."
                      className="w-full px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-[11px] font-medium"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Nom du produit *
                  </label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="Ex: Sac à main en cuir"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Catégorie *</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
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
                    Prix (FCFA) *
                  </label>
                  <input
                    type="number"
                    required
                    step="1000"
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(parseFloat(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Quantité Stock</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(parseInt(e.target.value) || 0)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-emerald-600"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddProductModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                >
                  Enregistrer & Synchroniser
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
