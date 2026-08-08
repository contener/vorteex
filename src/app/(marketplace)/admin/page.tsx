"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  ArrowUpRight,
  Edit,
  ExternalLink,
  Share2,
  Image as ImageIcon,
  Video,
  Plus,
  Building2,
  Check,
} from "lucide-react";
import { useBoutiques, useActiveBoutique, setActiveBoutiqueId, createBoutique } from "@/lib/data/companyStore";
import { useProducts } from "@/lib/data/productsStore";
import { getOrders } from "@/lib/data/ordersStore";
import { getProspects } from "@/lib/data/prospectsStore";
import { formatCurrency } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function MarketplaceAdminBoutiquePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const boutiques = useBoutiques();
  const company = useActiveBoutique();

  const products = useProducts(undefined, undefined, company.id);
  const orders = getOrders();
  const prospects = getProspects();

  const [activeTab, setActiveTab] = useState("Vue d'ensemble");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Store Form State
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Électronique");
  const [newCity, setNewCity] = useState("Douala");
  const [newPhone, setNewPhone] = useState("+237 6 90 00 00 00");

  const handleSelectBoutique = (id: string) => {
    setActiveBoutiqueId(id);
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    createBoutique({
      name: newName,
      category: newCategory,
      city: newCity,
      phone: newPhone,
    });

    setIsCreateModalOpen(false);
    setNewName("");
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
          {/* Top Breadcrumb & Store Selector Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
                <span>Mes boutiques ({boutiques.length})</span>
                <span>/</span>
                <span className="text-slate-700">{company.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {company.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                  En ligne
                </span>
                <Link
                  href={`/store/${company.boutiqueSlug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                >
                  <span>Voir la boutique</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-blue-600/30 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Créer une boutique</span>
              </button>
              <Link
                href={`/store/${company.boutiqueSlug}`}
                className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
              >
                <Eye className="w-4 h-4 text-slate-500" />
                <span>Aperçu public</span>
              </Link>
              <button
                onClick={() => alert("Lien de partage de la boutique copié !")}
                className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 shadow-2xs"
              >
                <Share2 className="w-4 h-4 text-slate-500" />
                <span>Partager</span>
              </button>
            </div>
          </div>

          {/* SECTION: TOUTES MES BOUTIQUES (Multi-boutique Cards Bar) */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                Sélectionner la boutique à gérer ({boutiques.length})
              </h2>
              <span className="text-[11px] text-slate-400 font-medium">
                Cliquez pour basculer la gestion
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {boutiques.map((b) => {
                const isActive = b.id === company.id;
                return (
                  <div
                    key={b.id}
                    onClick={() => handleSelectBoutique(b.id)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-50 to-indigo-50/60 border-blue-500 shadow-md ring-2 ring-blue-500/20"
                        : "bg-slate-50/70 border-slate-200/80 hover:bg-slate-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 shadow-2xs overflow-hidden shrink-0 flex items-center justify-center p-1">
                        {b.logoUrl ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img src={b.logoUrl} alt={b.name} className="w-full h-full object-contain" />
                        ) : (
                          <span className="text-base font-extrabold text-blue-600">
                            {b.name.substring(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5 truncate">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-bold text-slate-900 text-xs truncate">{b.name}</h3>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[9px] font-extrabold uppercase">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate">{b.category} • {b.city}</p>
                        <p className="text-[10px] text-slate-400 font-semibold">{formatCurrency(b.revenueFCFA)} • {b.ordersCount} commandes</p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isActive ? (
                        <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs">
                          <Check className="w-4 h-4" />
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-blue-600 hover:underline">Gérer</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Boutique Profile Banner */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            {company.bannerUrl && (
              <div className="w-full h-36 bg-slate-200 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={company.bannerUrl}
                  alt="Bannière boutique"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="p-6 space-y-6">
              <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  {company.logoUrl ? (
                    <div className="w-20 h-20 rounded-2xl bg-white border-2 border-slate-200 shadow-md overflow-hidden shrink-0 -mt-10 lg:-mt-12 z-10 p-1">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={company.logoUrl}
                        alt={company.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-black text-amber-400 flex flex-col items-center justify-center font-black border-2 border-amber-400/40 shadow-md shrink-0">
                      <span className="text-2xl font-extrabold">MB</span>
                      <span className="text-[7px] uppercase tracking-widest text-white">Boutique</span>
                    </div>
                  )}

                  <div className="space-y-1">
                    <h2 className="font-extrabold text-slate-900 text-lg flex items-center gap-2">
                      {company.name}
                      <Link href="/settings/company">
                        <Edit className="w-3.5 h-3.5 text-slate-400 cursor-pointer hover:text-blue-600" />
                      </Link>
                    </h2>
                    <p className="text-xs text-slate-500 max-w-lg leading-relaxed">
                      {company.legalFooter}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 pt-1 font-medium">
                      <span>Catégorie : <strong>{company.category}</strong></span>
                      <span>Tél : <strong>{company.phone}</strong></span>
                      <span>Ville : <strong>{company.city}, {company.country}</strong></span>
                    </div>
                  </div>
                </div>

                {/* 6 KPI Cards Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 w-full lg:w-auto">
                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Vues</span>
                    <span className="text-base font-black text-slate-900 block">{company.viewsCount.toLocaleString()}</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +18.5%
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Visiteurs</span>
                    <span className="text-base font-black text-slate-900 block">8 752</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +12.3%
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Prospects</span>
                    <span className="text-base font-black text-slate-900 block">{prospects.length + 353}</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +22.1%
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Commandes</span>
                    <span className="text-base font-black text-slate-900 block">{orders.length + company.ordersCount}</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +15.7%
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Chiffre d&apos;aff.</span>
                    <span className="text-xs font-black text-slate-900 block">{formatCurrency(company.revenueFCFA)}</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +23.4%
                    </span>
                  </div>

                  <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100 space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 block uppercase">Produits</span>
                    <span className="text-base font-black text-slate-900 block">{products.length}</span>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
                      <ArrowUpRight className="w-3 h-3" /> +9.1%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="bg-white p-2 rounded-2xl border border-slate-200/80 shadow-xs flex items-center gap-2 overflow-x-auto">
            {["Vue d'ensemble", `Produits (${products.length})`, "Services (7)", "Commandes (125)", "Prospects (356)", "Médias", "Paramètres", "Marketing"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Grid Layout: Main Recent Table & Right Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  Produits récents
                </h2>
                <Link
                  href="/products"
                  className="text-xs font-bold text-blue-600 hover:underline"
                >
                  Voir tous les produits →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="py-3 px-4">Produit</th>
                      <th className="py-3 px-4">Catégorie</th>
                      <th className="py-3 px-4">Prix</th>
                      <th className="py-3 px-4">Stock</th>
                      <th className="py-3 px-4">Vues</th>
                      <th className="py-3 px-4">Statut</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-2">
                          <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-600 font-bold text-xs flex items-center justify-center">
                            {p.name.substring(0, 2)}
                          </div>
                          <span>{p.name}</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-500">{p.category}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {formatCurrency(p.unitPrice)}
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-600">{p.stockQuantity}</td>
                        <td className="py-3.5 px-4 text-slate-500">{p.viewsCount}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                            En ligne
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                    Galerie médias
                  </h2>
                  <button className="text-xs font-bold text-blue-600 hover:underline">
                    Voir tous
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: "8 images", icon: ImageIcon },
                    { label: "12 images", icon: ImageIcon },
                    { label: "6 images", icon: ImageIcon },
                    { label: "4 images", icon: ImageIcon },
                    { label: "9 images", icon: ImageIcon },
                    { label: "3 vidéos", icon: Video },
                  ].map((m, i) => {
                    const Icon = m.icon;
                    return (
                      <div
                        key={i}
                        className="h-20 rounded-xl bg-slate-100 hover:bg-slate-200/80 transition-colors flex flex-col items-center justify-center text-slate-500 text-[10px] font-bold cursor-pointer"
                      >
                        <Icon className="w-5 h-5 mb-1 text-slate-400" />
                        <span>{m.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
                <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                  Activité récente
                </h2>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">Nouvelle commande #COM-1256</span>
                    <span className="text-[10px] text-slate-400">Il y a 10 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">Nouveau prospect enregistré</span>
                    <span className="text-[10px] text-slate-400">Il y a 25 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-emerald-600">Paiement reçu de 250 000 FCFA</span>
                    <span className="text-[10px] text-slate-400">Il y a 1 heure</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Modal: Créer une nouvelle boutique */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">Créer une nouvelle boutique</h3>
                <p className="text-xs text-slate-500">Ajoutez un nouvel espace de vente à votre compte.</p>
              </div>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nom de la boutique *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="Ex: Vorteex Tech Yaoundé"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Catégorie</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  >
                    <option value="Électronique">Électronique</option>
                    <option value="Mode & Luxe">Mode & Luxe</option>
                    <option value="Beauté & Santé">Beauté & Santé</option>
                    <option value="Services Digital">Services Digital</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Ville</label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Téléphone</label>
                <input
                  type="text"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30"
                >
                  Créer la boutique
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
