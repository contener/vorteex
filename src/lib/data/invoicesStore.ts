import { Invoice, InvoiceStatus } from "./types";

const initialInvoices: Invoice[] = [
  {
    id: "inv-129",
    invoiceNumber: "FAC-2024-00129",
    clientId: "cli-1",
    clientName: "Société ABC",
    clientEmail: "contact@societeabc.com",
    clientPhone: "+221 77 123 45 67",
    clientAddress: "Rue 14x11 Médina, Dakar, Sénégal",
    issueDate: "2024-06-10",
    dueDate: "2024-06-25",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 1500000,
    vatAmount: 270000,
    totalAmount: 1770000,
    status: "sent",
    notes: "Règlement par virement bancaire sous 15 jours.",
    paymentMethod: "Virement bancaire",
    lineItems: [
      { id: "li-1", description: "Développement Application Mobile iOS/Android", quantity: 1, unitPrice: 1000000, lineTotal: 1000000 },
      { id: "li-2", description: "Design UI/UX & Prototypage Figma", quantity: 1, unitPrice: 500000, lineTotal: 500000 },
    ],
  },
  {
    id: "inv-128",
    invoiceNumber: "FAC-2024-00128",
    clientId: "cli-2",
    clientName: "Tech Solutions",
    clientEmail: "billing@techsolutions.sn",
    clientPhone: "+221 78 987 65 43",
    clientAddress: "Boulevard Djily Mbaye, Dakar",
    issueDate: "2024-06-01",
    dueDate: "2024-06-15",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 2500000,
    vatAmount: 450000,
    totalAmount: 2950000,
    status: "paid",
    notes: "Facture réglée le 14/06/2024 par Wave.",
    paymentMethod: "Wave Mobile Money",
    lineItems: [
      { id: "li-3", description: "Maintenance & Infogérance Serveurs (Trimestre)", quantity: 1, unitPrice: 2500000, lineTotal: 2500000 },
    ],
  },
  {
    id: "inv-127",
    invoiceNumber: "FAC-2024-00127",
    clientId: "cli-3",
    clientName: "AfriqConsulting",
    clientEmail: "compta@afriqconsulting.com",
    clientPhone: "+225 07 11 22 33 44",
    clientAddress: "Plateau, Abidjan, Côte d'Ivoire",
    issueDate: "2024-05-15",
    dueDate: "2024-05-30",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 800000,
    vatAmount: 144000,
    totalAmount: 944000,
    status: "overdue",
    notes: "Relance effectuée le 05/06/2024.",
    paymentMethod: "Virement bancaire",
    lineItems: [
      { id: "li-4", description: "Audit de sécurité & PenTesting", quantity: 1, unitPrice: 800000, lineTotal: 800000 },
    ],
  },
];

let invoicesMemory: Invoice[] = [...initialInvoices];

export function getInvoices(filterStatus?: InvoiceStatus | "all", searchQuery?: string): Invoice[] {
  let list = [...invoicesMemory];

  if (filterStatus && filterStatus !== "all") {
    list = list.filter((inv) => inv.status === filterStatus);
  }

  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (inv) =>
        inv.clientName.toLowerCase().includes(q) ||
        inv.invoiceNumber.toLowerCase().includes(q) ||
        (inv.notes && inv.notes.toLowerCase().includes(q))
    );
  }

  return list;
}

export function getInvoiceById(id: string): Invoice | undefined {
  return invoicesMemory.find((inv) => inv.id === id || inv.invoiceNumber === id);
}

export function createInvoice(data: Omit<Invoice, "id" | "invoiceNumber">): Invoice {
  const nextNum = invoicesMemory.length + 130;
  const newInvoice: Invoice = {
    ...data,
    id: `inv-${Date.now()}`,
    invoiceNumber: `FAC-2024-00${nextNum}`,
  };

  invoicesMemory = [newInvoice, ...invoicesMemory];
  return newInvoice;
}

export function updateInvoiceStatus(id: string, newStatus: InvoiceStatus): Invoice | null {
  const idx = invoicesMemory.findIndex((inv) => inv.id === id || inv.invoiceNumber === id);
  if (idx === -1) return null;
  invoicesMemory[idx] = { ...invoicesMemory[idx], status: newStatus };
  return invoicesMemory[idx];
}

export function updateInvoice(id: string, data: Partial<Invoice>): Invoice | null {
  const idx = invoicesMemory.findIndex((inv) => inv.id === id || inv.invoiceNumber === id);
  if (idx === -1) return null;
  invoicesMemory[idx] = { ...invoicesMemory[idx], ...data };
  return invoicesMemory[idx];
}

export function deleteInvoice(id: string): boolean {
  const len = invoicesMemory.length;
  invoicesMemory = invoicesMemory.filter((inv) => inv.id !== id && inv.invoiceNumber !== id);
  return invoicesMemory.length < len;
}
