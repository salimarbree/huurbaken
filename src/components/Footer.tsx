import Link from "next/link";

import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import Logo from "./Logo";
import { Mail, MapPin, Phone } from "./icons";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export default function Footer({ locale, dict }: Props) {
  const year = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/how-it-works`, label: dict.nav.how },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/faq`, label: dict.nav.faq },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const legalLinks = [
    { href: `/${locale}/privacy`, label: locale === "nl" ? "Privacyverklaring" : "Privacy statement" },
    { href: `/${locale}/terms`, label: locale === "nl" ? "Voorwaarden" : "Terms" },
  ];

  return (
    <footer className="mt-24 border-t border-line bg-sand/50">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo href={`/${locale}`} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-forest/70">
              {dict.footer.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-forest/60">
              <span className="h-1.5 w-1.5 rounded-full bg-clay" />
              NL · EN
            </div>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest/50">
              {dict.footer.navTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-forest/80 transition hover:text-clay"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest/50">
              {dict.footer.legalTitle}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-forest/80 transition hover:text-clay"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin"
                  className="text-sm text-forest/50 transition hover:text-clay"
                >
                  {locale === "nl" ? "Beheer" : "Admin"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest/50">
              {dict.footer.contactTitle}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-forest/80">
              <li>
                <a href="mailto:hallo@huurbaken.nl" className="flex items-start gap-2.5 transition hover:text-clay">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  hallo@huurbaken.nl
                </a>
              </li>
              <li>
                <a href="tel:+31201234567" className="flex items-start gap-2.5 transition hover:text-clay">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                  +31 20 123 45 67
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-clay" />
                <span className="whitespace-pre-line">{dict.footer.address}</span>
              </li>
            </ul>
            <p className="mt-4 text-xs text-forest/50">{dict.footer.kvk}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-forest/55 md:flex-row md:items-start md:justify-between">
          <p>
            © {year} Huurbaken B.V. {dict.footer.rights}
          </p>
          <p className="max-w-xl md:text-right">{dict.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
