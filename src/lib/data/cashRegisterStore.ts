import { useState, useEffect } from "react";
import { getActiveBoutique } from "./companyStore";
import { createExpense } from "./expensesStore";
import { getProducts, updateProduct, createProduct, deductProductStock } from "./productsStore";

export interface CashOperation {
  id: string;
  date: string;
  type: "vente_entree" | "entree_stock" | "depense_sortie" | "autre_entree";
  libelle: string;
  productName?: string;
  quantity?: number;
  costPrice?: number;
  sellingPrice?: number;
  grossProfit?: number;
  responsable: string;
  amount: number;
  boutiqueId: string;
  status: "en_vente" | "vendu" | "effectue";
}

const cashOperationsMemory: CashOperation[] = [
  {
    id: "OP-1001",
    date: "2026-08-06",
    type: "entree_stock",
    libelle: "Entrée en stock - iPhone 14 Pro Max",
    productName: "iPhone 14 Pro Max",
    quantity: 12,
    costPrice: 680000,
    sellingPrice: 850000,
    grossProfit: 170000,
    responsable: "John Doe (Gérant)",
    amount: 8160000,
    boutiqueId: "btq-1",
    status: "en_vente",
  },
  {
    id: "OP-1002",
    date: "2026-08-05",
    type: "vente_entree",
    libelle: "Vente Client - Samsung Galaxy S24",
    productName: "Samsung Galaxy S24",
    quantity: 2,
    costPrice: 510000,
    sellingPrice: 650000,
    grossProfit: 140000,
    responsable: "Alain Mbida (Vendeur)",
    amount: 1300000,
    boutiqueId: "btq-1",
    status: "vendu",
  },
  {
    id: "OP-1003",
    date: "2026-08-04",
    type: "depense_sortie",
    libelle: "Achat fournitures de bureau & Emballages",
    responsable: "Marie Tchoua (Caissière)",
    amount: 45000,
    boutiqueId: "btq-1",
    status: "effectue",
  },
  {
    id: "OP-1004",
    date: "2026-08-03",
    type: "depense_sortie",
    libelle: "Frais d'électricité Eneo & Internet Fibre",
    responsable: "John Doe (Gérant)",
    amount: 65000,
    boutiqueId: "btq-1",
    status: "effectue",
  },
  {
    id: "OP-1005",
    date: "2026-08-02",
    type: "vente_entree",
    libelle: "Vente Client - HP Pavilion 15",
    productName: "HP Pavilion 15",
    quantity: 1,
    costPrice: 420000,
    sellingPrice: 550000,
    grossProfit: 130000,
    responsable: "John Doe (Gérant)",
    amount: 550000,
    boutiqueId: "btq-1",
    status: "vendu",
  },
];

function notifyCashListeners() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("vorteex_cash_operation_changed"));
  }
}

export function getCashOperations(boutiqueId?: string): CashOperation[] {
  const targetId = boutiqueId || getActiveBoutique().id;
  return cashOperationsMemory.filter((op) => op.boutiqueId === targetId);
}

export function addCashOperation(
  data: Omit<CashOperation, "id" | "date" | "boutiqueId" | "grossProfit"> & {
    date?: string;
    boutiqueId?: string;
  }
): CashOperation {
  const activeBoutique = getActiveBoutique();
  const targetBoutiqueId = data.boutiqueId || activeBoutique.id;
  const autoDate = data.date || new Date().toISOString().split("T")[0];
  const autoId = `OP-${Math.floor(1000 + Math.random() * 9000)}`;

  const cost = data.costPrice || 0;
  const sell = data.sellingPrice || 0;
  const calculatedGrossProfit = sell > cost ? sell - cost : 0;

  const newOp: CashOperation = {
    ...data,
    id: autoId,
    date: autoDate,
    boutiqueId: targetBoutiqueId,
    grossProfit: calculatedGrossProfit,
  };

  cashOperationsMemory.unshift(newOp);

  // 1. SYNC DEPESNE/SORTIE WITH EXPENSES STORE
  if (data.type === "depense_sortie") {
    createExpense({
      date: autoDate,
      category: "Dépense de Caisse",
      description: data.libelle,
      vendor: data.responsable,
      amount: data.amount,
      paymentMethod: "Espèces / Caisse",
      status: "paid",
    });
  }

  // 2. SYNC ENTREE STOCK WITH PRODUCTS STORE
  if (data.type === "entree_stock" && data.productName) {
    const existingProducts = getProducts(undefined, undefined, targetBoutiqueId);
    const existing = existingProducts.find(
      (p) => p.name.toLowerCase() === data.productName?.toLowerCase()
    );

    if (existing) {
      updateProduct(existing.id, {
        stockQuantity: existing.stockQuantity + (data.quantity || 1),
        costPrice: data.costPrice || existing.costPrice,
        unitPrice: data.sellingPrice || existing.unitPrice,
      });
    } else {
      createProduct({
        code: `SKU-${data.productName.substring(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        name: data.productName,
        slug: data.productName.toLowerCase().replace(/ /g, "-"),
        category: "Général",
        costPrice: data.costPrice || 0,
        unitPrice: data.sellingPrice || data.amount,
        vatRate: 18,
        unit: "Unité",
        stockQuantity: data.quantity || 1,
        visibleOnMarketplace: true,
        status: "active",
        boutiqueId: targetBoutiqueId,
      });
    }
  }

  // 3. SYNC VENTE ENTREE WITH PRODUCT STOCK DEDUCTION
  if (data.type === "vente_entree" && data.productName && data.quantity) {
    deductProductStock(data.productName, data.quantity);
  }

  notifyCashListeners();
  return newOp;
}

export function useCashOperations(boutiqueId?: string): CashOperation[] {
  const activeBoutique = getActiveBoutique();
  const targetId = boutiqueId || activeBoutique.id;
  const [ops, setOps] = useState<CashOperation[]>(getCashOperations(targetId));

  useEffect(() => {
    const handleUpdate = () => {
      setOps(getCashOperations(targetId));
    };

    window.addEventListener("vorteex_cash_operation_changed", handleUpdate);
    window.addEventListener("vorteex_boutique_changed", handleUpdate);
    return () => {
      window.removeEventListener("vorteex_cash_operation_changed", handleUpdate);
      window.removeEventListener("vorteex_boutique_changed", handleUpdate);
    };
  }, [targetId]);

  return ops;
}
