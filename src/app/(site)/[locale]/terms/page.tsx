import type { Metadata } from "next";

import { getDictionary } from "@/i18n";
import { pageAlternates } from "@/lib/seo";

type Params = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.terms.title,
    description: dict.meta.terms.description,
    alternates: pageAlternates(locale, "/terms"),
  };
}

export default async function TermsPage({ params }: Params) {
  const { locale } = await params;
  const dict = getDictionary(locale);
  const page = dict.terms;

  return (
    <section className="container-page py-14 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow">{locale === "nl" ? "Juridisch" : "Legal"}</p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight">{page.title}</h1>
        <p className="mt-3 text-sm text-forest/50">{page.updated}</p>
        <p className="mt-6 text-[1.02rem] leading-relaxed text-forest/75">{page.intro}</p>

        <div className="prose-huurbaken mt-10 border-t border-line pt-8">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
