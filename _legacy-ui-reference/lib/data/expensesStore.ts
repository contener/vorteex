export interface ExpenseRecord {
  id: string;
  expenseNumber: string;
  date: string;
  category: string;
  description: string;
  vendor: string;
  amount: number;
  paymentMethod: string;
  status: "paid" | "pending";
  receiptPath?: string;
}

const initialExpenses: ExpenseRecord[] = [
  {
    id: "exp-1",
    expenseNumber: "DEP-2024-001",
    date: "2024-06-02",
    category: "Logiciels",
    description: "Abonnement Vercel Cloud & Supabase Pro",
    vendor: "Vercel Inc.",
    amount: 45000,
    paymentMethod: "Carte bancaire",
    status: "paid",
  },
  {
    id: "exp-2",
    expenseNumber: "DEP-2024-002",
    date: "2024-06-05",
    category: "Loyer",
    description: "Loyer bureau Akwa - Juin 2024",
    vendor: "Immobilière Akwa",
    amount: 350000,
    paymentMethod: "Virement bancaire",
    status: "paid",
  },
  {
    id: "exp-3",
    expenseNumber: "DEP-2024-003",
    date: "2024-06-10",
    category: "Marketing",
    description: "Campagne publicitaire Google Ads & LinkedIn",
    vendor: "Google Ireland",
    amount: 180000,
    paymentMethod: "Carte bancaire",
    status: "paid",
  },
  {
    id: "exp-4",
    expenseNumber: "DEP-2024-004",
    date: "2024-06-12",
    category: "Fournitures",
    description: "Cartouches d'encre et papier A4 factures",
    vendor: "Papeterie Centrale",
    amount: 25000,
    paymentMethod: "Espèces",
    status: "paid",
  },
];

let expensesMemory: ExpenseRecord[] = [...initialExpenses];

export function getExpenses(searchQuery?: string, category?: string): ExpenseRecord[] {
  let list = [...expensesMemory];

  if (category && category !== "all") {
    list = list.filter((e) => e.category === category);
  }

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (e) =>
        e.description.toLowerCase().includes(q) ||
        e.vendor.toLowerCase().includes(q) ||
        e.expenseNumber.toLowerCase().includes(q)
    );
  }

  return list;
}

export function createExpense(data: Omit<ExpenseRecord, "id" | "expenseNumber">): ExpenseRecord {
  const nextNum = expensesMemory.length + 1;
  const newExpense: ExpenseRecord = {
    ...data,
    id: `exp-${Date.now()}`,
    expenseNumber: `DEP-2024-00${nextNum}`,
  };

  expensesMemory = [newExpense, ...expensesMemory];
  return newExpense;
}

export function deleteExpense(id: string): boolean {
  const len = expensesMemory.length;
  expensesMemory = expensesMemory.filter((e) => e.id !== id);
  return expensesMemory.length < len;
}
