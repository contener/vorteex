import { InvoiceLineItem } from "./types";
import { createInvoice } from "./invoicesStore";

export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected" | "converted";

export interface Quote {
  id: string;
  quoteNumber: string;
  clientId: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  clientAddress?: string;
  issueDate: string;
  validUntil: string;
  currency: string;
  vatRate: number;
  subtotalAmount: number;
  vatAmount: number;
  totalAmount: number;
  status: QuoteStatus;
  notes?: string;
  lineItems: InvoiceLineItem[];
}

const initialQuotes: Quote[] = [
  {
    id: "q-101",
    quoteNumber: "DEV-2024-00101",
    clientId: "cli-1",
    clientName: "Société ABC",
    clientEmail: "contact@societeabc.com",
    clientPhone: "+221 77 123 45 67",
    clientAddress: "Rue 14x11 Médina, Dakar, Sénégal",
    issueDate: "2024-06-01",
    validUntil: "2024-07-01",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 1500000,
    vatAmount: 270000,
    totalAmount: 1770000,
    status: "accepted",
    notes: "Devis pour la refonte complète du portail Web.",
    lineItems: [
      { id: "qli-1", description: "Audit & Spécifications", quantity: 1, unitPrice: 500000, lineTotal: 500000 },
      { id: "qli-2", description: "Développement spécifique", quantity: 1, unitPrice: 1000000, lineTotal: 1000000 },
    ],
  },
  {
    id: "q-102",
    quoteNumber: "DEV-2024-00102",
    clientId: "cli-2",
    clientName: "Tech Solutions",
    clientEmail: "billing@techsolutions.sn",
    clientPhone: "+221 78 987 65 43",
    clientAddress: "Boulevard Djily Mbaye, Dakar",
    issueDate: "2024-06-05",
    validUntil: "2024-07-05",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 2200000,
    vatAmount: 396000,
    totalAmount: 2596000,
    status: "sent",
    notes: "Offre d'infogérance mensuelle.",
    lineItems: [
      { id: "qli-3", description: "Infogérance système 6 mois", quantity: 6, unitPrice: 366666, lineTotal: 2200000 },
    ],
  },
  {
    id: "q-103",
    quoteNumber: "DEV-2024-00103",
    clientId: "cli-5",
    clientName: "Innovate SARL",
    clientEmail: "contact@innovate.sn",
    clientPhone: "+221 33 821 00 00",
    clientAddress: "Point E, Dakar",
    issueDate: "2024-06-10",
    validUntil: "2024-07-10",
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: 850000,
    vatAmount: 153000,
    totalAmount: 1003000,
    status: "draft",
    notes: "Devis initial.",
    lineItems: [
      { id: "qli-4", description: "Formation DevOps", quantity: 1, unitPrice: 850000, lineTotal: 850000 },
    ],
  },
];

let quotesMemory: Quote[] = [...initialQuotes];

export function getQuotes(filterStatus?: QuoteStatus | "all", searchQuery?: string): Quote[] {
  let list = [...quotesMemory];
  if (filterStatus && filterStatus !== "all") {
    list = list.filter((q) => q.status === filterStatus);
  }
  if (searchQuery && searchQuery.trim()) {
    const term = searchQuery.toLowerCase().trim();
    list = list.filter(
      (q) =>
        q.clientName.toLowerCase().includes(term) ||
        q.quoteNumber.toLowerCase().includes(term)
    );
  }
  return list;
}

export function getQuoteById(id: string): Quote | undefined {
  return quotesMemory.find((q) => q.id === id || q.quoteNumber === id);
}

export function createQuote(data: Omit<Quote, "id" | "quoteNumber">): Quote {
  const nextNum = quotesMemory.length + 104;
  const newQuote: Quote = {
    ...data,
    id: `q-${Date.now()}`,
    quoteNumber: `DEV-2024-00${nextNum}`,
  };
  quotesMemory = [newQuote, ...quotesMemory];
  return newQuote;
}

export function updateQuoteStatus(id: string, newStatus: QuoteStatus): Quote | null {
  const idx = quotesMemory.findIndex((q) => q.id === id || q.quoteNumber === id);
  if (idx === -1) return null;
  quotesMemory[idx] = { ...quotesMemory[idx], status: newStatus };
  return quotesMemory[idx];
}

export function convertQuoteToInvoice(quoteId: string) {
  const quote = getQuoteById(quoteId);
  if (!quote) return null;

  // Create real invoice from quote data
  const createdInvoice = createInvoice({
    clientId: quote.clientId,
    clientName: quote.clientName,
    clientEmail: quote.clientEmail,
    clientPhone: quote.clientPhone,
    clientAddress: quote.clientAddress,
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    currency: quote.currency,
    vatRate: quote.vatRate,
    subtotalAmount: quote.subtotalAmount,
    vatAmount: quote.vatAmount,
    totalAmount: quote.totalAmount,
    status: "draft",
    notes: `Facture générée depuis le devis ${quote.quoteNumber}. ${quote.notes || ""}`,
    paymentMethod: "Virement bancaire",
    lineItems: quote.lineItems,
  });

  // Mark quote as converted
  updateQuoteStatus(quote.id, "converted");

  return createdInvoice;
}

export function deleteQuote(id: string): boolean {
  const len = quotesMemory.length;
  quotesMemory = quotesMemory.filter((q) => q.id !== id && q.quoteNumber !== id);
  return quotesMemory.length < len;
}
