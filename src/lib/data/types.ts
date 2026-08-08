export type InvoiceStatus = "draft" | "sent" | "paid" | "overdue" | "cancelled";
export type QuoteStatus = "draft" | "sent" | "accepted" | "rejected" | "converted";
export type ProspectStatus = "new" | "contacted" | "qualified" | "converted" | "lost";
export type OrderStatus = "pending" | "confirmed" | "fulfilled" | "cancelled";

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
  orderId?: string;
}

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

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  totalInvoiced: number;
  totalPaid: number;
  status: "active" | "inactive";
  createdAt: string;
}

export interface Prospect {
  id: string;
  prospectNumber: string;
  fullName: string;
  email: string;
  phone: string;
  source: "marketplace_order" | "marketplace_quote" | "marketplace_contact" | "whatsapp" | "manual";
  sourceRefName?: string;
  status: ProspectStatus;
  notes?: string;
  convertedClientId?: string;
  createdAt: string;
}

export interface ProductItem {
  id: string;
  code: string;
  name: string;
  slug: string;
  category: string;
  unitPrice: number;
  costPrice?: number;
  vatRate: number;
  unit: string;
  stockQuantity: number;
  viewsCount: number;
  imageUrl?: string;
  description?: string;
  specs?: string[];
  visibleOnMarketplace: boolean;
  status: "active" | "draft" | "archived";
  boutiqueId?: string;
}

export interface OrderRecord {
  id: string;
  orderNumber: string;
  boutiqueName: string;
  clientName: string;
  clientPhone: string;
  clientEmail?: string;
  productName: string;
  quantity: number;
  totalAmount: number;
  currency: string;
  status: OrderStatus;
  invoiceId?: string;
  prospectId?: string;
  createdAt: string;
}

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

export interface ExpenseRecord {
  id: string;
  expenseNumber: string;
  date: string;
  category: string;
  description: string;
  vendor: string;
  amount: number;
  paymentMethod: string;
  status: "paid" | "pending";
}

export interface StoryItem {
  id: string;
  type: "video" | "image";
  url: string;
  caption: string;
  createdAt: string; // Expires after 24 hours
  order: number;
}

export interface CompanyProfile {
  id: string;
  name: string;
  legalForm: string;
  vatNumber: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  country: string;
  currency: string;
  defaultVatRate: number;
  paymentInstructions: string;
  legalFooter: string;
  whatsappNumber: string;
  facebookUrl?: string;
  instagramUrl?: string;
  tiktokUrl?: string;
  youtubeUrl?: string;
  boutiqueSlug: string;
  boutiqueStatus: "draft" | "published";
  category: string;
  viewsCount: number;
  ordersCount: number;
  revenueFCFA: number;
  logoUrl?: string;
  bannerUrl?: string;
  isDefault?: boolean;
  subscribersCount?: number;
  storyVideoUrl?: string;
  storyImageUrl?: string;
  storyCaption?: string;
  hasActiveStory?: boolean;
  stories?: StoryItem[];
}

export type BoutiqueProfile = CompanyProfile;

