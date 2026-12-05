"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import type { AdminDict } from "@/i18n/admin";
import type { Locale } from "@/i18n/config";
import { setAdminLanguage } from "@/app/(admin)/admin/admin-language";
import Logo from "./Logo";
import { CloseIcon, MenuIcon } from "./icons";

type Props = {
  locale: Locale;
  dict: AdminDict;
  username: string;
  logout: () => Promise<void>;
};

export default function AdminSidebar({ locale, dict, username, logout }: Props) {
  const pathname = usePathname() ?? "/admin";
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/admin", label: dict.navLeads, exact: true },
    { href: "/admin/properties", label: dict.navProperties, exact: false },
    { href: "/nl", label: dict.navWebsite, exact: false },
  ];

  const isActive = (href: string, exact: boolean) =>
    href.startsWith("/admin") &&
    (exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`));

  const nav = (
    <nav aria-label={dict.menu} className="mt-8 flex flex-1 flex-col gap-1">
      {links.map((link) => {
        const active = isActive(link.href, link.exact);
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            aria-current={active ? "page" : undefined}
            className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
              active
                ? "bg-cream/10 text-cream"
                : "text-cream/60 hover:bg-cream/5 hover:text-cream"
            }`}
          >
            {link.label}
            {active && <span className="h-1.5 w-1.5 rounded-full bg-clay-soft" />}
          </Link>
        );
      })}
    </nav>
  );

  const bottom = (
    <div className="mt-6 border-t border-cream/15 pt-5">
      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-cream/40">
        {dict.language}
      </p>
      <div className="mt-2 flex gap-1.5">
        {(["nl", "en"] as const).map((code) => (
          <form key={code} action={setAdminLanguage}>
            <input type="hidden" name="lang" value={code} />
            <input type="hidden" name="next" value={pathname} />
            <button
              type="submit"
              aria-pressed={locale === code}
              className={`rounded-full px-3 py-1.5 text-[0.7rem] font-bold uppercase tracking-wider transition ${
                locale === code
                  ? "bg-cream text-forest"
                  : "border border-cream/20 text-cream/60 hover:text-cream"
              }`}
            >
              {code}
            </button>
          </form>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        <span className="truncate text-xs text-cream/50">{username}</span>
        <form action={logout}>
          <button
            type="submit"
            className="rounded-full border border-cream/20 px-3 py-1.5 text-[0.72rem] font-semibold text-cream/80 transition hover:border-cream/40 hover:text-cream"
          >
            {dict.logout}
          </button>
        </form>
      </div>
    </div>
  );

  const brand = (
    <div>
      <Logo href="/admin" tone="light" size="sm" />
      <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cream/40">
        {dict.loginTitle}
      </p>
    </div>
  );

  return (
    <>
      <div className="flex items-center justify-between border-b border-cream/15 bg-forest px-4 py-3 lg:hidden">
        <Logo href="/admin" tone="light" size="sm" />
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="admin-nav"
          aria-label={open ? dict.logout : dict.menu}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-forest px-5 py-6 lg:flex">
        {brand}
        {nav}
        {bottom}
      </aside>

      {open && (
        <div
          id="admin-nav"
          className="fixed inset-0 z-50 flex flex-col bg-forest px-5 py-6 lg:hidden"
        >
          <div className="flex items-start justify-between">
            {brand}
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={dict.menu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream"
            >
              <CloseIcon />
            </button>
          </div>
          {nav}
          {bottom}
        </div>
      )}
    </>
  );
}
