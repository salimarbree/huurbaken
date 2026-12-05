import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import "../../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Lead dashboard — Huurbaken",
  description: "Internal lead dashboard for Huurbaken.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-cream">{children}</body>
    </html>
  );
}
