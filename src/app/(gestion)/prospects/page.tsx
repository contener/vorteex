"use client";

import React, { useState } from "react";
import { Plus, Search, Phone, Mail, Trash2 } from "lucide-react";
import { getProspects, createProspect, updateProspectStatus, deleteProspect } from "@/lib/data/prospectsStore";
import { ProspectStatus } from "@/lib/data/types";
import { formatDate } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function ProspectsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [, setTick] = useState(0);
  const refresh = () => setTick((t) => t + 1);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [sourceRefName, setSourceRefName] = useState("");

  const prospects = getProspects(searchQuery);

  const handleAddProspect = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone) return;

    createProspect({
      fullName,
      email,
      phone,
      source: "manual",
      sourceRefName: sourceRefName || "Prospection directe",
      status: "new",
    });

    setIsModalOpen(false);
    setFullName("");
    setEmail("");
    setPhone("");
    setSourceRefName("");
    refresh();
  };

  const handleStatusChange = (id: string, newStatus: ProspectStatus) => {
    updateProspectStatus(id, newStatus);
    refresh();
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Supprimer le prospect ${name} ?`)) {
      deleteProspect(id);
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
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight">
                Prospects CRM
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Centralisez les demandes entrantes depuis la Marketplace et votre prospection.
              </p>
            </div>

            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Nouveau prospect</span>
            </button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="relative w-full max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par nom, téléphone, email..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800"
              />
            </div>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50/80 text-slate-500 font-semibold border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-6">N° Prospect</th>
                    <th className="py-3.5 px-6">Nom Complet</th>
                    <th className="py-3.5 px-6">Contact</th>
                    <th className="py-3.5 px-6">Origine / Produit</th>
                    <th className="py-3.5 px-6">Date</th>
                    <th className="py-3.5 px-6">Statut</th>
                    <th className="py-3.5 px-6 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {prospects.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-4 px-6 font-mono text-slate-500">{p.prospectNumber}</td>
                      <td className="py-4 px-6 font-bold text-slate-900">{p.fullName}</td>
                      <td className="py-4 px-6 space-y-0.5">
                        <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
                          <Phone className="w-3 h-3 text-slate-400" />
                          <span>{p.phone}</span>
                        </div>
                        {p.email && (
                          <div className="flex items-center gap-1.5 text-slate-500 text-[11px]">
                            <Mail className="w-3 h-3 text-slate-400" />
                            <span>{p.email}</span>
                          </div>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-purple-50 text-purple-700">
                          {p.sourceRefName || p.source}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-500">{formatDate(p.createdAt)}</td>
                      <td className="py-4 px-6">
                        <select
                          value={p.status}
                          onChange={(e) => handleStatusChange(p.id, e.target.value as ProspectStatus)}
                          className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border-none cursor-pointer"
                        >
                          <option value="new">Nouveau</option>
                          <option value="contacted">Contacté</option>
                          <option value="qualified">Qualifié</option>
                          <option value="converted">Converti Client</option>
                          <option value="lost">Perdu</option>
                        </select>
                      </td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => handleDelete(p.id, p.fullName)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-base font-bold text-slate-900">Ajouter un prospect</h3>
            <form onSubmit={handleAddProspect} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Téléphone *</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Produit / Service recherché</label>
                <input
                  type="text"
                  value={sourceRefName}
                  onChange={(e) => setSourceRefName(e.target.value)}
                  placeholder="Ex: iPhone 14 Pro Max"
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
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold shadow-md"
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
