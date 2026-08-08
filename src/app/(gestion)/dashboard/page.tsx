"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, ArrowUpRight, ShoppingBag, Store } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import { getInvoices } from "@/lib/data/invoicesStore";
import { useActiveBoutique } from "@/lib/data/companyStore";
import { useProducts } from "@/lib/data/productsStore";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function GestionDashboardPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const company = useActiveBoutique();

  const invoices = getInvoices();
  
  // Dynamic product list synchronized with company.id
  const products = useProducts(undefined, undefined, company.id);

  const totalBilled = invoices.reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalPaid = invoices.filter((i) => i.status === "paid").reduce((acc, inv) => acc + inv.totalAmount, 0);
  const totalOverdue = invoices.filter((i) => i.status === "overdue").reduce((acc, inv) => acc + inv.totalAmount, 0);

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
                <span>Boutique en cours :</span>
                <span className="font-bold underline">{company.name}</span>
                <span className="text-slate-400">({company.city} • {company.category})</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Tableau de bord de Gestion
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Vue d&apos;ensemble de la facturation, créances et catalogue produits de <strong>{company.name}</strong>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Link
                href="/products"
                className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 font-bold text-xs flex items-center gap-2 hover:bg-slate-50 shadow-2xs"
              >
                <ShoppingBag className="w-4 h-4 text-blue-600" />
                <span>Gérer le catalogue ({products.length})</span>
              </Link>
              <Link
                href="/invoices/new"
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-md shadow-blue-600/30"
              >
                <Plus className="w-4 h-4" />
                <span>Nouvelle facture</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Chiffre d&apos;affaires Total
              </span>
              <div className="text-2xl font-black text-slate-900">
                {formatCurrency(totalBilled)}
              </div>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold">
                <ArrowUpRight className="w-4 h-4" />
                <span>+15.2% vs mois dernier</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Total Encaissé
              </span>
              <div className="text-2xl font-black text-emerald-600">
                {formatCurrency(totalPaid)}
              </div>
              <p className="text-[11px] text-slate-400">Paiements validés</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Créances en retard
              </span>
              <div className="text-2xl font-black text-rose-600">
                {formatCurrency(totalOverdue)}
              </div>
              <p className="text-[11px] text-rose-500 font-medium">Relances requises</p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Produits en Stock
              </span>
              <div className="text-2xl font-black text-blue-600">
                {products.length} Articles
              </div>
              <p className="text-[11px] text-slate-400">Catalogue {company.name}</p>
            </div>
          </div>

          {/* Section: Produits Récents de la Boutique */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 tracking-tight">
                  Produits récents de {company.name}
                </h2>
                <p className="text-xs text-slate-500">
                  Articles et stocks synchronisés avec la Marketplace pour cette boutique.
                </p>
              </div>
              <Link href="/products" className="text-xs font-bold text-blue-600 hover:underline">
                Voir tout le catalogue →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">Produit</th>
                    <th className="py-3 px-4">Code SKU</th>
                    <th className="py-3 px-4">Catégorie</th>
                    <th className="py-3 px-4">Prix Unitaire</th>
                    <th className="py-3 px-4">Stock Restant</th>
                    <th className="py-3 px-4">Statut Marketplace</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {products.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400">
                        Aucun produit enregistré pour {company.name}.
                      </td>
                    </tr>
                  ) : (
                    products.slice(0, 5).map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-slate-900 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                            {p.imageUrl ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover rounded-lg" />
                            ) : (
                              <span className="font-extrabold text-blue-600 text-xs">
                                {p.name.substring(0, 2).toUpperCase()}
                              </span>
                            )}
                          </div>
                          <span>{p.name}</span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-400 font-mono text-[11px]">{p.code}</td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 text-blue-700">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-900">
                          {formatCurrency(p.unitPrice)}
                        </td>
                        <td className="py-3.5 px-4 font-extrabold text-emerald-600">
                          {p.stockQuantity} unités
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
                            En ligne ({company.name})
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section: Dernières Factures */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                Dernières Factures
              </h2>
              <Link href="/invoices" className="text-xs font-bold text-blue-600 hover:underline">
                Voir toutes les factures →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3 px-4">N° Facture</th>
                    <th className="py-3 px-4">Client</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4">Montant Total</th>
                    <th className="py-3 px-4">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-blue-600">
                        <Link href={`/invoices/${inv.id}`}>{inv.invoiceNumber}</Link>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900">{inv.clientName}</td>
                      <td className="py-3.5 px-4 text-slate-500">{formatDate(inv.issueDate)}</td>
                      <td className="py-3.5 px-4 font-extrabold text-slate-900">
                        {formatCurrency(inv.totalAmount)}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700">
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
