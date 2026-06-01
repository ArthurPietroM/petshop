import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "PataFeliz Pet Shop | Fortaleza-CE",
  description: "O melhor pet shop de Fortaleza. Produtos, serviços veterinários, banho & tosa, hotel para pets e muito mais!",
  keywords: "pet shop, veterinário, banho e tosa, hotel para pets, fortaleza, ceará",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main style={{ minHeight: "calc(100vh - 80px)" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
