"use client";

import React, { useState } from "react";
import { Globe, CheckCircle2 } from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function IntegrationsSettingsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const integrations = [
    {
      id: "resend",
      name: "Resend Emailing",
      description: "Service d'envoi d'emails transactionnels pour distribuer vos factures PDF.",
      connected: true,
    },
    {
      id: "wave",
      name: "Wave Mobile Money",
      description: "Paiement direct via QR Code et lien Wave Sénégal / Côte d'Ivoire.",
      connected: false,
    },
    {
      id: "om",
      name: "Orange Money API",
      description: "Intégration du guichet de paiement Orange Money (XOF / XAF).",
      connected: false,
    },
    {
      id: "excel",
      name: "Export Comptable Excel / QuickBooks",
      description: "Exportation automatique du journal des ventes et des créances.",
      connected: true,
    },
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
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Intégrations & API
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Connectez Vorteex aux outils et moyens de paiement tiers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {integrations.map((item) => (
              <div
                key={item.id}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xs">
                        <Globe className="w-4 h-4" />
                      </div>
                      <h2 className="font-bold text-slate-900 text-sm">{item.name}</h2>
                    </div>

                    {item.connected ? (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Connecté
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold">
                        Disponible
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
                </div>

                <button
                  onClick={() => alert(`Configuration de l'intégration ${item.name}`)}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                    item.connected
                      ? "bg-slate-100 text-slate-700 hover:bg-slate-200"
                      : "bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-600/30"
                  }`}
                >
                  {item.connected ? "Configurer" : "Activer l'intégration"}
                </button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
