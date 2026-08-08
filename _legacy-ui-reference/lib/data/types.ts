export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'cancelled' | 'overdue';

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt?: string;
  totalInvoicesCount?: number;
  totalBilledAmount?: number;
}

export interface InvoiceLineItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
  vatAmount?: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientEmail?: string;
  clientPhone?: string;
  clientAddress?: string;
  issueDate: string;
  dueDate: string;
  currency: string;
  vatRate: number;
  subtotalAmount: number;
  vatAmount: number;
  totalAmount: number;
  status: InvoiceStatus;
  notes?: string;
  paymentMethod?: string;
  lineItems: InvoiceLineItem[];
}

export interface DashboardStats {
  totalInvoicesCount: number;
  totalInvoicesTrend: number;
  totalBilledAmount: number;
  totalBilledTrend: number;
  totalPaidAmount: number;
  totalPaidTrend: number;
  pendingAmount: number;
  pendingTrend: number;
}

export interface StatusDistributionItem {
  status: InvoiceStatus;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface RevenueDataPoint {
  month: string;
  billed: number;
  paid: number;
}

export interface QuickActionItem {
  id: string;
  title: string;
  href: string;
  primary?: boolean;
}

export interface ReminderItem {
  id: string;
  text: string;
  count: number;
  type: 'overdue' | 'pending';
  href: string;
}
