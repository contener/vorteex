import { OrderRecord, OrderStatus } from "./types";
import { createProspect } from "./prospectsStore";
import { createInvoice } from "./invoicesStore";

const initialOrders: OrderRecord[] = [
  {
    id: "ord-125",
    orderNumber: "#COM-1256",
    boutiqueName: "Ma Boutique",
    clientName: "Alain Mbida",
    clientPhone: "+237 6 90 11 22 33",
    clientEmail: "alain.mbida@gmail.com",
    productName: "iPhone 14 Pro Max",
    quantity: 1,
    totalAmount: 850000,
    currency: "FCFA",
    status: "pending",
    createdAt: "2024-06-18",
  },
  {
    id: "ord-124",
    orderNumber: "#COM-1255",
    boutiqueName: "Ma Boutique",
    clientName: "Béatrice Sagna",
    clientPhone: "+221 77 444 55 66",
    clientEmail: "beatrice.sagna@tech.sn",
    productName: "MacBook Air M2",
    quantity: 2,
    totalAmount: 2500000,
    currency: "FCFA",
    status: "confirmed",
    createdAt: "2024-06-17",
  },
  {
    id: "ord-123",
    orderNumber: "#COM-1254",
    boutiqueName: "Ma Boutique",
    clientName: "Charles Dupont",
    clientPhone: "+237 6 77 88 99 00",
    clientEmail: "c.dupont@entreprise.com",
    productName: "Casque JBL Tune 760",
    quantity: 1,
    totalAmount: 45000,
    currency: "FCFA",
    status: "fulfilled",
    createdAt: "2024-06-14",
  },
];

let ordersMemory: OrderRecord[] = [...initialOrders];

export function getOrders(searchQuery?: string): OrderRecord[] {
  let list = [...ordersMemory];
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (o) =>
        o.clientName.toLowerCase().includes(q) ||
        o.orderNumber.toLowerCase().includes(q) ||
        o.productName.toLowerCase().includes(q)
    );
  }
  return list;
}

export function createMarketplaceOrder(data: {
  productName: string;
  unitPrice: number;
  quantity: number;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  notes?: string;
}): { order: OrderRecord; invoiceId?: string } {
  const nextNum = ordersMemory.length + 1257;
  const totalAmount = data.unitPrice * data.quantity;

  // 1. Create Prospect in CRM
  const prospect = createProspect({
    fullName: data.clientName,
    phone: data.clientPhone,
    email: data.clientEmail || "",
    source: "marketplace_order",
    sourceRefName: `${data.productName} (x${data.quantity})`,
    status: "new",
    notes: data.notes || "Commande directement initiée sur la vitrine Marketplace.",
  });

  // 2. Create Draft Invoice in Gestion
  const invoice = createInvoice({
    clientId: prospect.id,
    clientName: data.clientName,
    clientEmail: data.clientEmail || "",
    clientPhone: data.clientPhone,
    clientAddress: "Marketplace Commandes",
    issueDate: new Date().toISOString().split("T")[0],
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    currency: "FCFA",
    vatRate: 18,
    subtotalAmount: totalAmount,
    vatAmount: Math.round(totalAmount * 0.18),
    totalAmount: Math.round(totalAmount * 1.18),
    status: "draft",
    notes: `Facture auto-générée depuis la commande Marketplace #COM-${nextNum}`,
    paymentMethod: "Orange Money / Wave",
    lineItems: [
      {
        id: `li-${Date.now()}`,
        description: data.productName,
        quantity: data.quantity,
        unitPrice: data.unitPrice,
        lineTotal: totalAmount,
      },
    ],
  });

  // 3. Create Order
  const newOrder: OrderRecord = {
    id: `ord-${Date.now()}`,
    orderNumber: `#COM-${nextNum}`,
    boutiqueName: "Ma Boutique",
    clientName: data.clientName,
    clientPhone: data.clientPhone,
    clientEmail: data.clientEmail,
    productName: data.productName,
    quantity: data.quantity,
    totalAmount: Math.round(totalAmount * 1.18),
    currency: "FCFA",
    status: "pending",
    invoiceId: invoice.id,
    prospectId: prospect.id,
    createdAt: new Date().toISOString().split("T")[0],
  };

  ordersMemory = [newOrder, ...ordersMemory];

  return { order: newOrder, invoiceId: invoice.id };
}

export function updateOrderStatus(id: string, status: OrderStatus): OrderRecord | null {
  const idx = ordersMemory.findIndex((o) => o.id === id);
  if (idx === -1) return null;
  ordersMemory[idx] = { ...ordersMemory[idx], status };
  return ordersMemory[idx];
}
