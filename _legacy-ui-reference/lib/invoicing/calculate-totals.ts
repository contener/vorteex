export interface LineItemInput {
  id?: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface CalculatedLineItem extends LineItemInput {
  id: string;
  subtotal: number;
  vatAmount: number;
  total: number;
}

export interface InvoiceTotals {
  lineItems: CalculatedLineItem[];
  subtotalHT: number;
  vatRate: number;
  vatAmount: number;
  totalTTC: number;
}

/**
 * Pure calculation function for line items and invoice totals in FCFA
 * Ensures exact rounding to nearest integer FCFA
 */
export function calculateInvoiceTotals(
  items: LineItemInput[],
  vatRate: number = 18
): InvoiceTotals {
  const lineItems: CalculatedLineItem[] = items.map((item, index) => {
    const qty = Math.max(0, item.quantity || 0);
    const price = Math.max(0, item.unitPrice || 0);
    const subtotal = Math.round(qty * price);
    const vatAmount = Math.round(subtotal * (vatRate / 100));
    const total = subtotal + vatAmount;

    return {
      id: item.id || `line-${index + 1}`,
      description: item.description || "",
      quantity: qty,
      unitPrice: price,
      subtotal,
      vatAmount,
      total,
    };
  });

  const subtotalHT = lineItems.reduce((acc, curr) => acc + curr.subtotal, 0);
  const vatAmount = Math.round(subtotalHT * (vatRate / 100));
  const totalTTC = subtotalHT + vatAmount;

  return {
    lineItems,
    subtotalHT,
    vatRate,
    vatAmount,
    totalTTC,
  };
}
