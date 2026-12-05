"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import Logo from "./Logo";
import LanguageSwitch from "./LanguageSwitch";
import { CloseIcon, MenuIcon } from "./icons";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Header({ locale, dict }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: `/${locale}`, label: dict.nav.home, exact: true },
    { href: `/${locale}/how-it-works`, label: dict.nav.how, exact: false },
    { href: `/${locale}/about`, label: dict.nav.about, exact: false },
    { href: `/${locale}/faq`, label: dict.nav.faq, exact: false },
    { href: `/${locale}/contact`, label: dict.nav.contact, exact: false },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled
          ? "border-line bg-cream/95 backdrop-blur-md"
          : "border-transparent bg-cream"
      }`}
    >
      <div className="container-page grid h-[4.75rem] grid-cols-[1fr_auto] items-center gap-4 lg:grid-cols-[auto_1fr_auto]">
        <Logo href={`/${locale}`} />

        <nav
          aria-label={locale === "nl" ? "Hoofdnavigatie" : "Main navigation"}
          className="hidden items-center justify-center gap-1 lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href, link.exact) ? "page" : undefined}
              className={`rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition ${
                isActive(link.href, link.exact)
                  ? "bg-sand text-ink"
                  : "text-forest/70 hover:bg-sand/60 hover:text-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <div className="hidden sm:block">
            <LanguageSwitch
              locale={locale}
              label={dict.common.languageLabel}
              switchToLabel={locale === "nl" ? "Switch to English" : "Wissel naar Nederlands"}
            />
          </div>
          <Link href={`/${locale}/contact`} className="btn-accent hidden md:inline-flex">
            {dict.nav.cta}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.nav.close : dict.nav.menu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:bg-sand lg:hidden"
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[4.75rem] bottom-0 z-40 overflow-y-auto border-t border-line bg-cream lg:hidden"
        >
          <nav
            aria-label={locale === "nl" ? "Mobiele navigatie" : "Mobile navigation"}
            className="container-page flex flex-col gap-1 py-6"
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center justify-between rounded-2xl px-4 py-4 text-lg font-medium transition ${
                  isActive(link.href, link.exact)
                    ? "bg-sand text-ink"
                    : "text-forest hover:bg-sand/60"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <Link href={`/${locale}/contact`} className="btn-accent w-full">
                {dict.nav.cta}
              </Link>
              <div className="flex items-center justify-between rounded-2xl border border-line px-4 py-3">
                <span className="text-sm font-medium text-forest/70">
                  {dict.common.languageLabel}
                </span>
                <LanguageSwitch
                  locale={locale}
                  label={dict.common.languageLabel}
                  switchToLabel={locale === "nl" ? "Switch to English" : "Wissel naar Nederlands"}
                />
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
