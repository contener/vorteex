"use client";

import React, { useState } from "react";
import { UserCheck, Plus, ShieldCheck, Mail } from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function UsersSettingsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const users = [
    { id: "1", name: "John Doe", email: "admin@vorteex.com", role: "Administrateur", status: "Actif" },
    { id: "2", name: "Marie Ndiaye", email: "marie@entreprise.com", role: "Comptable", status: "Actif" },
  ];

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        mode="app"
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Utilisateurs & Équipe
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Gérez les membres de votre entreprise et leurs accès au SaaS Vorteex.
              </p>
            </div>

            <button
              onClick={() => alert("Invitation d'un nouveau membre...")}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Inviter un utilisateur</span>
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center gap-2 font-bold text-slate-900 text-sm">
              <UserCheck className="w-4 h-4 text-blue-600" />
              <span>Membres de l&apos;entreprise</span>
            </div>

            <div className="divide-y divide-slate-100">
              {users.map((u) => (
                <div key={u.id} className="p-6 flex items-center justify-between gap-4 hover:bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      {u.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h2 className="font-bold text-slate-900 text-sm">{u.name}</h2>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Mail className="w-3.5 h-3.5" />
                        <span>{u.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {u.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
