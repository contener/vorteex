
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from '@/context/AuthContext';
import { MessageWrapper } from '@/components/MessageWrapper';
const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "VORTEEX - Un seul outil, infinie possibilités",
  description: "Plateforme tout-en-un de Gestion (Facturation, CRM) et Marketplace multi-vendeurs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={inter.className}>      <AuthProvider>
        <MessageWrapper>{children}</MessageWrapper>
      </AuthProvider></body>
    </html>
  );
}
