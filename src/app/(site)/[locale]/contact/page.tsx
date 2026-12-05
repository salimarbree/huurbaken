import type { Metadata } from "next";
import Image from "next/image";

import LeadForm from "@/components/LeadForm";
import PageHero from "@/components/PageHero";
import { Mail, MapPin, Phone } from "@/components/icons";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.contact.title,
    description: dict.meta.contact.description,
    alternates: pageAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const contact = dict.contact;

  const icons = [Phone, Mail, MapPin, MapPin];

  return (
    <>
      <PageHero
        eyebrow={contact.hero.eyebrow}
        title={contact.hero.title}
        intro={contact.hero.intro}
      />

      <section className="container-page py-14 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="rounded-4xl border border-line bg-white p-6 shadow-card sm:p-9">
            <h2 className="text-2xl font-semibold">{contact.formTitle}</h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest/70">
              {contact.formIntro}
            </p>
            <LeadForm locale={locale} dict={dict} className="mt-7" id="contact-form" />
          </div>

          <aside className="space-y-5">
            <div className="rounded-3xl border border-line bg-sand/50 p-6 sm:p-7">
              <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest/50">
                {contact.details.title}
              </h2>
              <ul className="mt-5 space-y-4">
                {contact.details.items.map((item, index) => {
                  const Icon = icons[index] ?? Phone;
                  return (
                    <li key={item.label} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-clay">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-forest/45">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-[0.95rem] font-medium text-ink transition hover:text-clay"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[0.95rem] font-medium text-ink">{item.value}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-sm font-semibold text-ink">{contact.details.hoursTitle}</h2>
              <p className="mt-1.5 text-sm text-forest/75">{contact.details.hours}</p>
              <p className="mt-3 text-xs leading-relaxed text-forest/55">
                {contact.details.hoursNote}
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl">
              <Image
                src="/images/interior.jpg"
                alt={dict.home.images.interiorAlt}
                width={1184}
                height={880}
                sizes="(max-width: 1024px) 100vw, 32vw"
                className="h-56 w-full object-cover"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
