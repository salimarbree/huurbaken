import type { Metadata } from "next";
import Link from "next/link";

import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { Check } from "@/components/icons";
import { getDictionary } from "@/i18n";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.how.title,
    description: dict.meta.how.description,
    alternates: pageAlternates(locale, "/how-it-works"),
  };
}

export default async function HowItWorksPage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const how = dict.how;
  const prefix = `/${locale}`;

  return (
    <>
      <PageHero eyebrow={how.hero.eyebrow} title={how.hero.title} intro={how.hero.intro} />

      <section className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">{dict.home.problem.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
            {dict.home.problem.title}
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-forest/70">
            {dict.home.problem.intro}
          </p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {dict.home.problem.cards.map((card, index) => (
            <article key={card.title} className="rounded-2xl border border-line bg-white p-6 shadow-card">
              <span className="font-display text-sm font-extrabold text-clay">0{index + 1}</span>
              <h3 className="mt-2 text-lg font-bold">{card.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-forest/65">{card.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-sand/40 py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">{dict.home.solution.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
              {dict.home.solution.title}
            </h2>
            <p className="mt-3 text-[1rem] leading-relaxed text-forest/70">
              {dict.home.solution.intro}
            </p>
            <blockquote className="mt-5 border-l-2 border-clay pl-4 text-[0.95rem] italic leading-relaxed text-forest/75">
              {dict.home.solution.quote}
            </blockquote>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2">
            {dict.home.solution.points.map((point) => (
              <li key={point.title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-[0.98rem] font-bold">{point.title}</h3>
                <p className="mt-1.5 text-[0.86rem] leading-relaxed text-forest/65">{point.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <ol className="space-y-4">
          {how.steps.map((step) => (
            <li
              key={step.step}
              className="grid gap-6 rounded-3xl border border-line bg-paper p-6 sm:grid-cols-[auto_1fr] sm:p-8 lg:grid-cols-[6rem_1fr_1fr] lg:gap-10"
            >
              <span className="font-display text-4xl font-semibold leading-none text-clay/60">
                {step.step}
              </span>
              <div>
                <h2 className="text-2xl font-semibold leading-snug">{step.title}</h2>
                <p className="mt-3 text-[0.97rem] leading-relaxed text-forest/70">
                  {step.body}
                </p>
              </div>
              <ul className="space-y-2 self-center rounded-2xl bg-sand/50 p-5">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[0.9rem] text-forest/75">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-line bg-sand/40">
        <div className="container-page grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{how.timeline.title}</h2>
            <p className="mt-4 max-w-xl text-[1rem] leading-relaxed text-forest/75">
              {how.timeline.intro}
            </p>
            <ol className="mt-10 space-y-0">
              {how.timeline.phases.map((phase, index) => (
                <li key={phase.time} className="relative flex gap-5 pb-8 last:pb-0">
                  {index < how.timeline.phases.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[0.45rem] top-4 h-full w-px bg-line"
                    />
                  )}
                  <span className="relative mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full border-2 border-clay bg-cream" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">
                      {phase.time}
                    </p>
                    <p className="mt-1 text-[1.02rem] font-medium text-ink">{phase.title}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-4xl border border-line bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-xl font-semibold">{how.need.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-forest/70">{how.need.intro}</p>
            <ul className="mt-5 space-y-3">
              {how.need.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-forest/80">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-pine" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-line pt-4 text-xs text-forest/55">{how.need.note}</p>
            <Link href={`${prefix}/contact`} className="btn-primary mt-6 w-full">
              {dict.common.ctaOffer}
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">{dict.home.types.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">
            {dict.home.types.title}
          </h2>
          <p className="mt-3 text-[1rem] leading-relaxed text-forest/70">
            {dict.home.types.intro}
          </p>
        </div>
        <ul className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {dict.home.types.items.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-white p-5">
              <h3 className="text-[1rem] font-bold">{item.title}</h3>
              <p className="mt-1.5 text-[0.88rem] leading-relaxed text-forest/65">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-forest/45">{dict.home.types.note}</p>
      </section>

      <section className="container-page py-16 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{how.notFor.title}</h2>
          <p className="mt-4 text-[1rem] leading-relaxed text-forest/75">{how.notFor.intro}</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {how.notFor.items.map((item) => (
            <article key={item.title} className="rounded-3xl border border-line bg-white p-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-[0.93rem] leading-relaxed text-forest/70">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title={how.cta.title}
        intro={how.cta.intro}
        primary={{ href: `${prefix}/contact`, label: how.cta.button }}
        secondary={{ href: `${prefix}/faq`, label: dict.nav.faq }}
      />
    </>
  );
}
