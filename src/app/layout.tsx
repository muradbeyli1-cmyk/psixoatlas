import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--font-fraunces", display: "swap" });

export const metadata: Metadata = {
  title: "Psixoatlas — DSM-5-TR əsaslı klinik qərar dəstəyi",
  description:
    "Psixoloqlar üçün DSM-5-TR əsaslı diaqnostik köməkçi: simptom analizi, farmakoterapiya məlumatı, terapiya planı, seans sayı və texnikalar.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="az" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
