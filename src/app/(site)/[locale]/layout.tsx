import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fraunces, Inter } from "next/font/google";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getDictionary } from "@/i18n";
import { htmlLang, isLocale, locales, type Locale } from "@/i18n/config";

import "../../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    applicationName: "Huurbaken",
    alternates: {
      canonical: `/${locale}`,
      languages: {
        nl: "/nl",
        en: "/en",
        "x-default": "/nl",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Huurbaken",
      locale: locale === "en" ? "en_GB" : "nl_NL",
      title: dict.meta.home.title,
      description: dict.meta.home.description,
      url: `/${locale}`,
      images: [
        {
          url: "/images/hero.jpg",
          width: 1248,
          height: 832,
          alt: dict.home.images.facadeAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.home.title,
      description: dict.meta.home.description,
      images: ["/images/hero.jpg"],
    },
    robots: { index: true, follow: true },
    icons: { icon: "/favicon.svg", apple: "/logo/huurbaken-mark.svg" },
  };
}

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dict = getDictionary(locale);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Huurbaken",
    description: dict.meta.home.description,
    url: `/${locale}`,
    logo: "/logo/huurbaken-logo.svg",
    email: "hallo@huurbaken.nl",
    telephone: "+31201234567",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bakenplein 12",
      postalCode: "1017 AB",
      addressLocality: "Amsterdam",
      addressCountry: "NL",
    },
    areaServed: "Netherlands",
    knowsLanguage: ["nl", "en"],
  };

  return (
    <html lang={htmlLang[locale]} className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          {dict.common.skip}
        </a>
        <Header locale={locale} dict={dict} />
        <main id="main">{children}</main>
        <Footer locale={locale} dict={dict} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
