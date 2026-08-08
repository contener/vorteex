import { Client } from "./types";

const initialClients: Client[] = [
  {
    id: "cli-1",
    name: "Société ABC",
    email: "contact@societeabc.com",
    phone: "+221 77 123 45 67",
    address: "Rue 14x11 Médina, Dakar, Sénégal",
    totalInvoiced: 3540000,
    totalPaid: 1770000,
    status: "active",
    createdAt: "2024-01-15",
  },
  {
    id: "cli-2",
    name: "Tech Solutions",
    email: "billing@techsolutions.sn",
    phone: "+221 78 987 65 43",
    address: "Boulevard Djily Mbaye, Dakar, Sénégal",
    totalInvoiced: 5546000,
    totalPaid: 5546000,
    status: "active",
    createdAt: "2024-02-01",
  },
  {
    id: "cli-3",
    name: "AfriqConsulting",
    email: "compta@afriqconsulting.com",
    phone: "+225 07 11 22 33 44",
    address: "Plateau, Abidjan, Côte d'Ivoire",
    totalInvoiced: 944000,
    totalPaid: 0,
    status: "active",
    createdAt: "2024-03-10",
  },
  {
    id: "cli-4",
    name: "Dakar Commerce SARL",
    email: "contact@dakarcommerce.sn",
    phone: "+221 33 821 55 00",
    address: "Avenue Ponty, Dakar, Sénégal",
    totalInvoiced: 1250000,
    totalPaid: 1250000,
    status: "active",
    createdAt: "2024-04-05",
  },
  {
    id: "cli-5",
    name: "Innovate SARL",
    email: "contact@innovate.sn",
    phone: "+221 33 821 00 00",
    address: "Point E, Dakar, Sénégal",
    totalInvoiced: 1003000,
    totalPaid: 1003000,
    status: "active",
    createdAt: "2024-05-12",
  },
];

let clientsMemory: Client[] = [...initialClients];

export function getClients(searchQuery?: string): Client[] {
  let list = [...clientsMemory];
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q)
    );
  }
  return list;
}

export function getClientById(id: string): Client | undefined {
  return clientsMemory.find((c) => c.id === id);
}

export function createClient(data: Omit<Client, "id" | "totalInvoiced" | "totalPaid" | "createdAt">): Client {
  const newClient: Client = {
    ...data,
    id: `cli-${Date.now()}`,
    totalInvoiced: 0,
    totalPaid: 0,
    createdAt: new Date().toISOString().split("T")[0],
  };

  clientsMemory = [newClient, ...clientsMemory];
  return newClient;
}

export function updateClient(id: string, data: Partial<Client>): Client | null {
  const idx = clientsMemory.findIndex((c) => c.id === id);
  if (idx === -1) return null;
  clientsMemory[idx] = { ...clientsMemory[idx], ...data };
  return clientsMemory[idx];
}

export function deleteClient(id: string): boolean {
  const len = clientsMemory.length;
  clientsMemory = clientsMemory.filter((c) => c.id !== id);
  return clientsMemory.length < len;
}
