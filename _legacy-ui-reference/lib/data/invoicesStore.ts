import { Invoice, InvoiceStatus } from "./types";
import { initialInvoices } from "./mock/invoices";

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
  const nextNumber = invoicesMemory.length + 129; // Auto increment FAC-2024-00xxx
  const newInvoice: Invoice = {
    ...data,
    id: `inv-${Date.now()}`,
    invoiceNumber: `FAC-2024-00${nextNumber}`,
  };

  invoicesMemory = [newInvoice, ...invoicesMemory];
  return newInvoice;
}

export function updateInvoiceStatus(id: string, newStatus: InvoiceStatus): Invoice | null {
  const index = invoicesMemory.findIndex((inv) => inv.id === id || inv.invoiceNumber === id);
  if (index === -1) return null;

  invoicesMemory[index] = {
    ...invoicesMemory[index],
    status: newStatus,
  };

  return invoicesMemory[index];
}

export function updateInvoice(id: string, data: Partial<Invoice>): Invoice | null {
  const index = invoicesMemory.findIndex((inv) => inv.id === id || inv.invoiceNumber === id);
  if (index === -1) return null;

  invoicesMemory[index] = {
    ...invoicesMemory[index],
    ...data,
  };

  return invoicesMemory[index];
}

export function deleteInvoice(id: string): boolean {
  const initialLength = invoicesMemory.length;
  invoicesMemory = invoicesMemory.filter((inv) => inv.id !== id && inv.invoiceNumber !== id);
  return invoicesMemory.length < initialLength;
}
