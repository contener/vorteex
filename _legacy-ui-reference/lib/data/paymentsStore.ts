import { updateInvoiceStatus } from "./invoicesStore";

export interface PaymentRecord {
  id: string;
  paymentNumber: string;
  invoiceId: string;
  invoiceNumber: string;
  clientName: string;
  paymentDate: string;
  amount: number;
  paymentMethod: string;
  reference?: string;
  notes?: string;
}

const initialPayments: PaymentRecord[] = [
  {
    id: "pay-1",
    paymentNumber: "PAY-2024-001",
    invoiceId: "inv-127",
    invoiceNumber: "FAC-2024-00127",
    clientName: "Tech Solutions",
    paymentDate: "2024-06-15",
    amount: 1250000,
    paymentMethod: "Wave Mobile Money",
    reference: "WAVE-REF-889911",
    notes: "Règlement complet de la facture FAC-2024-00127.",
  },
  {
    id: "pay-2",
    paymentNumber: "PAY-2024-002",
    invoiceId: "inv-124",
    invoiceNumber: "FAC-2024-00124",
    clientName: "Innovate SARL",
    paymentDate: "2024-06-14",
    amount: 2150000,
    paymentMethod: "Virement bancaire",
    reference: "VIR-CBAO-991204",
    notes: "Virement bancaire reçu.",
  },
  {
    id: "pay-3",
    paymentNumber: "PAY-2024-003",
    invoiceId: "inv-129",
    invoiceNumber: "FAC-2024-00129",
    clientName: "Société ABC",
    paymentDate: "2024-06-16",
    amount: 1000000,
    paymentMethod: "Orange Money",
    reference: "OM-TXN-771122",
    notes: "Acompte partiel.",
  },
];

let paymentsMemory: PaymentRecord[] = [...initialPayments];

export function getPayments(searchQuery?: string): PaymentRecord[] {
  let list = [...paymentsMemory];
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.clientName.toLowerCase().includes(q) ||
        p.invoiceNumber.toLowerCase().includes(q) ||
        p.paymentNumber.toLowerCase().includes(q) ||
        p.paymentMethod.toLowerCase().includes(q)
    );
  }
  return list;
}

export function createPayment(data: Omit<PaymentRecord, "id" | "paymentNumber">): PaymentRecord {
  const nextNum = paymentsMemory.length + 1;
  const newPayment: PaymentRecord = {
    ...data,
    id: `pay-${Date.now()}`,
    paymentNumber: `PAY-2024-00${nextNum}`,
  };

  paymentsMemory = [newPayment, ...paymentsMemory];

  // Optionally mark corresponding invoice as paid if full amount
  if (data.invoiceId) {
    updateInvoiceStatus(data.invoiceId, "paid");
  }

  return newPayment;
}

export function deletePayment(id: string): boolean {
  const len = paymentsMemory.length;
  paymentsMemory = paymentsMemory.filter((p) => p.id !== id);
  return paymentsMemory.length < len;
}
