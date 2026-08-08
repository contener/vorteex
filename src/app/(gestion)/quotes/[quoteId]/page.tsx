"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Printer, Trash2 } from "lucide-react";
import { getQuoteById, convertQuoteToInvoice, deleteQuote } from "@/lib/data/quotesStore";
import { getCompanyProfile } from "@/lib/data/companyStore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { VorteexSidebar } from "@/components/layout/VorteexSidebar";
import { VorteexHeader } from "@/components/layout/VorteexHeader";

export default function QuoteDetailPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const params = useParams();
  const router = useRouter();
  const quoteId = params?.quoteId as string;

  const quote = getQuoteById(quoteId);
  const company = getCompanyProfile();

  if (!quote) {
    return (
      <div className="p-12 text-center bg-white rounded-2xl border border-slate-200 space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Devis introuvable</h2>
        <Link href="/quotes" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs">
          <ArrowLeft className="w-4 h-4" />
          <span>Retour aux devis</span>
        </Link>
      </div>
    );
  }

  const handleConvert = () => {
    if (confirm(`Convertir immédiatement le devis ${quote.quoteNumber} en facture récurrente/officielle ?`)) {
      const inv = convertQuoteToInvoice(quote.id);
      if (inv) {
        router.push(`/invoices/${inv.id}`);
      }
    }
  };

  const handleDelete = () => {
    if (confirm(`Supprimer le devis ${quote.quoteNumber} ?`)) {
      deleteQuote(quote.id);
      router.push("/quotes");
    }
  };

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans">
      <VorteexSidebar
        mode="app"
        isOpenMobile={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        <VorteexHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="p-4 md:p-8 max-w-5xl mx-auto w-full space-y-6 pb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
                <Link href="/quotes" className="hover:text-purple-600">Devis</Link>
                <span>/</span>
                <span className="text-slate-700">{quote.quoteNumber}</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Devis {quote.quoteNumber}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {quote.status !== "converted" && (
                <button
                  onClick={handleConvert}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold shadow-md shadow-purple-600/30 hover:bg-purple-700"
                >
                  <ArrowRight className="w-4 h-4" />
                  <span>Convertir en Facture</span>
                </button>
              )}

              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-2xs hover:bg-slate-50"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>Imprimer</span>
              </button>

              <button
                onClick={handleDelete}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold hover:bg-rose-100"
              >
                <Trash2 className="w-4 h-4" />
                <span>Supprimer</span>
              </button>
            </div>
          </div>

          {/* Quote Document View */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-lg p-8 md:p-12 space-y-8 text-slate-800">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-6 pb-6 border-b border-slate-100">
              <div>
                <div className="flex items-center gap-3">
                  {company.logoUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={company.logoUrl}
                      alt={company.name}
                      className="w-12 h-12 rounded-xl object-contain border border-slate-200 p-0.5"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center font-black text-lg">
                      {company.name.substring(0, 2).toUpperCase()}
                    </div>
                  )}
                  <span className="font-extrabold text-purple-600 tracking-tight text-xl">
                    {company.name}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2">{company.address} - {company.city}, {company.country}</p>
              </div>

              <div className="text-left sm:text-right">
                <h2 className="text-2xl font-black text-slate-900">DEVIS / PROPOSITION</h2>
                <p className="text-sm font-bold text-purple-600 mt-0.5">{quote.quoteNumber}</p>
                <p className="text-xs text-slate-500 mt-2">
                  Date : {formatDate(quote.issueDate)} | Valide jusqu&apos;au : {formatDate(quote.validUntil)}
                </p>
              </div>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 text-xs">
              <span className="text-[10px] font-bold uppercase text-slate-400 block mb-1">
                Destinataire :
              </span>
              <p className="font-bold text-slate-900 text-base">{quote.clientName}</p>
              <p className="text-slate-600">{quote.clientAddress}</p>
              <p className="text-slate-600">Tél : {quote.clientPhone}</p>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200/80">
              <table className="w-full text-left text-xs">
                <thead className="bg-purple-600 text-white font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-3 px-4">Désignation</th>
                    <th className="py-3 px-4 text-center">Quantité</th>
                    <th className="py-3 px-4 text-right">Prix Unitaire</th>
                    <th className="py-3 px-4 text-right">Montant Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quote.lineItems.map((item, idx) => (
                    <tr key={item.id || idx}>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">{item.description}</td>
                      <td className="py-3.5 px-4 text-center font-medium">{item.quantity}</td>
                      <td className="py-3.5 px-4 text-right font-medium">{formatCurrency(item.unitPrice)}</td>
                      <td className="py-3.5 px-4 text-right font-bold text-slate-900">{formatCurrency(item.lineTotal)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-start gap-6 pt-4">
              <div className="text-xs text-slate-500 max-w-md">
                <p className="font-bold text-slate-700">Conditions du devis :</p>
                <p className="mt-1">{quote.notes || "Devis valable 30 jours."}</p>
              </div>

              <div className="w-72 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600 font-semibold px-2">
                  <span>Sous-total HT</span>
                  <span>{formatCurrency(quote.subtotalAmount)}</span>
                </div>
                <div className="flex justify-between text-slate-600 font-semibold px-2">
                  <span>TVA (18%)</span>
                  <span>{formatCurrency(quote.vatAmount)}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold bg-purple-600 text-white p-3.5 rounded-xl shadow-md">
                  <span>TOTAL ESTIMÉ</span>
                  <span>{formatCurrency(quote.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
