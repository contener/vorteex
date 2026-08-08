import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Facturo - SaaS de Facturation",
  description: "Solution SaaS de facturation pour entrepreneurs et entreprises.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full">
      <body className="h-full bg-slate-50 text-slate-900 antialiased selection:bg-blue-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
