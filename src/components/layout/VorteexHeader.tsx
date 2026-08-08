"use client";

import React, { useState } from "react";
import {
  Menu,
  Search,
  Plus,
  Bell,
  ChevronDown,
  Home,
  Check,
  Sparkles,
  Building2,
  Upload,
  LogIn,
  UserPlus,
  X,
  Lock,
  Mail,
  User as UserIcon,
  Phone,
  Store,
} from "lucide-react";
import Link from "next/link";
import { useMessage } from "@/context/MessageContext";
import { useAuth } from "@/context/AuthContext";
import { usePathname, useRouter } from "next/navigation";
import {
  useBoutiques,
  useActiveBoutique,
  setActiveBoutiqueId,
  createBoutique,
} from "@/lib/data/companyStore";

interface VorteexHeaderProps {
  onOpenMobileMenu?: () => void;
}

export function VorteexHeader({ onOpenMobileMenu }: VorteexHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, user, loading, signUp, signIn, signOut } = useAuth();

  const boutiques = useBoutiques();
  const activeBoutique = useActiveBoutique();

  const [isStoreDropdownOpen, setIsStoreDropdownOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // Auth Modal State (Connexion & Inscription)
  const [authModalType, setAuthModalType] = useState<"login" | "signup" | null>(null);
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPhone, setAuthPhone] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authBoutiqueName, setAuthBoutiqueName] = useState("");
  const [authSuccessMsg, setAuthSuccessMsg] = useState("");

  // New Boutique Form State
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Électronique");
  const [newCity, setNewCity] = useState("Douala");
  const [newPhone, setNewPhone] = useState("+237 6 90 00 00 00");
  const [newEmail, setNewEmail] = useState("boutique@vorteex.cm");
  const [newLogoUrl, setNewLogoUrl] = useState("");
  const [newBannerUrl, setNewBannerUrl] = useState("");

  const handleSelectBoutique = (id: string) => {
    const selected = setActiveBoutiqueId(id);
    setIsStoreDropdownOpen(false);
    if (pathname.startsWith("/store")) {
      router.push(`/store/${selected.boutiqueSlug}`);
    }
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    createBoutique({
      name: newName,
      category: newCategory,
      city: newCity,
      phone: newPhone,
      email: newEmail,
      logoUrl: newLogoUrl,
      bannerUrl: newBannerUrl,
    });

    setIsCreateModalOpen(false);
    setIsStoreDropdownOpen(false);
    setNewName("");
  };

  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authModalType === "signup") {
      // Sign up with email/password using Supabase
      const { data, error } = await signUp(authEmail, authPassword);
      if (error) {
        setAuthSuccessMsg(error.message);
        return;
      }
      setAuthSuccessMsg(`Bienvenue ${authName || 'Utilisateur'} ! Votre compte a été créé.`);
    } else {
      // Sign in with email/password using Supabase
      const { data, error } = await signIn(authEmail, authPassword);
      if (error) {
        setAuthSuccessMsg(error.message);
        return;
      }
      setAuthSuccessMsg(`Bienvenue à nouveau, ${data.user?.email}!`);
    }
    // Close modal after short delay
    setTimeout(() => {
      setAuthModalType(null);
      setAuthSuccessMsg("");
      setAuthName("");
      setAuthEmail("");
      setAuthPassword("");
    }, 1500);
  };
    

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewLogoUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewBannerUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const getTitleFromPath = (path: string) => {
    if (path === "/" || path === "/hub") return "Bienvenue sur Vorteex";
    if (path.startsWith("/store")) return `Marketplace > ${activeBoutique.name}`;
    if (path.startsWith("/admin")) return `Mes boutiques > ${activeBoutique.name}`;

    if (path.startsWith("/invoices/new")) return "Créer une facture";
    if (path.startsWith("/invoices/") && path.endsWith("/edit")) return "Modifier la facture";
    if (path.startsWith("/invoices/")) return "Détail de la facture";
    if (path.startsWith("/invoices")) return "Factures";

    if (path.startsWith("/quotes/new")) return "Créer un devis";
    if (path.startsWith("/quotes/")) return "Détail du devis";
    if (path.startsWith("/quotes")) return "Devis";

    if (path.startsWith("/clients")) return "Clients";
    if (path.startsWith("/prospects")) return "Prospects CRM";
    if (path.startsWith("/products")) return "Produits & Services";
    if (path.startsWith("/payments")) return "Paiements";
    if (path.startsWith("/expenses")) return "Dépenses";
    if (path.startsWith("/reports")) return "Rapports Financiers";

    if (path.startsWith("/settings/company")) return "Paramètres - Mon entreprise";
    if (path.startsWith("/settings/users")) return "Paramètres - Utilisateurs";
    if (path.startsWith("/settings/subscription")) return "Paramètres - Abonnement";
    if (path.startsWith("/settings/integrations")) return "Paramètres - Intégrations";

    return "Tableau de bord";
  };

  const title = getTitleFromPath(pathname);

  return (
    <>
      <header className="sticky top-0 z-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
        {/* Left: Mobile Toggle, Home Link & Store Dropdown */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition-colors"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link
            href="/"
            className="p-2 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors flex items-center gap-1.5 text-xs font-semibold shrink-0"
            title="Accueil Vorteex"
          >
            <Home className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">Accueil</span>
          </Link>
          <span className="text-slate-300">/</span>

          {/* Active Boutique Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsStoreDropdownOpen(!isStoreDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-bold text-slate-800 transition-all shadow-2xs"
            >
              <div className="w-5 h-5 rounded-md bg-purple-600 text-white flex items-center justify-center text-[10px] font-black shrink-0">
                {activeBoutique.name.substring(0, 2).toUpperCase()}
              </div>
              <span className="max-w-[130px] sm:max-w-[180px] truncate">{activeBoutique.name}</span>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
            </button>

            {isStoreDropdownOpen && (
              <div className="absolute left-0 mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl z-30 p-2 space-y-2 text-left">
                <div className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-100 flex items-center justify-between">
                  <span>Mes Boutiques ({boutiques.length})</span>
                  <Sparkles className="w-3 h-3 text-purple-600" />
                </div>

                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {boutiques.map((b) => {
                    const isCurrent = b.id === activeBoutique.id;
                    return (
                      <button
                        key={b.id}
                        onClick={() => handleSelectBoutique(b.id)}
                        className={`w-full p-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                          isCurrent
                            ? "bg-purple-50 text-purple-900 border border-purple-200"
                            : "text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center text-[10px] font-bold shrink-0">
                            {b.name.substring(0, 2).toUpperCase()}
                          </div>
                          <div className="truncate text-left">
                            <span className="block font-bold text-slate-900 truncate">{b.name}</span>
                            <span className="text-[10px] text-slate-400 block truncate">
                              {b.city} • {b.category}
                            </span>
                          </div>
                        </div>

                        {isCurrent && <Check className="w-4 h-4 text-purple-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-2 border-t border-slate-100 space-y-1">
                  <button
                    onClick={() => {
                      setIsStoreDropdownOpen(false);
                      setIsCreateModalOpen(true);
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-blue-600/30 transition-all"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Créer une nouvelle boutique</span>
                  </button>

                  <Link
                    href="/admin"
                    onClick={() => setIsStoreDropdownOpen(false)}
                    className="block text-center py-1.5 text-[11px] font-bold text-blue-600 hover:underline"
                  >
                    Gérer toutes mes boutiques →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <h1 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight hidden lg:block">
            {title}
          </h1>
        </div>

        {/* Right: Search, Auth Buttons (Connexion / S'inscrire), User Profile */}
        <div className="flex items-center gap-3 md:gap-4">
          {/* Search Bar */}
          <div className="relative hidden xl:flex items-center">
            <Search className="w-4 h-4 absolute left-3 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="w-40 lg:w-48 pl-9 pr-12 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
            <kbd className="absolute right-2.5 px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 bg-white border border-slate-200 rounded-md shadow-2xs">
              Ctrl K
            </kbd>
          </div>

          {/* AUTH BUTTONS: Connexion & S'inscrire */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setAuthModalType("login")}
              className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold transition-all shadow-2xs flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5 text-blue-600" />
              <span>Connexion</span>
            </button>

            <button
              onClick={() => setAuthModalType("signup")}
              className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-md shadow-purple-600/30 flex items-center gap-1.5 active:scale-95"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>S&apos;inscrire</span>
            </button>
          </div>

          {/* Quick Add Button */}
          <Link
            href="/invoices/new"
            className="w-9 h-9 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-600/30 transition-all active:scale-95 shrink-0 hidden sm:flex"
            title="Créer une nouvelle facture"
          >
            <Plus className="w-5 h-5" />
          </Link>

          {/* Notifications Button */}
          {/* Notifications Button with dynamic unread count */}
          {(() => {
            const { messages } = useMessage();
            const totalUnread = Object.values(messages).flat().filter(m => !m.read).length;
            return (
              <button className="relative p-2 text-slate-600 hover:bg-slate-100 rounded-full transition-colors shrink-0 hidden sm:flex">
                <Bell className="w-5 h-5" />
                {totalUnread > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                    {totalUnread}
                  </span>
                )}
              </button>
            );
          })()}


          {/* User Profile */}
          <div className="flex items-center gap-2 pl-2 border-l border-slate-200 shrink-0 hidden md:flex">
            <div className="flex flex-col text-right hidden xl:block">
              <span className="text-xs font-bold text-slate-900 leading-tight">
                John Doe
              </span>
              <span className="text-[11px] text-slate-500 font-medium leading-tight">
                Administrateur
              </span>
            </div>
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center ring-2 ring-blue-100 shadow-sm">
              JD
            </div>
          </div>
        </div>
      </header>

      {/* Modal 1: Auth (Connexion / S'inscrire) */}
      {authModalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl space-y-5 border border-slate-100 relative">
            <button
              onClick={() => setAuthModalType(null)}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-full absolute top-5 right-5"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold mb-3">
                {authModalType === "signup" ? (
                  <UserPlus className="w-6 h-6" />
                ) : (
                  <LogIn className="w-6 h-6" />
                )}
              </div>
              <h3 className="text-xl font-extrabold text-slate-900">
                {authModalType === "signup"
                  ? "Créer un compte Vorteex 🚀"
                  : "Connexion à votre espace Vorteex"}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {authModalType === "signup"
                  ? "Rejoignez la plateforme et créez votre boutique principale en quelques secondes."
                  : "Accédez à vos boutiques, factures, devis et espace client."}
              </p>
            </div>

            {authSuccessMsg ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{authSuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleAuthSubmit} className="space-y-3">
                {authModalType === "signup" && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Nom complet *
                    </label>
                    <div className="relative">
                      <UserIcon className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                      <input
                        type="text"
                        required
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Ex: Alain Mbida"
                        className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Adresse Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="alain@gmail.com"
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                    />
                  </div>
                </div>

                {authModalType === "signup" && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Numéro Téléphone (WhatsApp) *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={authPhone}
                          onChange={(e) => setAuthPhone(e.target.value)}
                          placeholder="+237 6 90 00 00 00"
                          className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        Nom de votre première boutique *
                      </label>
                      <div className="relative">
                        <Store className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={authBoutiqueName}
                          onChange={(e) => setAuthBoutiqueName(e.target.value)}
                          placeholder="Ex: Mbida Tech Store"
                          className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Mot de passe *
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                    <input
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-md shadow-purple-600/30 transition-all active:scale-95 pt-3"
                >
                  {authModalType === "signup"
                    ? "Créer mon compte & ma boutique →"
                    : "Se connecter à mon compte →"}
                </button>

                <div className="text-center pt-2 text-xs text-slate-500">
                  {authModalType === "signup" ? (
                    <span>
                      Vous avez déjà un compte ?{" "}
                      <button
                        type="button"
                        onClick={() => setAuthModalType("login")}
                        className="font-bold text-purple-600 hover:underline"
                      >
                        Se connecter
                      </button>
                    </span>
                  ) : (
                    <span>
                      Pas encore de compte ?{" "}
                      <button
                        type="button"
                        onClick={() => setAuthModalType("signup")}
                        className="font-bold text-purple-600 hover:underline"
                      >
                        Créer un compte
                      </button>
                    </span>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Modal 2: Créer une nouvelle boutique */}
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

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Téléphone</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Logo boutique
                  </label>
                  <label className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-200 flex items-center gap-1.5 justify-center">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{newLogoUrl ? "Chargé ✓" : "Choisir logo"}</span>
                    <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                  </label>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Bannière boutique
                  </label>
                  <label className="px-3 py-2 rounded-xl bg-slate-100 border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer hover:bg-slate-200 flex items-center gap-1.5 justify-center">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{newBannerUrl ? "Chargé ✓" : "Choisir bannière"}</span>
                    <input type="file" accept="image/*" onChange={handleBannerUpload} className="hidden" />
                  </label>
                </div>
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
    </>
  );
}
