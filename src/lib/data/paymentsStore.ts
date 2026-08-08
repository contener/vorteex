import { PaymentRecord } from "./types";
import { updateInvoiceStatus } from "./invoicesStore";

const initialPayments: PaymentRecord[] = [
  {
    id: "pay-1",
    paymentNumber: "PAY-2024-001",
    invoiceId: "inv-128",
    invoiceNumber: "FAC-2024-00128",
    clientName: "Tech Solutions",
    paymentDate: "2024-06-14",
    amount: 2950000,
    paymentMethod: "Wave Mobile Money",
    reference: "WAVE-REF-889911",
    notes: "Règlement complet de la facture FAC-2024-00128.",
  },
  {
    id: "pay-2",
    paymentNumber: "PAY-2024-002",
    invoiceId: "inv-124",
    invoiceNumber: "FAC-2024-00124",
    clientName: "Innovate SARL",
    paymentDate: "2024-06-12",
    amount: 1003000,
    paymentMethod: "Virement bancaire",
    reference: "VIR-CBAO-991204",
    notes: "Virement bancaire reçu.",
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
        p.paymentNumber.toLowerCase().includes(q)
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
