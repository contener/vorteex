export interface ProductItem {
  id: string;
  code: string;
  name: string;
  category: string;
  unitPrice: number;
  vatRate: number;
  unit: string;
  description?: string;
}

const initialProducts: ProductItem[] = [
  {
    id: "prod-1",
    code: "DEV-UIUX",
    name: "Conception UI/UX & Design System",
    category: "Design",
    unitPrice: 500000,
    vatRate: 18,
    unit: "Forfait",
    description: "Prototypage Figma haute fidélité et design system.",
  },
  {
    id: "prod-2",
    code: "DEV-FRONT",
    name: "Développement Frontend (Next.js / React)",
    category: "Développement",
    unitPrice: 800000,
    vatRate: 18,
    unit: "Forfait",
    description: "Développement d'application web responsive.",
  },
  {
    id: "prod-3",
    code: "DEV-BACK",
    name: "Développement Backend & API Supabase",
    category: "Développement",
    unitPrice: 1200000,
    vatRate: 18,
    unit: "Forfait",
    description: "Architecture de base de données PostgreSQL, RLS et API REST/GraphQL.",
  },
  {
    id: "prod-4",
    code: "INFRA-CLOUD",
    name: "Maintenance Cloud & DevOps Mensuelle",
    category: "Infrastructure",
    unitPrice: 350000,
    vatRate: 18,
    unit: "Mois",
    description: "Supervision des serveurs, sauvegardes et mises à jour de sécurité.",
  },
  {
    id: "prod-5",
    code: "FORM-DEVOPS",
    name: "Formation & Transfert de compétences (2 jours)",
    category: "Formation",
    unitPrice: 300000,
    vatRate: 18,
    unit: "Session",
    description: "Formation pratique des équipes techniques.",
  },
];

let productsMemory: ProductItem[] = [...initialProducts];

export function getProducts(searchQuery?: string, category?: string): ProductItem[] {
  let list = [...productsMemory];

  if (category && category !== "all") {
    list = list.filter((p) => p.category === category);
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

export function createProduct(data: Omit<ProductItem, "id">): ProductItem {
  const newProduct: ProductItem = {
    ...data,
    id: `prod-${Date.now()}`,
  };
  productsMemory = [newProduct, ...productsMemory];
  return newProduct;
}

export function updateProduct(id: string, data: Partial<ProductItem>): ProductItem | null {
  const idx = productsMemory.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  productsMemory[idx] = { ...productsMemory[idx], ...data };
  return productsMemory[idx];
}

export function deleteProduct(id: string): boolean {
  const len = productsMemory.length;
  productsMemory = productsMemory.filter((p) => p.id !== id);
  return productsMemory.length < len;
}
