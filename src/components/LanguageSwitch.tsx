"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { htmlLang, localeShort, locales, type Locale } from "@/i18n/config";

type Props = {
  locale: Locale;
  label: string;
  switchToLabel: string;
};

export default function LanguageSwitch({ locale, label, switchToLabel }: Props) {
  const pathname = usePathname() || `/${locale}`;

  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-line bg-white/70 p-1"
      aria-label={label}
    >
      {locales.map((code) => {
        const segments = pathname.split("/");
        segments[1] = code;
        const href = segments.join("/") || `/${code}`;
        const active = code === locale;

        return (
          <Link
            key={code}
            href={href}
            hrefLang={htmlLang[code]}
            aria-current={active ? "true" : undefined}
            aria-label={active ? undefined : switchToLabel}
            className={`rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider transition ${
              active
                ? "bg-forest text-cream"
                : "text-forest/60 hover:bg-sand hover:text-forest"
            }`}
          >
            {localeShort[code]}
          </Link>
        );
      })}
    </div>
  );
}
