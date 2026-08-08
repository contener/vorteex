export interface LineItemInput {
  id?: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface CalculatedLineItem extends LineItemInput {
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

export function calculateInvoiceTotals(
  items: LineItemInput[],
  vatRatePercentage: number = 18
): InvoiceTotals {
  const vatMultiplier = vatRatePercentage / 100;

  const calculatedLines: CalculatedLineItem[] = items.map((item) => {
    const qty = Math.max(0, item.quantity || 0);
    const price = Math.max(0, item.unitPrice || 0);
    const lineSubtotal = Math.round(qty * price);
    const lineVat = Math.round(lineSubtotal * vatMultiplier);
    const lineTotal = lineSubtotal + lineVat;

    return {
      ...item,
      subtotal: lineSubtotal,
      vatAmount: lineVat,
      total: lineTotal,
    };
  });

  const subtotalHT = calculatedLines.reduce((acc, curr) => acc + curr.subtotal, 0);
  const vatAmount = Math.round(subtotalHT * vatMultiplier);
  const totalTTC = subtotalHT + vatAmount;

  return {
    lineItems: calculatedLines,
    subtotalHT,
    vatRate: vatRatePercentage,
    vatAmount,
    totalTTC,
  };
}
