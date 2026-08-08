import { useEffect, useState } from "react";
import { ProductItem } from "./types";
import { getActiveBoutique, useActiveBoutique } from "./companyStore";

const initialProducts: ProductItem[] = [
  {
    id: "prod-1",
    code: "IPH14-PRO",
    name: "iPhone 14 Pro Max",
    slug: "iphone-14-pro-max",
    category: "Smartphones",
    unitPrice: 850000,
    costPrice: 680000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 12,
    viewsCount: 1245,
    specs: ["6.7 pouces Super Retina XDR", "256 Go de stockage", "Caméra 48MP"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-1",
    imageUrl: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-2",
    code: "SAMS-S24",
    name: "Samsung Galaxy S24",
    slug: "samsung-galaxy-s24",
    category: "Smartphones",
    unitPrice: 650000,
    costPrice: 510000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 8,
    viewsCount: 987,
    specs: ["Écran 6.2 pouces Dynamic AMOLED", "128 Go de stockage", "Caméra 50MP"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-1",
    imageUrl: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-3",
    code: "HP-PAV15",
    name: "HP Pavilion 15",
    slug: "hp-pavilion-15",
    category: "Ordinateurs",
    unitPrice: 550000,
    costPrice: 420000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 15,
    viewsCount: 756,
    specs: ["Intel Core i5 11ème génération", "8 Go RAM / 512 Go SSD", "Écran 15.6 pouces Full HD"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-1",
    imageUrl: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-4",
    code: "MAC-AIR-M2",
    name: "MacBook Air M2",
    slug: "macbook-air-m2",
    category: "Ordinateurs",
    unitPrice: 1250000,
    costPrice: 980000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 5,
    viewsCount: 1420,
    specs: ["Puce Apple M2", "8 Go RAM / 256 Go SSD", "Écran 13.6 pouces Retina"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-1",
    imageUrl: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-5",
    code: "ACER-PRED",
    name: "Acer Predator Helios 300",
    slug: "acer-predator-helios-300",
    category: "Ordinateurs",
    unitPrice: 1150000,
    costPrice: 890000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 4,
    viewsCount: 890,
    specs: ["Intel Core i7 12ème génération", "16 Go RAM / 512 Go SSD", "NVIDIA RTX 3060 6GB"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-2",
    imageUrl: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-6",
    code: "JBL-TUNE760",
    name: "Casque JBL Tune 760",
    slug: "casque-jbl-tune-760",
    category: "Accessoires",
    unitPrice: 45000,
    costPrice: 28000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 25,
    viewsCount: 654,
    specs: ["Son Pure Bass JBL", "Bluetooth 5.0", "Autonomie 50 heures"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-2",
    imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-7",
    code: "HP-LASERJET",
    name: "Imprimante HP LaserJet",
    slug: "imprimante-hp-laserjet",
    category: "Imprimantes",
    unitPrice: 180000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 6,
    viewsCount: 321,
    specs: ["Impression rapide", "Connectivité USB", "Haute résolution"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-3",
    imageUrl: "https://images.unsplash.com/photo-1612815150546-a6a24da8b825?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "prod-8",
    code: "XIAOMI-NOTE13",
    name: "Xiaomi Redmi Note 13",
    slug: "xiaomi-redmi-note-13",
    category: "Smartphones",
    unitPrice: 290000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 10,
    viewsCount: 512,
    specs: ["Écran 6.67 pouces AMOLED", "128 Go de stockage", "Caméra 108MP"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-2",
  },
  {
    id: "prod-9",
    code: "WATCH-X6",
    name: "Montre Connectée X6",
    slug: "montre-connectee-x6",
    category: "Accessoires",
    unitPrice: 25000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 18,
    viewsCount: 410,
    specs: ["Écran tactile 1.95 pouces", "Suivi santé complet", "Résistante à l'eau IP68"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-2",
  },
  {
    id: "prod-10",
    code: "EARPODS-I12",
    name: "Écouteurs Sans Fil i12",
    slug: "ecouteurs-sans-fil-i12",
    category: "Accessoires",
    unitPrice: 12000,
    vatRate: 18,
    unit: "Unité",
    stockQuantity: 30,
    viewsCount: 890,
    specs: ["Bluetooth 5.0", "Son haute qualité", "Autonomie 4-5 heures"],
    visibleOnMarketplace: true,
    status: "active",
    boutiqueId: "btq-3",
  },
];

let productsMemory: ProductItem[] = [...initialProducts];

function notifyProductListeners() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("vorteex_products_changed"));
  }
}

export function getProducts(searchQuery?: string, category?: string, boutiqueId?: string): ProductItem[] {
  let list = [...productsMemory];

  const targetBoutiqueId = boutiqueId || getActiveBoutique().id;
  list = list.filter((p) => p.boutiqueId === targetBoutiqueId || (!p.boutiqueId && targetBoutiqueId === "btq-1"));

  if (category && category !== "all" && category !== "Tous les produits" && category !== "Toutes catégories") {
    list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }

  return list;
}

export function useProducts(searchQuery?: string, category?: string, boutiqueId?: string): ProductItem[] {
  const activeBoutique = useActiveBoutique();
  const targetId = boutiqueId || activeBoutique.id;

  const [products, setProducts] = useState<ProductItem[]>(() =>
    getProducts(searchQuery, category, targetId)
  );

  useEffect(() => {
    setProducts(getProducts(searchQuery, category, targetId));
  }, [searchQuery, category, targetId, activeBoutique.id]);

  useEffect(() => {
    const handleProductsChange = () => {
      setProducts(getProducts(searchQuery, category, targetId));
    };

    window.addEventListener("vorteex_products_changed", handleProductsChange);
    window.addEventListener("vorteex_boutique_changed", handleProductsChange);
    return () => {
      window.removeEventListener("vorteex_products_changed", handleProductsChange);
      window.removeEventListener("vorteex_boutique_changed", handleProductsChange);
    };
  }, [searchQuery, category, targetId]);

  return products;
}

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsMemory.find((p) => p.slug === slug || p.id === slug);
}

export function createProduct(data: Omit<ProductItem, "id" | "viewsCount">): ProductItem {
  const newProduct: ProductItem = {
    ...data,
    id: `prod-${Date.now()}`,
    viewsCount: 1,
  };
  productsMemory = [newProduct, ...productsMemory];
  notifyProductListeners();
  return newProduct;
}

export function updateProduct(id: string, data: Partial<ProductItem>): ProductItem | null {
  const idx = productsMemory.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  productsMemory[idx] = { ...productsMemory[idx], ...data };
  notifyProductListeners();
  return productsMemory[idx];
}

export function deleteProduct(id: string): boolean {
  const len = productsMemory.length;
  productsMemory = productsMemory.filter((p) => p.id !== id);
  notifyProductListeners();
  return productsMemory.length < len;
}

export function deductProductStock(productNameOrId: string, quantity: number) {
  const prod = productsMemory.find(
    (p) => p.id === productNameOrId || p.name.toLowerCase() === productNameOrId.toLowerCase()
  );
  if (prod) {
    const newStock = Math.max(0, prod.stockQuantity - quantity);
    updateProduct(prod.id, { stockQuantity: newStock });
  }
}
