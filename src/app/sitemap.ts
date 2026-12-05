import type { MetadataRoute } from "next";

import { locales } from "@/i18n/config";

const pages = [
  { path: "", priority: 1 },
  { path: "/how-it-works", priority: 0.8 },
  { path: "/about", priority: 0.6 },
  { path: "/faq", priority: 0.7 },
  { path: "/contact", priority: 0.9 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${base}/${locale}${page.path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page.priority,
      alternates: {
        languages: {
          nl: `${base}/nl${page.path}`,
          en: `${base}/en${page.path}`,
        },
      },
    })),
  );
}
