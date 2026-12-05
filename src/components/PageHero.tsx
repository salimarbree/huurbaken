import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
};

export default function PageHero({ eyebrow, title, intro, children }: Props) {
  return (
    <section className="border-b border-line bg-sand/40">
      <div className="container-page py-14 sm:py-20">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-forest/75 sm:text-lg">
          {intro}
        </p>
        {children}
      </div>
    </section>
  );
}
