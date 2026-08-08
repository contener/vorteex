import { DashboardStats, RevenueDataPoint, StatusDistributionItem, QuickActionItem, ReminderItem } from "../types";
import { initialInvoices } from "./invoices";

export const mockDashboardStats: DashboardStats = {
  totalInvoicesCount: 128,
  totalInvoicesTrend: 12,
  totalBilledAmount: 12745000,
  totalBilledTrend: 18,
  totalPaidAmount: 8950000,
  totalPaidTrend: 15,
  pendingAmount: 3795000,
  pendingTrend: -5,
};

export const mockRevenueData: RevenueDataPoint[] = [
  { month: "Jan", billed: 3000000, paid: 1000000 },
  { month: "Fév", billed: 4800000, paid: 2200000 },
  { month: "Mar", billed: 6500000, paid: 3800000 },
  { month: "Avr", billed: 9800000, paid: 6000000 },
  { month: "Mai", billed: 7500000, paid: 5500000 },
  { month: "Juin", billed: 5000000, paid: 3500000 },
];

export const mockStatusDistribution: StatusDistributionItem[] = [
  { status: "draft", label: "Brouillon", count: 12, percentage: 9, color: "#94A3B8" },   // Slate 400
  { status: "sent", label: "Envoyée", count: 45, percentage: 35, color: "#3B82F6" },     // Blue 500
  { status: "paid", label: "Payée", count: 48, percentage: 37, color: "#22C55E" },       // Green 500
  { status: "overdue", label: "En retard", count: 23, percentage: 18, color: "#F97316" }, // Orange 500
];

export const mockLatestInvoices = initialInvoices;

export const mockQuickActions: QuickActionItem[] = [
  { id: "1", title: "Nouvelle facture", href: "/invoices/new", primary: true },
  { id: "2", title: "Nouveau client", href: "/clients" },
  { id: "3", title: "Nouveau devis", href: "/quotes/new" },
  { id: "4", title: "Enregistrer un paiement", href: "/payments/new" },
  { id: "5", title: "Ajouter une dépense", href: "/expenses/new" },
];

export const mockReminders: ReminderItem[] = [
  { id: "r1", text: "23 factures en retard", count: 23, type: "overdue", href: "/invoices?status=overdue" },
  { id: "r2", text: "5 paiements à enregistrer", count: 5, type: "pending", href: "/payments/pending" },
];
