import { useEffect, useState } from "react";
import { CompanyProfile, BoutiqueProfile } from "./types";

let boutiquesMemory: BoutiqueProfile[] = [
  {
    id: "btq-1",
    name: "Ma Boutique Principal",
    legalForm: "SARL",
    vatNumber: "NINEA 0012345678 / RCCM SN-DKR-2024-B-1234",
    email: "contact@maboutique.com",
    phone: "+237 6 99 99 99 99",
    address: "Rue des Entreprises, Akwa",
    city: "Douala",
    country: "Cameroun",
    currency: "FCFA",
    defaultVatRate: 18,
    paymentInstructions: "Orange Money: +237 6 99 99 99 99 / Wave: +221 78 000 00 00 / RIB: CM21 10001 00000000000 45",
    legalFooter: "Ma Boutique SARL - Capital de 5 000 000 FCFA - Douala, Cameroun",
    whatsappNumber: "+237699999999",
    facebookUrl: "https://facebook.com/maboutique",
    instagramUrl: "https://instagram.com/maboutique",
    tiktokUrl: "https://tiktok.com/@maboutique",
    youtubeUrl: "https://youtube.com/@maboutique",
    boutiqueSlug: "ma-boutique",
    boutiqueStatus: "published",
    category: "Électronique & High-Tech",
    viewsCount: 12458,
    ordersCount: 125,
    subscribersCount: 1420,
    revenueFCFA: 2450000,
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80",
    bannerUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80",
    isDefault: true,
    hasActiveStory: true,
    stories: [
      {
        id: "st-1",
        type: "video",
        url: "https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-smartphone-40760-large.mp4",
        caption: "⚡ Story 1/3: Bienvenue chez Ma Boutique Principal ! Découvrez nos iPhones 14 Pro Max et MacBooks certifiés Apple.",
        createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(), // 2 hours ago
        order: 1,
      },
      {
        id: "st-2",
        type: "image",
        url: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80",
        caption: "📱 Story 2/3: Nouveaux smartphones arrivés ! Prix promotionnels valables uniquement ce mois.",
        createdAt: new Date(Date.now() - 5 * 3600 * 1000).toISOString(), // 5 hours ago
        order: 2,
      },
      {
        id: "st-3",
        type: "image",
        url: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&auto=format&fit=crop&q=80",
        caption: "💻 Story 3/3: Ordinateurs portables neufs scellés en carton. Garanties 1 an + support offert.",
        createdAt: new Date(Date.now() - 10 * 3600 * 1000).toISOString(), // 10 hours ago
        order: 3,
      },
    ],
  },
  {
    id: "btq-2",
    name: "Vorteex Fashion & Luxe",
    legalForm: "EURL",
    vatNumber: "RC-DLA-2024-A-5678",
    email: "fashion@vorteex.cm",
    phone: "+237 6 77 88 99 00",
    address: "Avenue de l'Indépendance, Bonanjo",
    city: "Douala",
    country: "Cameroun",
    currency: "FCFA",
    defaultVatRate: 18,
    paymentInstructions: "Orange Money: +237 6 77 88 99 00 / Wave: +237 6 77 88 99 00",
    legalFooter: "Vorteex Fashion EURL - Mode & Tendances - Douala, Cameroun",
    whatsappNumber: "+237677889900",
    boutiqueSlug: "fashion-luxe",
    boutiqueStatus: "published",
    category: "Vêtements & Accessoires",
    viewsCount: 6820,
    ordersCount: 48,
    subscribersCount: 890,
    revenueFCFA: 1850000,
    logoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80",
    bannerUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&auto=format&fit=crop&q=80",
    isDefault: false,
    hasActiveStory: true,
    stories: [
      {
        id: "st-4",
        type: "image",
        url: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&auto=format&fit=crop&q=80",
        caption: "👗 Story 1/2: Nouvelle Collection VORTEEX Luxe & Tendance. -20% cette semaine !",
        createdAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
        order: 1,
      },
      {
        id: "st-5",
        type: "image",
        url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&auto=format&fit=crop&q=80",
        caption: "✨ Story 2/2: Robes et tenues de soirée exclusives en boutique.",
        createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString(),
        order: 2,
      },
    ],
  },
  {
    id: "btq-3",
    name: "Digital Services & Care",
    legalForm: "EI",
    vatNumber: "NINEA 0098765432",
    email: "support@digitalcare.com",
    phone: "+237 6 55 44 33 22",
    address: "Quartier Bastos, Yaoundé",
    city: "Yaoundé",
    country: "Cameroun",
    currency: "FCFA",
    defaultVatRate: 18,
    paymentInstructions: "Virement Bancaire / Mobile Money",
    legalFooter: "Digital Services Yaoundé",
    whatsappNumber: "+237655443322",
    boutiqueSlug: "digital-care",
    boutiqueStatus: "published",
    category: "Services Informatiques & Réparation",
    viewsCount: 3150,
    ordersCount: 22,
    subscribersCount: 310,
    revenueFCFA: 920000,
    logoUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=200&auto=format&fit=crop&q=80",
    bannerUrl: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80",
    isDefault: false,
  },
];

let activeBoutiqueId = "btq-1";

function notifyListeners() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("vorteex_boutique_changed"));
  }
}

export function getBoutiques(): BoutiqueProfile[] {
  return boutiquesMemory;
}

export function getActiveBoutique(): BoutiqueProfile {
  const found = boutiquesMemory.find((b) => b.id === activeBoutiqueId);
  return found || boutiquesMemory[0];
}

export function getCompanyProfile(): CompanyProfile {
  return getActiveBoutique();
}

export function useActiveBoutique(): BoutiqueProfile {
  const [boutique, setBoutique] = useState<BoutiqueProfile>(getActiveBoutique());

  useEffect(() => {
    const handleStoreChange = () => {
      setBoutique({ ...getActiveBoutique() });
    };

    window.addEventListener("vorteex_boutique_changed", handleStoreChange);
    return () => window.removeEventListener("vorteex_boutique_changed", handleStoreChange);
  }, []);

  return boutique;
}

export function useBoutiques(): BoutiqueProfile[] {
  const [boutiques, setBoutiques] = useState<BoutiqueProfile[]>(getBoutiques());

  useEffect(() => {
    const handleStoreChange = () => {
      setBoutiques([...getBoutiques()]);
    };

    window.addEventListener("vorteex_boutique_changed", handleStoreChange);
    return () => window.removeEventListener("vorteex_boutique_changed", handleStoreChange);
  }, []);

  return boutiques;
}

export function setActiveBoutiqueId(id: string): BoutiqueProfile {
  const exists = boutiquesMemory.find((b) => b.id === id);
  if (exists) {
    activeBoutiqueId = id;
    notifyListeners();
    return exists;
  }
  return getActiveBoutique();
}

export function getBoutiqueBySlug(slug: string): BoutiqueProfile | undefined {
  return boutiquesMemory.find((b) => b.boutiqueSlug === slug || slug === "ma-boutique");
}

export function updateCompanyProfile(data: Partial<CompanyProfile>): CompanyProfile {
  const index = boutiquesMemory.findIndex((b) => b.id === activeBoutiqueId);
  if (index !== -1) {
    boutiquesMemory[index] = {
      ...boutiquesMemory[index],
      ...data,
    };
    notifyListeners();
    return boutiquesMemory[index];
  }
  return getActiveBoutique();
}

export function createBoutique(data: Partial<BoutiqueProfile>): BoutiqueProfile {
  const newId = `btq-${Date.now()}`;
  const slug = (data.name || "Nouvelle Boutique")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "-");

  const newBoutique: BoutiqueProfile = {
    id: newId,
    name: data.name || "Nouvelle Boutique",
    legalForm: data.legalForm || "SARL",
    vatNumber: data.vatNumber || "NINEA EN COURS",
    email: data.email || "contact@entreprise.cm",
    phone: data.phone || "+237 6 00 00 00 00",
    address: data.address || "Douala, Cameroun",
    city: data.city || "Douala",
    country: data.country || "Cameroun",
    currency: "FCFA",
    defaultVatRate: 18,
    paymentInstructions: data.paymentInstructions || "Paiement Mobile Money ou Espèces",
    legalFooter: data.legalFooter || `${data.name || "Entreprise"} SARL`,
    whatsappNumber: data.whatsappNumber || "+237600000000",
    boutiqueSlug: slug,
    boutiqueStatus: "published",
    category: data.category || "Général",
    viewsCount: 0,
    ordersCount: 0,
    revenueFCFA: 0,
    logoUrl: data.logoUrl || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80",
    bannerUrl: data.bannerUrl || "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&auto=format&fit=crop&q=80",
    isDefault: false,
  };

  boutiquesMemory.push(newBoutique);
  activeBoutiqueId = newId;
  notifyListeners();
  return newBoutique;
}

export function deleteBoutique(id: string): boolean {
  if (boutiquesMemory.length <= 1) {
    alert("Impossible de supprimer la seule boutique restante.");
    return false;
  }

  boutiquesMemory = boutiquesMemory.filter((b) => b.id !== id);
  if (activeBoutiqueId === id) {
    activeBoutiqueId = boutiquesMemory[0].id;
  }
  notifyListeners();
  return true;
}

export function toggleFollowBoutique(boutiqueId: string): number {
  const index = boutiquesMemory.findIndex((b) => b.id === boutiqueId);
  if (index !== -1) {
    const current = boutiquesMemory[index].subscribersCount || 100;
    boutiquesMemory[index].subscribersCount = current + 1;
    notifyListeners();
    return boutiquesMemory[index].subscribersCount;
  }
  return 0;
}
