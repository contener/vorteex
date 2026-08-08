import { Prospect } from "./types";

const initialProspects: Prospect[] = [
  {
    id: "prosp-1",
    prospectNumber: "PRS-2024-001",
    fullName: "Alain Mbida",
    email: "alain.mbida@gmail.com",
    phone: "+237 6 90 11 22 33",
    source: "marketplace_order",
    sourceRefName: "iPhone 14 Pro Max",
    status: "new",
    notes: "Souhaite une livraison rapide à Akwa.",
    createdAt: "2024-06-18",
  },
  {
    id: "prosp-2",
    prospectNumber: "PRS-2024-002",
    fullName: "Béatrice Sagna",
    email: "beatrice.sagna@tech.sn",
    phone: "+221 77 444 55 66",
    source: "marketplace_quote",
    sourceRefName: "Devis 5 x MacBook Air M2",
    status: "contacted",
    notes: "Demande de remise de 5% pour achat groupé.",
    createdAt: "2024-06-17",
  },
  {
    id: "prosp-3",
    prospectNumber: "PRS-2024-003",
    fullName: "Charles Dupont",
    email: "c.dupont@entreprise.com",
    phone: "+237 6 77 88 99 00",
    source: "whatsapp",
    sourceRefName: "Contact WhatsApp",
    status: "qualified",
    notes: "Intéressé par le pack infogérance.",
    createdAt: "2024-06-15",
  },
];

let prospectsMemory: Prospect[] = [...initialProspects];

export function getProspects(searchQuery?: string): Prospect[] {
  let list = [...prospectsMemory];
  if (searchQuery && searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.fullName.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phone.includes(q) ||
        p.prospectNumber.toLowerCase().includes(q)
    );
  }
  return list;
}

export function createProspect(data: Omit<Prospect, "id" | "prospectNumber" | "createdAt">): Prospect {
  const nextNum = prospectsMemory.length + 1;
  const newProspect: Prospect = {
    ...data,
    id: `prosp-${Date.now()}`,
    prospectNumber: `PRS-2024-00${nextNum}`,
    createdAt: new Date().toISOString().split("T")[0],
  };

  // Upsert by email or phone to avoid duplicates
  const existingIdx = prospectsMemory.findIndex(
    (p) => (data.email && p.email.toLowerCase() === data.email.toLowerCase()) || (data.phone && p.phone === data.phone)
  );

  if (existingIdx !== -1) {
    prospectsMemory[existingIdx] = {
      ...prospectsMemory[existingIdx],
      sourceRefName: data.sourceRefName || prospectsMemory[existingIdx].sourceRefName,
      status: "new",
    };
    return prospectsMemory[existingIdx];
  }

  prospectsMemory = [newProspect, ...prospectsMemory];
  return newProspect;
}

export function updateProspectStatus(id: string, newStatus: Prospect["status"]): Prospect | null {
  const idx = prospectsMemory.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  prospectsMemory[idx] = { ...prospectsMemory[idx], status: newStatus };
  return prospectsMemory[idx];
}

export function deleteProspect(id: string): boolean {
  const len = prospectsMemory.length;
  prospectsMemory = prospectsMemory.filter((p) => p.id !== id);
  return prospectsMemory.length < len;
}
