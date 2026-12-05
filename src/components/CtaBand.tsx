import Link from "next/link";

import { ArrowRight } from "./icons";

type Action = { href: string; label: string };

type Props = {
  title: string;
  intro: string;
  primary: Action;
  secondary?: Action;
};

export default function CtaBand({ title, intro, primary, secondary }: Props) {
  return (
    <section className="container-page">
      <div className="relative overflow-hidden rounded-4xl bg-forest px-6 py-12 text-cream sm:px-12 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-clay/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 left-10 h-64 w-64 rounded-full bg-pine/60 blur-3xl"
        />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.01em] sm:text-4xl">{title}</h2>
            <p className="mt-4 text-[0.98rem] leading-relaxed text-cream/75">{intro}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href={primary.href} className="btn-accent">
              {primary.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondary && (
              <Link
                href={secondary.href}
                className="btn border border-cream/25 text-cream hover:bg-cream/10"
              >
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
