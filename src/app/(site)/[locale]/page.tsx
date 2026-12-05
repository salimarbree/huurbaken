import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import LeadForm from "@/components/LeadForm";
import { ArrowRight, Check, KeyIcon, Shield, Spark } from "@/components/icons";
import { getDictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: Locale }> };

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

  return (
    <>
      <section className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-sand/70 blur-3xl"
        />
        <div className="container-page relative grid items-center gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow">
              <Spark className="h-3.5 w-3.5" />
              {home.hero.eyebrow}
            </p>
            <h1 className="mt-5 text-[2.6rem] font-semibold leading-[1.02] sm:text-[3.4rem] lg:text-[3.6rem]">
              {home.hero.title}{" "}
              <span className="text-clay">{home.hero.titleAccent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-forest/75 sm:text-lg">
              {home.hero.intro}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href={`${prefix}/contact`} className="btn-primary">
                {dict.common.ctaOffer}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href={`${prefix}/how-it-works`} className="btn-ghost">
                {dict.common.ctaHow}
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {home.hero.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="inline-flex items-center gap-2 text-sm font-medium text-forest/75"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-pine/10">
                    <Check className="h-3.5 w-3.5 text-pine" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-4xl bg-sand shadow-lift">
              <Image
                src="/images/hero.jpg"
                alt={home.hero.imageAlt}
                width={1248}
                height={832}
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 left-4 right-4 rounded-3xl border border-line bg-white/95 p-5 shadow-card backdrop-blur sm:left-8 sm:right-auto sm:w-72">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-clay/10">
                  <KeyIcon className="h-5 w-5 text-clay" />
                </span>
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-forest/50">
                    {home.hero.badgeLabel}
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-ink">
                    {home.hero.badgeValue}
                  </p>
                  <p className="mt-0.5 text-xs text-forest/60">{home.hero.badgeNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-label={locale === "nl" ? "Kerncijfers" : "Key figures"} className="mt-16 bg-forest py-10 text-cream sm:mt-20">
        <div className="container-page grid grid-cols-2 gap-8 lg:grid-cols-4">
          {home.trust.map((item) => (
            <div key={item.label} className="border-l border-cream/15 pl-5 first:border-l-0 first:pl-0 lg:first:border-l lg:first:pl-5">
              <p className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-cream/65">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">{home.problem.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
            {home.problem.title}
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">
            {home.problem.intro}
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {home.problem.cards.map((card, index) => (
            <article key={card.title} className="card">
              <span className="font-display text-sm font-semibold text-clay">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-xl font-semibold">{card.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-forest/70">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-sand/40">
        <div className="container-page grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-4xl shadow-lift">
              <Image
                src="/images/facade.jpg"
                alt={home.images.facadeAlt}
                width={1184}
                height={880}
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -right-3 -top-4 hidden rounded-2xl bg-forest px-5 py-4 text-cream shadow-card sm:block">
              <p className="font-display text-2xl font-semibold leading-none">120+</p>
              <p className="mt-1 text-[0.68rem] uppercase tracking-[0.16em] text-cream/60">
                {locale === "nl" ? "overnames" : "purchases"}
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="eyebrow">{home.solution.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {home.solution.title}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">
              {home.solution.intro}
            </p>
            <ul className="mt-8 space-y-5">
              {home.solution.points.map((point) => (
                <li key={point.title} className="flex gap-4">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-pine/10">
                    <Check className="h-4 w-4 text-pine" />
                  </span>
                  <div>
                    <h3 className="text-[1.02rem] font-semibold text-ink">{point.title}</h3>
                    <p className="mt-1 text-[0.93rem] leading-relaxed text-forest/70">
                      {point.body}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <blockquote className="mt-8 border-l-2 border-clay pl-5 text-[0.98rem] italic leading-relaxed text-forest/80">
              {home.solution.quote}
            </blockquote>
          </div>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{home.steps.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {home.steps.title}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">
              {home.steps.intro}
            </p>
          </div>
          <Link
            href={`${prefix}/how-it-works`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:text-clay"
          >
            {home.steps.cta}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {home.steps.items.map((step) => (
            <li key={step.step} className="relative rounded-3xl border border-line bg-paper p-6">
              <span className="font-display text-2xl font-semibold text-clay/70">{step.step}</span>
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-[0.92rem] leading-relaxed text-forest/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-forest py-20 text-cream sm:py-28">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow text-clay-soft">{home.types.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight text-cream sm:text-4xl">
              {home.types.title}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-cream/70">
              {home.types.intro}
            </p>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-cream/15 bg-cream/15 sm:grid-cols-2 lg:grid-cols-3">
            {home.types.items.map((item) => (
              <article key={item.title} className="bg-forest p-6 transition hover:bg-pine/40">
                <h3 className="text-lg font-semibold text-cream">{item.title}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-cream/65">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-cream/55">{home.types.note}</p>
        </div>
      </section>

      <section className="container-page py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">{home.testimonials.eyebrow}</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
            {home.testimonials.title}
          </h2>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">
            {home.testimonials.intro}
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {home.testimonials.items.map((item) => (
            <figure key={item.name} className="flex h-full flex-col justify-between rounded-3xl border border-line bg-white p-6 shadow-card">
              <blockquote className="font-display text-[1.05rem] leading-relaxed text-forest/85">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{item.name}</p>
                <p className="mt-0.5 text-xs text-forest/55">{item.place}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 text-xs text-forest/50">{home.testimonials.note}</p>
      </section>

      <section className="border-y border-line bg-sand/40">
        <div className="container-page grid gap-10 py-20 sm:py-24 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">{home.faqPreview.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {home.faqPreview.title}
            </h2>
            <Link
              href={`${prefix}/faq`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:text-clay"
            >
              {home.faqPreview.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <FaqList items={dict.faq.items.slice(0, 4)} />
        </div>
      </section>

      <section className="container-page py-20 sm:py-28" id="aanvraag">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">{home.formSection.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
              {home.formSection.title}
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">
              {home.formSection.intro}
            </p>
            <ul className="mt-8 space-y-3">
              {home.formSection.reassurance.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-forest/75">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-pine/10">
                    <Check className="h-3.5 w-3.5 text-pine" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex items-start gap-3 rounded-2xl border border-line bg-white/70 p-5">
              <Shield className="mt-0.5 h-5 w-5 shrink-0 text-clay" />
              <p className="text-sm leading-relaxed text-forest/70">
                {dict.footer.tagline}
              </p>
            </div>
          </div>

          <div className="rounded-4xl border border-line bg-white p-6 shadow-card sm:p-8">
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
