import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a numeric amount in FCFA currency style (e.g. 250 000 FCFA)
 */
export function formatCurrency(amount: number, currency: string = "FCFA"): string {
  const formatted = new Intl.NumberFormat("fr-FR", {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${formatted} ${currency}`;
}

/**
 * Formats ISO or date string to French format DD/MM/YYYY or DD Month YYYY
 */
export function formatDate(dateString: string, style: "numeric" | "long" = "long"): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  if (style === "numeric") {
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  }

  return date.toLocaleDateString("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
