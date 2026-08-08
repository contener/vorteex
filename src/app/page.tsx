"use client";

import React, { useState, useEffect } from "react";
import { MessageModal } from '@/components/MessageModal';
import { useMessage } from '@/context/MessageContext';
import {
  Store,
  Share2,
  Filter,
  ShoppingBag,
  Sparkles,
  MapPin,
  Heart,
  Play,
  X,
  MessageSquare,
  Plus,
  Video,
  Check,
  Upload,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Volume2,
  VolumeX,
  ArrowUp,
  ArrowDown,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { useBoutiques, toggleFollowBoutique } from "@/lib/data/companyStore";
import { BoutiqueProfile, StoryItem } from "@/lib/data/types";
import { getProducts } from "@/lib/data/productsStore";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function GlobalMarketplaceHomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const allBoutiques = useBoutiques();

  // Message modal state
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [selectedBoutiqueId, setSelectedBoutiqueId] = useState<string | null>(null);
  const { addMessage, getUnreadCount } = useMessage();
  // removed duplicate state declarations

  // Filter ONLY Primary / Main Boutiques of each user (isDefault: true)
  const mainBoutiques = allBoutiques.filter((b) => b.isDefault);

  const [selectedCategory, setSelectedCategory] = useState("Toutes les catégories");
  const [copiedBoutiqueId, setCopiedBoutiqueId] = useState<string | null>(null);
  const [comparedBoutiqueIds, setComparedBoutiqueIds] = useState<string[]>([]);
  const [followedBoutiqueIds, setFollowedBoutiqueIds] = useState<string[]>([]);

  // Story Modal State
  const [activeStoryBoutique, setActiveStoryBoutique] = useState<BoutiqueProfile | null>(null);
  const [currentStoryIndex, setCurrentStoryIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false); // Default sound ON
  const [storyVersion, setStoryVersion] = useState(0); // Trigger forced re-render for additions/deletions/swaps

  // Story Creation State
  const [isAddStoryModalOpen, setIsAddStoryModalOpen] = useState(false);
  const [storyMediaType, setStoryMediaType] = useState<"video" | "image">("video");
  const [newStoryVideoUrl, setNewStoryVideoUrl] = useState("");
  const [newStoryImageUrl, setNewStoryImageUrl] = useState("");
  const [newStoryCaption, setNewStoryCaption] = useState("");
  const [mediaFileName, setMediaFileName] = useState("");
  const [storySuccessMsg, setStorySuccessMsg] = useState("");

  // Helper: Filter valid stories (< 24 hours old) sorted by order
  const getActiveValidStories = (boutique: BoutiqueProfile): StoryItem[] => {
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
    const now = Date.now();

    let storiesList = boutique.stories || [];

    // Legacy single story fallback
    if (storiesList.length === 0 && (boutique.storyVideoUrl || boutique.storyImageUrl)) {
      storiesList = [
        {
          id: "st-legacy",
          type: boutique.storyImageUrl ? "image" : "video",
          url: (boutique.storyImageUrl || boutique.storyVideoUrl)!,
          caption: boutique.storyCaption || "⚡ Découvrir notre boutique",
          createdAt: new Date().toISOString(),
          order: 1,
        },
      ];
    }

    // Filter out stories older than 24 hours (1 day)
    const valid = storiesList.filter((s) => {
      const storyTime = new Date(s.createdAt).getTime();
      return now - storyTime < TWENTY_FOUR_HOURS_MS;
    });

    return valid.sort((a, b) => a.order - b.order);
  };

  // Reset index when active boutique changes
  useEffect(() => {
    setCurrentStoryIndex(0);
  }, [activeStoryBoutique?.id]);

  // Available Categories
  const categoriesList = [
    "Toutes les catégories",
    "Électronique & High-Tech",
    "Vêtements & Accessoires",
    "Services Informatiques & Réparation",
    "Santé & Beauté",
    "Maison & Déco",
  ];

  // Filtered Main Boutiques by category
  const filteredMainBoutiques = mainBoutiques.filter((b) => {
    if (selectedCategory === "Toutes les catégories") return true;
    return b.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleShareBoutique = (slug: string, id: string) => {
    const url = `${window.location.origin}/store/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedBoutiqueId(id);
    setTimeout(() => setCopiedBoutiqueId(null), 2500);
  };

  const handleToggleCompare = (id: string) => {
    if (comparedBoutiqueIds.includes(id)) {
      setComparedBoutiqueIds(comparedBoutiqueIds.filter((item) => item !== id));
    } else {
      setComparedBoutiqueIds([...comparedBoutiqueIds, id]);
    }
  };

  const handleFollowBoutique = (id: string) => {
    toggleFollowBoutique(id);
    if (!followedBoutiqueIds.includes(id)) {
      setFollowedBoutiqueIds([...followedBoutiqueIds, id]);
    }
  };

  // Upload Handler for both Video (1 min max) and Image files
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setMediaFileName(file.name);
      const isImg = file.type.startsWith("image/");
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (isImg) {
          setStoryMediaType("image");
          setNewStoryImageUrl(result);
          setNewStoryVideoUrl("");
        } else {
          setStoryMediaType("video");
          setNewStoryVideoUrl(result);
          setNewStoryImageUrl("");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddStorySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStoryBoutique) return;

    const currentStoriesList = activeStoryBoutique.stories || [];

    const newMediaUrl =
      storyMediaType === "image"
        ? newStoryImageUrl
        : newStoryVideoUrl || "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-40760-large.mp4";

    const newStory: StoryItem = {
      id: `st-${Date.now()}`,
      type: storyMediaType,
      url: newMediaUrl,
      caption: newStoryCaption || "⚡ Découvrez nos produits exclusifs sur notre boutique !",
      createdAt: new Date().toISOString(), // Valid for 24 hours
      order: currentStoriesList.length + 1,
    };

    const updatedStories = [...currentStoriesList, newStory];
    updatedStories.forEach((st, idx) => {
      st.order = idx + 1;
    });

    const updatedBoutique: BoutiqueProfile = {
      ...activeStoryBoutique,
      stories: updatedStories,
      hasActiveStory: true,
    };

    // Update active state with new object reference
    setActiveStoryBoutique(updatedBoutique);
    setStoryVersion((v) => v + 1);

    setStorySuccessMsg("Votre nouvelle Story a été publiée ! Valable 24 heures. ✓");

    setTimeout(() => {
      setIsAddStoryModalOpen(false);
      setStorySuccessMsg("");
      setMediaFileName("");
      setNewStoryCaption("");
      setNewStoryVideoUrl("");
      setNewStoryImageUrl("");
      setCurrentStoryIndex(updatedStories.length - 1);
    }, 1500);
  };

  // Delete current story from boutique
  const handleDeleteCurrentStory = () => {
    if (!activeStoryBoutique) return;
    const stories = getActiveValidStories(activeStoryBoutique);
    const storyToDelete = stories[currentStoryIndex];
    if (!storyToDelete) return;

    const updatedStories = stories.filter((s) => s.id !== storyToDelete.id);
    updatedStories.forEach((st, idx) => {
      st.order = idx + 1;
    });

    if (updatedStories.length === 0) {
      setActiveStoryBoutique(null);
    } else {
      const updatedBoutique: BoutiqueProfile = {
        ...activeStoryBoutique,
        stories: updatedStories,
        hasActiveStory: updatedStories.length > 0,
      };
      setActiveStoryBoutique(updatedBoutique);
      setCurrentStoryIndex((prev) => Math.max(0, Math.min(prev, updatedStories.length - 1)));
    }
    setStoryVersion((v) => v + 1);
  };

  // Move story up/down in chronological order with instant array element swap
  const handleMoveStoryOrder = (direction: "up" | "down") => {
    if (!activeStoryBoutique) return;
    const stories = getActiveValidStories(activeStoryBoutique);
    const updated = [...stories];

    if (direction === "up" && currentStoryIndex > 0) {
      const temp = updated[currentStoryIndex];
      updated[currentStoryIndex] = updated[currentStoryIndex - 1];
      updated[currentStoryIndex - 1] = temp;

      updated.forEach((st, idx) => {
        st.order = idx + 1;
      });

      const updatedBoutique: BoutiqueProfile = {
        ...activeStoryBoutique,
        stories: updated,
      };
      setActiveStoryBoutique(updatedBoutique);
      setCurrentStoryIndex(currentStoryIndex - 1);
      setStoryVersion((v) => v + 1);
    } else if (direction === "down" && currentStoryIndex < updated.length - 1) {
      const temp = updated[currentStoryIndex];
      updated[currentStoryIndex] = updated[currentStoryIndex + 1];
      updated[currentStoryIndex + 1] = temp;

      updated.forEach((st, idx) => {
        st.order = idx + 1;
      });

      const updatedBoutique: BoutiqueProfile = {
        ...activeStoryBoutique,
        stories: updated,
      };
      setActiveStoryBoutique(updatedBoutique);
      setCurrentStoryIndex(currentStoryIndex + 1);
      setStoryVersion((v) => v + 1);
    }
  };

  const activeStories = activeStoryBoutique ? getActiveValidStories(activeStoryBoutique) : [];
  const currentStoryItem = activeStories[currentStoryIndex] || activeStories[0];

  // Calculate remaining time for 24h expiration
  const getRemainingHours = (createdAtStr: string) => {
    if (!createdAtStr) return "24h";
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;
    const elapsed = Date.now() - new Date(createdAtStr).getTime();
    const remainingMs = Math.max(0, TWENTY_FOUR_HOURS_MS - elapsed);
    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const mins = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    if (hours > 0) return `${hours}h ${mins}m restantes`;
    return `${mins}m restantes`;
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        {/* Message Modal */}
        {selectedBoutiqueId && (
          <MessageModal
            boutiqueId={selectedBoutiqueId}
            open={messageModalOpen}
            onClose={() => setMessageModalOpen(false)}
          />
        )}

        <main className="p-4 md:p-6 max-w-7xl mx-auto w-full space-y-6 pb-16">
          {/* Top Hero Banner */}
          <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 p-6 md:p-8 text-white shadow-xl overflow-hidden border border-purple-500/20">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 -mb-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-4 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                <span>Marketplace VORTEEX • Vitrines Officielle</span>
              </div>

              <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">
                Toutes vos boutiques en un seul endroit 🚀
              </h1>

              <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-normal">
                Découvrez la boutique principale de chaque vendeur certifié sur la plateforme Vorteex. Regardez les Stories vidéos (avec son) et photos (valables 24h), visitez les catalogues et achetez en toute confiance.
              </p>

              {/* Marketing Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1 text-xs">
                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold shrink-0 text-xs">
                    ⚡
                  </div>
                  <div>
                    <span className="font-bold text-white block">Trouvez des clients</span>
                    <span className="text-[10px] text-slate-400">Visibilité maximale</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold shrink-0 text-xs">
                    🛍️
                  </div>
                  <div>
                    <span className="font-bold text-white block">Vendez vos produits</span>
                    <span className="text-[10px] text-slate-400">Vitrines synchronisées</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                  <div className="w-7 h-7 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold shrink-0 text-xs">
                    🎥
                  </div>
                  <div>
                    <span className="font-bold text-white block">Stories 24h avec Son</span>
                    <span className="text-[10px] text-slate-400">Multi-stories chronologiques</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Bar by Category */}
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
              <Filter className="w-4 h-4 text-purple-600 shrink-0 ml-1" />
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Catégorie :
              </span>
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-purple-600 text-white shadow-sm shadow-purple-600/30"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="text-xs text-slate-500 font-semibold shrink-0">
              {filteredMainBoutiques.length} boutique{filteredMainBoutiques.length > 1 ? "s" : ""} principale{filteredMainBoutiques.length > 1 ? "s" : ""}
            </div>
          </div>

          {/* MAIN BOUTIQUES GRID SECTION (4 BOUTIQUES PER ROW ON DESKTOP!) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                  <Store className="w-5 h-5 text-purple-600" />
                  <span>Boutiques Principales des Vendeurs</span>
                </h2>
                <p className="text-xs text-slate-500">
                  Cliquez sur le cercle <span className="font-bold text-purple-600">Story ⚡</span> pour regarder les Stories vidéos (avec son) et photos d&apos;une boutique.
                </p>
              </div>

              {comparedBoutiqueIds.length > 0 && (
                <span className="text-xs font-bold text-purple-600 bg-purple-50 px-3 py-1 rounded-full border border-purple-200">
                  {comparedBoutiqueIds.length} boutique(s) en comparaison
                </span>
              )}
            </div>

            {filteredMainBoutiques.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center text-slate-400 space-y-3 border border-slate-200/80">
                <p className="text-xs font-semibold text-slate-600">
                  Aucune boutique principale disponible dans la catégorie &quot;{selectedCategory}&quot;.
                </p>
                <button
                  onClick={() => setSelectedCategory("Toutes les catégories")}
                  className="px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs"
                >
                  Voir toutes les catégories
                </button>
              </div>
            ) : (
              /* GRID 4 PER ROW ON DESKTOP */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredMainBoutiques.map((boutique) => {
                  const boutiqueProducts = getProducts(undefined, undefined, boutique.id);
                  const isCompared = comparedBoutiqueIds.includes(boutique.id);
                  const isCopied = copiedBoutiqueId === boutique.id;
                  const isFollowed = followedBoutiqueIds.includes(boutique.id);

                  const validStories = getActiveValidStories(boutique);
                  const storiesCount = validStories.length;

                  return (
                    <div
                      key={boutique.id}
                      className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col justify-between group relative"
                    >
                      <div>
                        {/* Compact Cover Banner (h-28) */}
                        <div className="w-full h-28 bg-slate-200 overflow-hidden relative">
                          {boutique.bannerUrl ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={boutique.bannerUrl}
                              alt={boutique.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-r from-purple-600 to-indigo-600 flex items-center justify-center text-white font-black text-sm">
                              {boutique.name}
                            </div>
                          )}

                          {/* REPLACED "PRINCIPALE" BADGE WITH ANIMATED STORY CIRCLE BUTTON SHOWING COUNT */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveStoryBoutique(boutique);
                              setCurrentStoryIndex(0);
                            }}
                            className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5 p-1 px-2.5 rounded-full bg-slate-950/85 backdrop-blur-md border border-purple-400/40 shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer group/story"
                            title="Regarder les Stories de cette boutique"
                          >
                            <div className="relative flex items-center justify-center">
                              <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-400 p-[1.5px] animate-pulse">
                                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                                  <Play className="w-2.5 h-2.5 text-amber-300 fill-amber-300 ml-0.5" />
                                </div>
                              </div>
                            </div>
                            <span className="text-[10px] font-black text-white tracking-wider uppercase group-hover/story:text-amber-300 transition-colors">
                              Story {storiesCount > 0 ? `(${storiesCount})` : "⚡"}
                            </span>
                          </button>
                        </div>

                        {/* Boutique Info */}
                        <div className="p-4 space-y-3">
                          <div className="flex items-start gap-3">
                            {/* Logo with Story Ring Indicator */}
                            <div
                              onClick={() => {
                                setActiveStoryBoutique(boutique);
                                setCurrentStoryIndex(0);
                              }}
                              className="w-12 h-12 rounded-xl bg-white border-2 border-purple-500 shadow-sm overflow-hidden shrink-0 -mt-8 z-10 p-0.5 cursor-pointer ring-2 ring-purple-400/40 hover:scale-105 transition-transform"
                              title="Regarder les Stories"
                            >
                              {boutique.logoUrl ? (
                                /* eslint-disable-next-line @next/next/no-img-element */
                                <img
                                  src={boutique.logoUrl}
                                  alt={boutique.name}
                                  className="w-full h-full object-contain"
                                />
                              ) : (
                                <div className="w-full h-full bg-slate-900 text-amber-400 flex items-center justify-center font-black text-xs">
                                  {boutique.name.substring(0, 2).toUpperCase()}
                                </div>
                              )}
                            </div>

                            <div className="space-y-0.5 min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <h3 className="font-extrabold text-slate-900 text-sm tracking-tight group-hover:text-purple-600 transition-colors truncate">{boutique.name}</h3>
                                <button
                                  onClick={() => { setSelectedBoutiqueId(boutique.id); setMessageModalOpen(true); }}
                                  className="flex items-center gap-1 text-purple-600 hover:text-purple-800"
                                  title="Envoyer un message"
                                >
                                  <MessageSquare className="w-4 h-4" />
                                  <span className="text-xs font-medium">Message</span>
                                </button>
                                {getUnreadCount(boutique.id) > 0 && (
                                  <span className="ml-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-red-600 rounded-full">{getUnreadCount(boutique.id)}</span>
                                )}
                              </div>

                              <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium truncate">
                                <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                                <span className="truncate">{boutique.city}, {boutique.country}</span>
                              </div>
                            </div>
                          </div>

                          <div className="text-[10px] font-bold text-purple-700 bg-purple-50 inline-block px-2 py-0.5 rounded-full border border-purple-100 truncate max-w-full">
                            {boutique.category}
                          </div>

                          <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2">
                            {boutique.legalFooter}
                          </p>

                          {/* Stats Grid including ABONNÉS */}
                          <div className="grid grid-cols-4 gap-1 p-2 rounded-xl bg-slate-50 border border-slate-100 text-center text-[10px]">
                            <div>
                              <span className="text-[8px] font-bold text-slate-400 block uppercase">Vues</span>
                              <span className="font-bold text-slate-800">{boutique.viewsCount.toLocaleString()}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-bold text-slate-400 block uppercase">Articles</span>
                              <span className="font-bold text-purple-600">{boutiqueProducts.length}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-bold text-slate-400 block uppercase">Ventes</span>
                              <span className="font-bold text-emerald-600">{boutique.ordersCount}</span>
                            </div>
                            <div>
                              <span className="text-[8px] font-bold text-slate-400 block uppercase">Abonnés</span>
                              <span className="font-bold text-blue-600">
                                {(boutique.subscribersCount || 1420).toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Card Action Buttons Footer */}
                      <div className="p-4 pt-0 space-y-2">
                        <div className="grid grid-cols-2 gap-1.5">
                          <Link
                            href={`/store/${boutique.boutiqueSlug}`}
                            className="py-2 px-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-[11px] flex items-center justify-center gap-1.5 shadow-xs transition-all active:scale-95"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            <span className="truncate">Visiter</span>
                          </Link>

                          <button
                            onClick={() => handleShareBoutique(boutique.boutiqueSlug, boutique.id)}
                            className={`py-2 px-2 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 transition-all ${
                              isCopied
                                ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {isCopied ? (
                              <span className="truncate">Copié !</span>
                            ) : (
                              <>
                                <Share2 className="w-3.5 h-3.5 text-slate-500" />
                                <span className="truncate">Partager</span>
                              </>
                            )}
                          </button>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            onClick={() => handleFollowBoutique(boutique.id)}
                            className={`py-1.5 px-2 rounded-xl border text-[10px] font-bold flex items-center justify-center gap-1 transition-all ${
                              isFollowed
                                ? "bg-blue-50 border-blue-300 text-blue-700"
                                : "bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            <Heart className={`w-3 h-3 ${isFollowed ? "fill-blue-600 text-blue-600" : ""}`} />
                            <span>{isFollowed ? "Abonné ✓" : "Suivre"}</span>
                          </button>

                          <button
                            onClick={() => handleToggleCompare(boutique.id)}
                            className={`py-1.5 px-2 rounded-xl border text-[10px] font-bold transition-all truncate ${
                              isCompared
                                ? "bg-indigo-50 border-indigo-300 text-indigo-700"
                                : "bg-slate-50 border-slate-200/80 text-slate-600 hover:bg-slate-100"
                            }`}
                          >
                            {isCompared ? "Comparé ✓" : "⚖️ Comparer"}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Bottom Growth Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-6 text-white shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1.5 text-center md:text-left">
              <h3 className="text-lg md:text-xl font-black">Vous êtes commerçant ou entreprise ?</h3>
              <p className="text-xs text-blue-100 leading-relaxed max-w-xl">
                Créez votre boutique principale sur Vorteex en 2 minutes, publiez des Stories vidéos (avec son) et vendez sur la marketplace.
              </p>
            </div>

            <Link
              href="/admin"
              className="px-5 py-3 rounded-xl bg-white text-blue-600 font-extrabold text-xs hover:bg-blue-50 shadow-md transition-all shrink-0 active:scale-95"
            >
              Créer ma boutique →
            </Link>
          </div>
        </main>
      </div>

      {/* MODAL 1: INTERACTIVE MULTI-STORY PLAYER WITH SEGMENTED BARS, 24H COUNTDOWN, SOUND ENABLED & RE-ORDER */}
      {activeStoryBoutique && activeStories.length > 0 && currentStoryItem && (
        <div key={storyVersion} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 text-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-800 relative flex flex-col justify-between max-h-[92vh]">
            {/* Top Bar: Segmented Progress Lines & Header Info */}
            <div className="p-4 space-y-3 bg-gradient-to-b from-slate-950/95 via-slate-950/70 to-transparent z-20">
              {/* SEGMENTED PROGRESS BARS FOR ALL ACTIVE STORIES */}
              <div className="flex items-center gap-1.5 w-full">
                {activeStories.map((st, idx) => (
                  <div
                    key={st.id}
                    onClick={() => setCurrentStoryIndex(idx)}
                    className="h-1 flex-1 bg-slate-800 rounded-full overflow-hidden cursor-pointer"
                  >
                    <div
                      className={`h-full transition-all duration-300 ${
                        idx < currentStoryIndex
                          ? "bg-purple-500 w-full"
                          : idx === currentStoryIndex
                          ? "bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400 w-full animate-pulse"
                          : "w-0"
                      }`}
                    />
                  </div>
                ))}
              </div>

              {/* Story Header Details */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-white p-0.5 border border-purple-500 overflow-hidden shrink-0">
                    {activeStoryBoutique.logoUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={activeStoryBoutique.logoUrl} alt={activeStoryBoutique.name} className="w-full h-full object-contain" />
                    ) : (
                      <div className="w-full h-full bg-slate-900 text-amber-400 font-bold text-xs flex items-center justify-center">
                        {activeStoryBoutique.name.substring(0, 2)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-xs text-white flex items-center gap-1">
                      <span>{activeStoryBoutique.name}</span>
                      <span className="w-3.5 h-3.5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[8px]">✓</span>
                    </h3>
                    <div className="flex items-center gap-2 text-[10px] text-purple-300 font-medium">
                      <span className="font-bold text-white">Story {currentStoryIndex + 1}/{activeStories.length}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-amber-300 font-bold">
                        <Clock className="w-3 h-3" />
                        {getRemainingHours(currentStoryItem.createdAt)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {/* SOUND TOGGLE BUTTON (AUDIO UNMUTED BY DEFAULT!) */}
                  {currentStoryItem.type === "video" && (
                    <button
                      onClick={() => setIsMuted(!isMuted)}
                      className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                      title={isMuted ? "Activer le son" : "Couper le son"}
                    >
                      {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  )}
                  {/* NAVIGATION STORY BUTTONS (PREV / NEXT) */}
                  <div className="flex items-center gap-0.5 bg-white/10 rounded-xl p-0.5">
                    <button
                      disabled={currentStoryIndex === 0}
                      onClick={() => setCurrentStoryIndex(prev => Math.max(0, prev - 1))}
                      className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300"
                      title="Story précédente (gauche)"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      /* RE-ORDER STORY BUTTONS removed – navigation handled above */
                      disabled={currentStoryIndex === activeStories.length - 1}
                      onClick={() => setCurrentStoryIndex(prev => Math.min(activeStories.length - 1, prev + 1))}
                      className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:opacity-30"
                      title="Story suivante (droite)"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* RE-ORDER STORY BUTTONS (MOVE UP / MOVE DOWN) */}
                  <div className="flex items-center gap-0.5 bg-white/10 rounded-xl p-0.5">
                    <button
                      disabled={currentStoryIndex === 0}
                      onClick={() => handleMoveStoryOrder("up")}
                      className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300"
                      title="Déplacer vers la gauche (précédente)"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      disabled={currentStoryIndex === activeStories.length - 1}
                      onClick={() => handleMoveStoryOrder("down")}
                      className="p-1 text-slate-300 hover:text-white disabled:opacity-30 disabled:hover:text-slate-300"
                      title="Déplacer vers la droite (suivante)"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* DELETE STORY BUTTON */}
                  <button
                    onClick={handleDeleteCurrentStory}
                    className="p-1.5 rounded-xl bg-rose-600/30 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors border border-rose-500/30"
                    title="Supprimer cette Story"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsAddStoryModalOpen(true)}
                    className="p-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[10px] font-bold flex items-center gap-1 border border-purple-400/30 shadow-xs"
                    title="Ajouter une Story"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Ajouter</span>
                  </button>

                  <button
                    onClick={() => setActiveStoryBoutique(null)}
                    className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-1"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Story Main Body with Left / Right Navigation Overlays */}
            <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[400px]">
              {/* LEFT CLICKABLE NAVIGATION ZONE */}
              <button
                disabled={currentStoryIndex === 0}
                onClick={() => setCurrentStoryIndex(Math.max(0, currentStoryIndex - 1))}
                className="absolute left-0 top-0 bottom-0 w-1/3 z-20 flex items-center justify-start pl-2 group disabled:opacity-0"
              >
                <div className="w-8 h-8 rounded-full bg-slate-950/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronLeft className="w-5 h-5" />
                </div>
              </button>

              {/* RIGHT CLICKABLE NAVIGATION ZONE */}
              <button
                disabled={currentStoryIndex === activeStories.length - 1}
                onClick={() => setCurrentStoryIndex(Math.min(activeStories.length - 1, currentStoryIndex + 1))}
                className="absolute right-0 top-0 bottom-0 w-1/3 z-20 flex items-center justify-end pr-2 group disabled:opacity-0"
              >
                <div className="w-8 h-8 rounded-full bg-slate-950/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </button>

              {/* MEDIA DISPLAY (VIDEO WITH SOUND OR IMAGE) WITH UNIQUE REACT KEY */}
              {currentStoryItem.type === "image" ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  key={`${currentStoryItem.id}-${currentStoryIndex}-${storyVersion}`}
                  src={currentStoryItem.url}
                  alt="Story photo"
                  className="w-full h-[420px] object-cover"
                />
              ) : (
                <video
                  key={`${currentStoryItem.id}-${currentStoryIndex}-${storyVersion}`}
                  src={currentStoryItem.url}
                  autoPlay
                  loop
                  playsInline
                  controls
                  muted={isMuted}
                  className="w-full h-[420px] object-cover"
                />
              )}
            </div>

            {/* Bottom Caption & Action Footer */}
            <div className="p-4 space-y-3 bg-gradient-to-t from-slate-950 via-slate-950/95 to-transparent z-20">
              <p className="text-xs text-slate-200 leading-relaxed font-medium bg-black/50 p-3 rounded-2xl border border-white/10 shadow-lg">
                {currentStoryItem.caption}
              </p>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  href={`/store/${activeStoryBoutique.boutiqueSlug}`}
                  onClick={() => setActiveStoryBoutique(null)}
                  className="py-2.5 px-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-purple-600/30"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Visiter la boutique</span>
                </Link>

                <button
                  onClick={() => alert(`WhatsApp ouvert pour ${activeStoryBoutique.phone}`)}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/30"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Vendeur</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CRÉER / PUBLIER UNE NOUVELLE STORY (VALABLE EXACTEMENT 24 HEURES!) */}
      {isAddStoryModalOpen && activeStoryBoutique && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 md:p-8 w-full max-w-md shadow-2xl space-y-4 border border-slate-100 text-slate-900">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span>Ajouter une Story (Valable 24 heures)</span>
              </h3>
              <button
                onClick={() => setIsAddStoryModalOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {storySuccessMsg ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>{storySuccessMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleAddStorySubmit} className="space-y-4">
                {/* SELECTOR TYPE: VIDEO OU IMAGE */}
                <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setStoryMediaType("video")}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      storyMediaType === "video"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <Video className="w-3.5 h-3.5" />
                    <span>Vidéo (1 min max)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setStoryMediaType("image")}
                    className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      storyMediaType === "image"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>Photo / Image</span>
                  </button>
                </div>

                {/* UPLOADER FILE FROM DEVICE MEMORY */}
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Fichier Story ({storyMediaType === "video" ? "Vidéo MP4/MOV 1 min max" : "Image JPG/PNG"})
                  </label>
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                    <label className="px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md shadow-purple-600/30 transition-all active:scale-95 shrink-0">
                      <Upload className="w-4 h-4" />
                      <span>{mediaFileName ? "Changer le fichier" : "Choisir depuis l'appareil"}</span>
                      <input
                        type="file"
                        accept="video/*,image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                      />
                    </label>

                    <div className="text-xs text-slate-500 truncate flex-1 min-w-0 font-medium">
                      {mediaFileName ? (
                        <span className="text-emerald-700 font-bold flex items-center gap-1 truncate">
                          <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">{mediaFileName}</span>
                        </span>
                      ) : (
                        <span>Vidéos (MP4) & Images (PNG, JPG)</span>
                      )}
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                      Ou coller un lien URL direct ({storyMediaType === "video" ? "Lien vidéo MP4" : "Lien image"})
                    </label>
                    <input
                      type="text"
                      value={
                        storyMediaType === "video"
                          ? newStoryVideoUrl.startsWith("data:") ? "" : newStoryVideoUrl
                          : newStoryImageUrl.startsWith("data:") ? "" : newStoryImageUrl
                      }
                      onChange={(e) => {
                        if (storyMediaType === "video") {
                          setNewStoryVideoUrl(e.target.value);
                          setNewStoryImageUrl("");
                        } else {
                          setNewStoryImageUrl(e.target.value);
                          setNewStoryVideoUrl("");
                        }
                        setMediaFileName("");
                      }}
                      placeholder={storyMediaType === "video" ? "https://.../video.mp4" : "https://.../photo.jpg"}
                      className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Texte de présentation / Légende *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={newStoryCaption}
                    onChange={(e) => setNewStoryCaption(e.target.value)}
                    placeholder="Ex: Nouveauté disponible ! Profitez de la promotion cette semaine dans notre boutique."
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAddStoryModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-md shadow-purple-600/30"
                  >
                    Publier la Story
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
