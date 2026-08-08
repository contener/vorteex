"use client";

import React from "react";
import { useParams } from "next/navigation";
import { InvoiceForm } from "@/components/invoices/InvoiceForm";
import { getInvoiceById } from "@/lib/data/invoicesStore";

export default function EditInvoicePage() {
  const params = useParams();
  const invoiceId = params?.invoiceId as string;

  const invoice = getInvoiceById(invoiceId);

  if (!invoice) {
    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-slate-200">
        <h2 className="text-lg font-bold text-slate-900">Facture introuvable</h2>
        <p className="text-xs text-slate-500 mt-1">La facture demandée n&apos;existe pas.</p>
      </div>
    );
  }

  return <InvoiceForm initialData={invoice} isEdit />;
}
