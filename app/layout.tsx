import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KARIBO Services | Solutions RH & Externalisation à Madagascar",
  description: "Expert en portage salarial, recrutement et gestion des ressources humaines à Madagascar et en Afrique. Plus de 10 ans d'expertise au service de votre croissance.",
  keywords: ["RH", "Madagascar", "Portage salarial", "Recrutement", "Externalisation", "KARIBO Services"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
      </body>
    </html>
  );
}
