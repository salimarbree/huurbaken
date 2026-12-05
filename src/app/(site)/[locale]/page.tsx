import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import HeroQuick from "@/components/HeroQuick";
import LeadForm from "@/components/LeadForm";
import PropertyExplorer from "@/components/PropertyExplorer";
import { ArrowRight, Check, Shield, Spark } from "@/components/icons";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { prisma } from "@/lib/db";
import { formatEuro } from "@/lib/format";
import { pageAlternates } from "@/lib/seo";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ locale: Locale }> };

const featureImages = [
  "/images/interior.jpg",
  "/images/facade.jpg",
  "/images/case-utrecht.jpg",
  "/images/case-rotterdam.jpg",
];



export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.home.title,
    description: dict.meta.home.description,
    alternates: pageAlternates(locale),
  };
}

export default async function HomePage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const home = dict.home;
  const prefix = `/${locale}`;

  const properties = await prisma.property.findMany({
    where: { status: { in: ["available", "under-offer"] } },
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
    take: 6,
  });

  const statusLabels = home.properties.status as Record<string, string>;
  const explorerProperties = properties.map((property) => ({
    id: property.id,
    slug: property.slug,
    title: property.title,
    address: property.address,
    city: property.city,
    price: formatEuro(property.price),
    rent: property.rent ? formatEuro(property.rent) : null,
    units: property.units,
    type: property.propertyType,
    typeLabel:
      dict.form.propertyTypes.find((option) => option.value === property.propertyType)?.label ??
      property.propertyType,
    image: property.image,
    status: property.status,
    statusLabel: statusLabels[property.status] ?? property.status,
  }));

  return (
    <>
      <section className="relative isolate overflow-hidden bg-forest">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-wide.jpg"
            alt={home.hero.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-forest/80 to-forest/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-ink/10" />
        </div>

        <div className="container-page relative pb-28 pt-14 text-cream sm:pb-36 sm:pt-20 lg:pb-40 lg:pt-24">
          <p className="inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-clay-soft">
            <Spark className="h-3.5 w-3.5" />
            {home.hero.eyebrow}
          </p>
          <h1 className="mt-5 max-w-3xl text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[4.1rem]">
            {home.hero.title}{" "}
            <span className="bg-gradient-to-r from-clay-soft via-[#EDC4A5] to-clay bg-clip-text text-transparent">
              {home.hero.titleAccent}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-cream/75 sm:text-lg">
            {home.hero.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`${prefix}/contact`} className="btn-accent">
              {dict.common.ctaOffer}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={`${prefix}/how-it-works`}
              className="btn border border-cream/25 text-cream hover:border-cream/50 hover:bg-cream/10"
            >
              {dict.common.ctaHow}
            </Link>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
            {home.hero.bullets.map((bullet) => (
              <li
                key={bullet}
                className="inline-flex items-center gap-2 text-sm font-medium text-cream/75"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cream/10">
                  <Check className="h-3.5 w-3.5 text-clay-soft" />
                </span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="container-page relative z-10 -mt-20 sm:-mt-24">
        <HeroQuick locale={locale} dict={dict} />
      </div>

      <section aria-label={dict.common.ctaHow} className="container-page pt-14 sm:pt-16">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {home.features.map((feature, index) => (
            <li key={feature.title} className="flex items-start gap-3.5">
              <span className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                <Image
                  src={featureImages[index] ?? featureImages[0]}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </span>
              <div>
                <h2 className="text-[0.92rem] font-bold leading-snug text-ink">
                  {feature.title}
                </h2>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-forest/60">
                  {feature.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="voorbeelden" className="container-page pt-20 sm:pt-28">
        <div className="max-w-2xl">
          <p className="eyebrow">{home.properties.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
            {home.properties.title}
          </h2>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-forest/70">
            {home.properties.intro}
          </p>
        </div>

        <PropertyExplorer locale={locale} dict={dict} properties={explorerProperties} />
      </section>

      <section className="mt-20 border-y border-line bg-sand/40 sm:mt-28">
        <div className="container-page grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">{home.why.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-[2.65rem]">
              {home.why.title}{" "}
              <span className="text-clay">{home.why.titleAccent}</span>
            </h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-forest/70">
              {home.why.intro}
            </p>
            <ul className="mt-7 space-y-3">
              {home.why.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-[0.95rem] text-forest/80">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-pine/10">
                    <Check className="h-3.5 w-3.5 text-pine" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
            <Link
              href={`${prefix}/about`}
              className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-clay"
            >
              {home.why.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <dl className="mt-9 grid grid-cols-2 gap-5 border-t border-line pt-7 lg:grid-cols-4">
              {home.trust.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-display text-2xl font-extrabold text-forest">{item.value}</dd>
                  <dd className="mt-1 text-[0.72rem] leading-snug text-forest/55">{item.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <Image
                src="/images/interior.jpg"
                alt={home.why.imageAlt}
                width={1184}
                height={880}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 rounded-2xl bg-forest px-6 py-5 text-cream shadow-float sm:-left-6">
              <p className="font-display text-3xl font-extrabold leading-none">
                {home.why.statValue}
              </p>
              <p className="mt-1.5 max-w-[9rem] text-[0.68rem] uppercase leading-snug tracking-[0.12em] text-cream/60">
                {home.why.statLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{home.steps.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
              {home.steps.title}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-forest/70">
              {home.steps.intro}
            </p>
          </div>
          <Link
            href={`${prefix}/how-it-works`}
            className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-clay"
          >
            {home.steps.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {home.steps.items.map((step) => (
            <li
              key={step.step}
              className="rounded-2xl border border-line bg-white p-5 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-float"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-clay/10 font-display text-sm font-extrabold text-clay">
                {step.step}
              </span>
              <h3 className="mt-3 text-[1.02rem] font-bold">{step.title}</h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-forest/65">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-sand/40 py-20 sm:py-24">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">{home.testimonials.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
              {home.testimonials.title}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-forest/70">
              {home.testimonials.intro}
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {home.testimonials.items.map((item) => (
              <figure
                key={item.name}
                className="flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-6 shadow-card"
              >
                <blockquote className="text-[0.95rem] leading-relaxed text-forest/80">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-4">
                  <p className="text-sm font-bold text-ink">{item.name}</p>
                  <p className="mt-0.5 text-xs text-forest/55">{item.place}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-xs text-forest/45">{home.testimonials.note}</p>
        </div>
      </section>

      <section className="container-page py-20 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{home.faqPreview.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
              {home.faqPreview.title}
            </h2>
            <Link
              href={`${prefix}/faq`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-clay"
            >
              {home.faqPreview.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqList items={dict.faq.items.slice(0, 4)} />
        </div>
      </section>

      <section className="container-page pb-20 sm:pb-28" id="aanvraag">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">{home.formSection.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
              {home.formSection.title}
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-forest/70">
              {home.formSection.intro}
            </p>
            <ul className="mt-7 space-y-3">
              {home.formSection.reassurance.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-forest/75">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pine/10">
                    <Check className="h-3.5 w-3.5 text-pine" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white/70 p-5">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
              <p className="text-sm leading-relaxed text-forest/70">{dict.footer.tagline}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-white p-6 shadow-float sm:p-8">
            <LeadForm locale={locale} dict={dict} showIntro />
          </div>
        </div>
      </section>

      <CtaBand
        title={home.closing.title}
        intro={home.closing.intro}
        primary={{ href: `${prefix}/contact`, label: home.closing.cta }}
        secondary={{ href: `${prefix}/how-it-works`, label: home.closing.secondary }}
      />
    </>
  );
}
