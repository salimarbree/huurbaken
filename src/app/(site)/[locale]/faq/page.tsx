import type { Metadata } from "next";

import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import PageHero from "@/components/PageHero";
import { getDictionary } from "@/i18n";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.faq.title,
    description: dict.meta.faq.description,
    alternates: pageAlternates(locale, "/faq"),
  };
}

export default async function FaqPage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const faq = dict.faq;
  const prefix = `/${locale}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <PageHero eyebrow={faq.hero.eyebrow} title={faq.hero.title} intro={faq.hero.intro} />

      <section className="container-page py-14 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <FaqList items={faq.items} />
        </div>
      </section>

      <CtaBand
        title={faq.cta.title}
        intro={faq.cta.intro}
        primary={{ href: `${prefix}/contact`, label: faq.cta.button }}
        secondary={{ href: `${prefix}/how-it-works`, label: dict.nav.how }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
