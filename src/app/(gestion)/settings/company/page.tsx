"use client";

import React, { useState } from "react";
import { Building, Save, CheckCircle2, Upload, Image as ImageIcon } from "lucide-react";
import { useActiveBoutique, updateCompanyProfile } from "@/lib/data/companyStore";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function CompanySettingsPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeBoutique = useActiveBoutique();
  const [profile, setProfile] = React.useState(activeBoutique);
  const [savedSuccess, setSavedSuccess] = useState(false);

  React.useEffect(() => {
    setProfile(activeBoutique);
  }, [activeBoutique]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCompanyProfile(profile);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, logoUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, bannerUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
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

        <main className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Mon entreprise & Boutique
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Configurez le logo, la bannière, les coordonnées et les factures de votre entreprise.
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-600/30 transition-all shrink-0"
            >
              <Save className="w-4 h-4" />
              <span>Enregistrer les modifications</span>
            </button>
          </div>

          {savedSuccess && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Modifications enregistrées ! Votre logo, bannière, factures et boutique sont synchronisés.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Card 1: Logo & Banner Media Section (Visual Brand Identity) */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-purple-600" />
                Logo & Bannière de la boutique & Factures
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Logo Upload Box */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700">
                    Logo Officiel (Factures, Devis, Boutique)
                  </label>
                  
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-center overflow-hidden shrink-0 relative group">
                      {profile.logoUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={profile.logoUrl}
                          alt="Logo entreprise"
                          className="w-full h-full object-contain p-1"
                        />
                      ) : (
                        <span className="text-xl font-extrabold text-blue-600">
                          {profile.name.substring(0, 2).toUpperCase()}
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 flex-1">
                      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-all">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Téléverser logo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          className="hidden"
                        />
                      </label>

                      {profile.logoUrl && (
                        <button
                          type="button"
                          onClick={() => setProfile((p) => ({ ...p, logoUrl: "" }))}
                          className="block text-[11px] font-semibold text-rose-600 hover:underline"
                        >
                          Supprimer le logo
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Ou saisir l&apos;URL de l&apos;image du logo
                    </label>
                    <input
                      type="text"
                      value={profile.logoUrl || ""}
                      onChange={(e) => setProfile({ ...profile, logoUrl: e.target.value })}
                      placeholder="https://domaine.com/logo.png"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>

                {/* Banner Upload Box */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-700">
                    Bannière de couverture (Boutique Vitrine)
                  </label>

                  <div className="space-y-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-full h-20 rounded-xl bg-slate-200 border border-slate-300 shadow-xs overflow-hidden relative">
                      {profile.bannerUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={profile.bannerUrl}
                          alt="Bannière boutique"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold">
                          Bannière par défaut
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-all">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Téléverser bannière</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleBannerUpload}
                          className="hidden"
                        />
                      </label>

                      {profile.bannerUrl && (
                        <button
                          type="button"
                          onClick={() => setProfile((p) => ({ ...p, bannerUrl: "" }))}
                          className="text-[11px] font-semibold text-rose-600 hover:underline"
                        >
                          Réinitialiser
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Ou saisir l&apos;URL de la bannière
                    </label>
                    <input
                      type="text"
                      value={profile.bannerUrl || ""}
                      onChange={(e) => setProfile({ ...profile, bannerUrl: e.target.value })}
                      placeholder="https://domaine.com/banniere.jpg"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Identité légale & Boutique */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Building className="w-4 h-4 text-blue-600" />
                Identité légale & Coordonnées
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Nom de l&apos;entreprise / Boutique *
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    N° Contribuable / NINEA / RCCM
                  </label>
                  <input
                    type="text"
                    value={profile.vatNumber}
                    onChange={(e) => setProfile({ ...profile, vatNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Email professionnel *
                  </label>
                  <input
                    type="email"
                    required
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Téléphone WhatsApp *
                  </label>
                  <input
                    type="text"
                    required
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Adresse du siège social *
                </label>
                <input
                  type="text"
                  required
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>
            </div>

            {/* Card 3: Instructions de paiement & Pied de page */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                Instructions de paiement & Pied de page
              </h2>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Instructions de paiement (Orange Money / Wave / RIB)
                </label>
                <textarea
                  rows={3}
                  value={profile.paymentInstructions}
                  onChange={(e) => setProfile({ ...profile, paymentInstructions: e.target.value })}
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Pied de page légal des factures
                </label>
                <input
                  type="text"
                  value={profile.legalFooter}
                  onChange={(e) => setProfile({ ...profile, legalFooter: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
