import { Client } from "./types";
import { initialClients } from "./mock/clients";

// Global in-memory storage for clients
let clientsMemory: Client[] = [...initialClients];

export function getClients(): Client[] {
  return clientsMemory;
}

export function getClientById(id: string): Client | undefined {
  return clientsMemory.find((c) => c.id === id);
}

export function createClient(data: Omit<Client, "id">): Client {
  const newClient: Client = {
    ...data,
    id: `cli-${Date.now()}`,
    createdAt: new Date().toISOString().split("T")[0],
    totalInvoicesCount: 0,
    totalBilledAmount: 0,
  };
  clientsMemory = [newClient, ...clientsMemory];
  return newClient;
}

export function updateClient(id: string, data: Partial<Client>): Client | null {
  const index = clientsMemory.findIndex((c) => c.id === id);
  if (index === -1) return null;

  clientsMemory[index] = {
    ...clientsMemory[index],
    ...data,
  };

  return clientsMemory[index];
}

export function deleteClient(id: string): boolean {
  const initialLength = clientsMemory.length;
  clientsMemory = clientsMemory.filter((c) => c.id !== id);
  return clientsMemory.length < initialLength;
}
