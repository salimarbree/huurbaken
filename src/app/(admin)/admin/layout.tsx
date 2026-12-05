import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import { getAdminLocale } from "./admin-locale";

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
  title: "Huurbaken · Beheer",
  description: "Internal lead and property dashboard for Huurbaken.",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const locale = await getAdminLocale();

  return (
    <html lang={locale} className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-cream">{children}</body>
    </html>
  );
}
