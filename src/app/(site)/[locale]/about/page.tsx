import type { Metadata } from "next";
import Image from "next/image";

import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/i18n";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.about.title,
    description: dict.meta.about.description,
    alternates: pageAlternates(locale, "/about"),
  };
}

export default async function AboutPage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const about = dict.about;
  const prefix = `/${locale}`;

  return (
    <>
      <PageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        intro={about.hero.intro}
      />

      <section className="container-page py-16 sm:py-24">
        <div className="grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="overflow-hidden rounded-4xl shadow-lift">
            <Image
              src="/images/facade.jpg"
              alt={about.images.storyAlt}
              width={1184}
              height={880}
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              {about.story.title}
            </h2>
            <div className="mt-5 space-y-4">
              {about.story.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-[1rem] leading-relaxed text-forest/75">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand/50 py-12">
        <div className="container-page grid grid-cols-2 gap-8 lg:grid-cols-4">
          {about.numbers.items.map((item) => (
            <div key={item.label}>
              <p className="font-display text-3xl font-semibold text-forest sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm leading-snug text-forest/60">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page py-16 sm:py-24">
        <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{about.values.title}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {about.values.items.map((item, index) => (
            <article key={item.title} className="rounded-3xl border border-line bg-white p-6 sm:p-7">
              <span className="font-display text-sm font-semibold text-clay/70">0{index + 1}</span>
              <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-forest/70">{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-sand/40 py-16 sm:py-20">
        <div className="container-page">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{about.team.title}</h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-forest/75">{about.team.intro}</p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {about.team.items.map((person) => (
              <article key={person.name} className="rounded-3xl border border-line bg-white p-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-forest font-display text-lg font-semibold text-cream">
                  {person.initials}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{person.name}</h3>
                <p className="text-sm font-medium text-clay">{person.role}</p>
                <p className="mt-2 text-sm leading-relaxed text-forest/60">{person.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mt-16 sm:mt-20">
        <CtaBand
          title={about.cta.title}
          intro={about.cta.intro}
          primary={{ href: `${prefix}/contact`, label: about.cta.button }}
          secondary={{ href: `${prefix}/how-it-works`, label: about.cta.secondary }}
        />
      </div>
    </>
  );
}
