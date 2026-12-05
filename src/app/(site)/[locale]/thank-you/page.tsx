import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight, Check } from "@/components/icons";
import { getDictionary } from "@/i18n";

type Params = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ref?: string }>;
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(locale);
  return {
    title: dict.meta.thankYou.title,
    description: dict.meta.thankYou.description,
    robots: { index: false, follow: false },
  };
}

export default async function ThankYouPage({ params, searchParams }: Params) {
  const { locale } = await params;
  const { ref } = await searchParams;
  const dict = getDictionary(locale);
  const thanks = dict.thanks;

  const reference = typeof ref === "string" && ref.trim() ? ref.trim().slice(0, 24) : null;

  return (
    <section className="container-page py-16 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-4xl border border-line bg-white p-7 shadow-card sm:p-12">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pine/10">
            <Check className="h-7 w-7 text-pine" />
          </span>
          <p className="eyebrow mt-6">{thanks.eyebrow}</p>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">{thanks.title}</h1>
          <p className="mt-4 text-[1.02rem] leading-relaxed text-forest/75">{thanks.intro}</p>

          {reference && (
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-sand/60 px-4 py-2 text-sm text-forest/75">
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-forest/45">
                {thanks.referenceLabel}
              </span>
              <span className="font-medium text-ink">{reference}</span>
            </p>
          )}

          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {thanks.next.map((item, index) => (
              <li key={item.title} className="rounded-2xl border border-line bg-cream/60 p-5">
                <span className="font-display text-sm font-semibold text-clay/70">
                  0{index + 1}
                </span>
                <h2 className="mt-2 text-[0.98rem] font-semibold">{item.title}</h2>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-forest/65">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-10 rounded-2xl bg-sand/60 p-5">
            <h2 className="text-sm font-semibold text-ink">{thanks.helpTitle}</h2>
            <p className="mt-1 text-sm text-forest/70">{thanks.helpBody}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}`} className="btn-primary">
              {thanks.back}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={`/${locale}/contact`} className="btn-ghost">
              {thanks.another}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
