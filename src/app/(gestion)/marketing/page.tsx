"use client";

import React, { useState } from "react";
import {
  Plus,
  Copy,
  ExternalLink,
  Send,
  Check,
  Globe,
  Sparkles,
  MessageCircle,
  Megaphone,
} from "lucide-react";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";
import { useActiveBoutique } from "@/lib/data/companyStore";

interface GroupLinkItem {
  id: string;
  name: string;
  url: string;
  platform: "facebook" | "whatsapp" | "telegram";
  membersCount: string;
  addedDate: string;
}

export default function MarketingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeBoutique = useActiveBoutique();

  // Group Links State
  const [groups, setGroups] = useState<GroupLinkItem[]>([
    {
      id: "grp-1",
      name: "Commerçants & Achats Douala Akwa",
      url: "https://facebook.com/groups/commercants-douala",
      platform: "facebook",
      membersCount: "25 400 membres",
      addedDate: "2026-08-01",
    },
    {
      id: "grp-2",
      name: "Vente Flash Smartphones Cameroun",
      url: "https://facebook.com/groups/vente-flash-cameroun",
      platform: "facebook",
      membersCount: "18 200 membres",
      addedDate: "2026-08-02",
    },
    {
      id: "grp-3",
      name: "Offres High-Tech VIP WhatsApp",
      url: "https://chat.whatsapp.com/Gh789KkL0123",
      platform: "whatsapp",
      membersCount: "1 024 membres",
      addedDate: "2026-08-03",
    },
    {
      id: "grp-4",
      name: "Clientèle Privée Vorteex VIP",
      url: "https://chat.whatsapp.com/Jk567Mmn8901",
      platform: "whatsapp",
      membersCount: "850 membres",
      addedDate: "2026-08-04",
    },
    {
      id: "grp-5",
      name: "Boutique Officielle Telegram Channel",
      url: "https://t.me/maboutiqueprincipal_official",
      platform: "telegram",
      membersCount: "5 600 abonnés",
      addedDate: "2026-08-05",
    },
  ]);

  const [copiedMessage, setCopiedMessage] = useState(false);
  const [isAddGroupModalOpen, setIsAddGroupModalOpen] = useState(false);

  // New Group Form State
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupUrl, setNewGroupUrl] = useState("");
  const [newPlatform, setNewPlatform] = useState<"facebook" | "whatsapp" | "telegram">("whatsapp");
  const [newMembersCount, setNewMembersCount] = useState("500 membres");

  const storeUrl = typeof window !== "undefined"
    ? `${window.location.origin}/store/${activeBoutique.boutiqueSlug}`
    : `https://vorteex.com/store/${activeBoutique.boutiqueSlug}`;

  const broadcastMessageTemplate = `🚀 Bienvenue chez ${activeBoutique.name} !
🛍️ Découvrez nos meilleurs articles et nouveautés en ligne.
📲 Visitez notre catalogue officiel : ${storeUrl}
📞 Téléphone / WhatsApp : ${activeBoutique.phone}
📍 ${activeBoutique.city}, ${activeBoutique.country}`;

  const handleCopyMessage = () => {
    navigator.clipboard.writeText(broadcastMessageTemplate);
    setCopiedMessage(true);
    setTimeout(() => setCopiedMessage(false), 2500);
  };

  const handleAddGroupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupName || !newGroupUrl) return;

    const newGrp: GroupLinkItem = {
      id: `grp-${Date.now()}`,
      name: newGroupName,
      url: newGroupUrl,
      platform: newPlatform,
      membersCount: newMembersCount || "500 membres",
      addedDate: new Date().toISOString().split("T")[0],
    };

    setGroups([newGrp, ...groups]);
    setIsAddGroupModalOpen(false);
    setNewGroupName("");
    setNewGroupUrl("");
  };

  const facebookGroups = groups.filter((g) => g.platform === "facebook");
  const whatsappGroups = groups.filter((g) => g.platform === "whatsapp");
  const telegramGroups = groups.filter((g) => g.platform === "telegram");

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
                <Megaphone className="w-3.5 h-3.5" />
                <span>Diffusion & Marketing Multi-Canal • {activeBoutique.name}</span>
              </div>
              <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                Diffusion Marketing & Groupes
              </h1>
              <p className="text-xs text-slate-500">
                Gérez vos liens de groupes Facebook, WhatsApp et Telegram pour diffuser facilement le catalogue de votre boutique.
              </p>
            </div>

            <button
              onClick={() => setIsAddGroupModalOpen(true)}
              className="px-4 py-3 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-purple-600/30 transition-all active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Ajouter un groupe</span>
            </button>
          </div>

          {/* Broadcast Message Copy Box */}
          <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl space-y-4 border border-purple-500/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="font-extrabold text-sm tracking-tight">
                  Message de diffusion prêt à partager
                </h2>
              </div>
              <button
                onClick={handleCopyMessage}
                className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-purple-600/30 transition-all active:scale-95"
              >
                {copiedMessage ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Message copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copier le texte de diffusion</span>
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs text-slate-200 font-mono leading-relaxed whitespace-pre-wrap">
              {broadcastMessageTemplate}
            </div>
          </div>

          {/* 3 GROUP LIST CARDS: FACEBOOK, WHATSAPP, TELEGRAM */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* CARD 1: GROUPES FACEBOOK */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">Groupes Facebook</h3>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {facebookGroups.length} groupe(s) enregistrés
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                    Facebook
                  </span>
                </div>

                <div className="space-y-3">
                  {facebookGroups.map((grp) => (
                    <div
                      key={grp.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 hover:bg-slate-100/70 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">{grp.name}</h4>
                          <span className="text-[10px] text-slate-500 font-medium">{grp.membersCount}</span>
                        </div>
                        <a
                          href={grp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Ouvrir le groupe"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <button
                        onClick={() => {
                          handleCopyMessage();
                          window.open(grp.url, "_blank");
                        }}
                        className="w-full py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-all"
                      >
                        <Send className="w-3 h-3" />
                        <span>Diffuser sur ce groupe</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setNewPlatform("facebook");
                  setIsAddGroupModalOpen(true);
                }}
                className="w-full py-2 px-3 rounded-xl border border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold flex items-center justify-center gap-1.5 pt-4"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter un groupe Facebook</span>
              </button>
            </div>

            {/* CARD 2: GROUPES WHATSAPP */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">Groupes WhatsApp</h3>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {whatsappGroups.length} groupe(s) enregistrés
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                    WhatsApp
                  </span>
                </div>

                <div className="space-y-3">
                  {whatsappGroups.map((grp) => (
                    <div
                      key={grp.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 hover:bg-slate-100/70 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">{grp.name}</h4>
                          <span className="text-[10px] text-slate-500 font-medium">{grp.membersCount}</span>
                        </div>
                        <a
                          href={grp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-emerald-600 hover:bg-emerald-50 transition-colors"
                          title="Ouvrir le groupe"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <button
                        onClick={() => {
                          handleCopyMessage();
                          window.open(grp.url, "_blank");
                        }}
                        className="w-full py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-all"
                      >
                        <Send className="w-3 h-3" />
                        <span>Diffuser sur ce groupe</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setNewPlatform("whatsapp");
                  setIsAddGroupModalOpen(true);
                }}
                className="w-full py-2 px-3 rounded-xl border border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold flex items-center justify-center gap-1.5 pt-4"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter un groupe WhatsApp</span>
              </button>
            </div>

            {/* CARD 3: GROUPES TELEGRAM */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs p-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center font-bold">
                      <Send className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-slate-900 text-sm">Groupes Telegram</h3>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {telegramGroups.length} canal/groupe(s)
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[10px] font-bold">
                    Telegram
                  </span>
                </div>

                <div className="space-y-3">
                  {telegramGroups.map((grp) => (
                    <div
                      key={grp.id}
                      className="p-3 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 hover:bg-slate-100/70 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="font-bold text-slate-900 text-xs">{grp.name}</h4>
                          <span className="text-[10px] text-slate-500 font-medium">{grp.membersCount}</span>
                        </div>
                        <a
                          href={grp.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-white border border-slate-200 text-sky-600 hover:bg-sky-50 transition-colors"
                          title="Ouvrir le canal Telegram"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <button
                        onClick={() => {
                          handleCopyMessage();
                          window.open(grp.url, "_blank");
                        }}
                        className="w-full py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-2xs transition-all"
                      >
                        <Send className="w-3 h-3" />
                        <span>Diffuser sur ce groupe</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setNewPlatform("telegram");
                  setIsAddGroupModalOpen(true);
                }}
                className="w-full py-2 px-3 rounded-xl border border-dashed border-slate-300 text-slate-600 hover:bg-slate-50 text-xs font-bold flex items-center justify-center gap-1.5 pt-4"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Ajouter un canal Telegram</span>
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* Modal: Ajouter un nouveau lien de groupe */}
      {isAddGroupModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl space-y-4 border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900">
              Ajouter un groupe de diffusion
            </h3>

            <form onSubmit={handleAddGroupSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Plateforme *
                </label>
                <select
                  value={newPlatform}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setNewPlatform(e.target.value as "facebook" | "whatsapp" | "telegram")
                  }
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-900"
                >
                  <option value="facebook">Facebook Group</option>
                  <option value="whatsapp">WhatsApp Group / Channel</option>
                  <option value="telegram">Telegram Channel / Group</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nom du groupe / canal *
                </label>
                <input
                  type="text"
                  required
                  value={newGroupName}
                  onChange={(e) => setNewGroupName(e.target.value)}
                  placeholder="Ex: Achats & Ventes Yaoundé VIP"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Lien d&apos;invitation / URL du groupe *
                </label>
                <input
                  type="url"
                  required
                  value={newGroupUrl}
                  onChange={(e) => setNewGroupUrl(e.target.value)}
                  placeholder="https://chat.whatsapp.com/... ou facebook.com/groups/..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nombre de membres / abonnés estimé
                </label>
                <input
                  type="text"
                  value={newMembersCount}
                  onChange={(e) => setNewMembersCount(e.target.value)}
                  placeholder="Ex: 5 000 membres"
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddGroupModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                >
                  Enregistrer le groupe
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
